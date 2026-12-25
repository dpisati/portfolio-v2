import { createHash, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import sealed from "./private.json";

export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Content-Security-Policy":
    "default-src 'none'; style-src 'unsafe-inline'; script-src 'self'; img-src data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
};

export async function GET() {
  const root = path.join(process.cwd(), "src/app/cv");
  const [page, css] = await Promise.all([
    readFile(path.join(root, "shell.html"), "utf8"),
    readFile(path.join(root, "paper.css"), "utf8"),
  ]);
  return new Response(page.replace("/* PAPER */", css), {
    headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
  });
}

function loginHash(secret: string) {
  const token = createHash("sha256")
    .update("cv-login:" + secret)
    .digest("hex");
  return createHash("sha256").update(token).digest();
}

// Wrap the existing document key for this login, keeping local drafts and backups readable.
async function wrapDocumentKey(secret: string, documentKey: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  const wrappingKey = await crypto.subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: 600000 },
    material,
    { name: "AES-KW", length: 256 },
    false,
    ["wrapKey"],
  );
  const key = await crypto.subtle.importKey(
    "raw",
    Buffer.from(documentKey, "hex"),
    "AES-GCM",
    true,
    ["decrypt"],
  );
  const wrapped = await crypto.subtle.wrapKey("raw", key, wrappingKey, "AES-KW");
  return {
    salt: Buffer.from(salt).toString("base64"),
    wrapped: Buffer.from(wrapped).toString("base64"),
  };
}

// Limit repeated failures per Vercel client within each running instance.
const failures = new Map<string, { attempts: number; until: number }>();
const retryWindow = 60_000;

export async function POST(request: Request) {
  const password = process.env.CV_ACCESS_KEY?.trim();
  const documentKey = process.env.CV_ENCRYPTION_KEY?.trim().toLowerCase();
  if (
    !password ||
    !documentKey ||
    password.toLowerCase() === documentKey ||
    !/^[a-f0-9]{64}$/.test(documentKey) ||
    !timingSafeEqual(loginHash(documentKey), Buffer.from(sealed.verifier, "hex"))
  ) {
    return new Response(null, { status: 503, headers });
  }

  const client = process.env.VERCEL ? request.headers.get("x-vercel-forwarded-for") : null;
  const now = Date.now();
  const last = client ? failures.get(client) : undefined;
  const active = last && last.until > now ? last : undefined;
  if (active && active.attempts >= 8) {
    return new Response(null, {
      status: 429,
      headers: { ...headers, "Retry-After": String(Math.ceil((active.until - now) / 1000)) },
    });
  }
  const match = /^Bearer ([0-9a-f]{64})$/.exec(request.headers.get("authorization") ?? "");
  const tokenHash = createHash("sha256")
    .update(match?.[1] ?? "")
    .digest();
  if (!match || !timingSafeEqual(tokenHash, loginHash(password))) {
    if (client && match) {
      if (failures.size >= 4096) {
        for (const [ip, entry] of failures) if (entry.until <= now) failures.delete(ip);
      }
      if (active || failures.size < 4096)
        failures.set(client, {
          attempts: (active?.attempts ?? 0) + 1,
          until: active?.until ?? now + retryWindow,
        });
    }
    return new Response(null, { status: 401, headers });
  }
  if (client) failures.delete(client);
  const { iv, body, tag } = sealed;
  const envelope = await wrapDocumentKey(password, documentKey);
  return Response.json({ iv, body, tag, ...envelope }, { headers });
}
