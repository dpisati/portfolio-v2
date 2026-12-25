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

export async function POST(request: Request) {
  const access = process.env.CV_ACCESS_KEY?.trim();
  const encryption = process.env.CV_ENCRYPTION_KEY?.trim();
  const configured = access !== undefined || encryption !== undefined;
  const verifier = Buffer.from(sealed.verifier, "hex");
  const documentKey = encryption ?? access;
  if (
    configured &&
    (!access ||
      access.length < 20 ||
      !documentKey ||
      !/^[a-f0-9]{64}$/.test(documentKey) ||
      !timingSafeEqual(loginHash(documentKey), verifier))
  ) {
    return new Response(null, { status: 503, headers });
  }
  const match = /^Bearer ([0-9a-f]{64})$/.exec(request.headers.get("authorization") ?? "");
  const tokenHash = createHash("sha256")
    .update(match?.[1] ?? "")
    .digest();
  if (!match || !timingSafeEqual(tokenHash, access ? loginHash(access) : verifier)) {
    return new Response(null, { status: 401, headers });
  }
  const { iv, body, tag } = sealed;
  const envelope =
    access && encryption && access !== encryption ? await wrapDocumentKey(access, encryption) : {};
  return Response.json({ iv, body, tag, ...envelope }, { headers });
}
