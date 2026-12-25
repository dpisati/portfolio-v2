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

// Verify the login token without receiving the owner's document key.
export async function POST(request: Request) {
  const match = /^Bearer ([0-9a-f]{64})$/.exec(request.headers.get("authorization") ?? "");
  const tokenHash = createHash("sha256")
    .update(match?.[1] ?? "")
    .digest();
  if (!match || !timingSafeEqual(tokenHash, Buffer.from(sealed.verifier, "hex"))) {
    return new Response(null, { status: 401, headers });
  }
  const { iv, body, tag } = sealed;
  return Response.json({ iv, body, tag }, { headers });
}
