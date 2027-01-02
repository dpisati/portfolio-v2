import { createHash, createHmac, timingSafeEqual } from "node:crypto";

const digest = (value: string) => createHash("sha256").update(value).digest();

export const matches = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

// Derived from the server password, so the cookie cannot be written by hand.
export const sessionToken = (password: string) =>
  createHmac("sha256", password).update("page-access").digest("hex");
