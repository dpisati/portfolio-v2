import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { contactEmails } from "./emails";
import { checkContact } from "@/utils/contact";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Simple in-memory IP rate limiter
const ipMessageCounts = new Map<string, { count: number; last: number }>();
const localInbox = process.env.NODE_ENV === "development" &&
  process.env.CONTACT_SMTP_HOST === "127.0.0.1" && process.env.CONTACT_SMTP_PORT === "2525";
const MESSAGE_LIMIT = localInbox ? 100 : 2;
const WINDOW_MS = 60 * 60 * 1000; // 1 hour window

export async function POST(req: Request) {
  try {
    const input = await req.json().catch(() => null);
    if (
      !input ||
      typeof input.name !== "string" ||
      typeof input.email !== "string" ||
      typeof input.message !== "string" ||
      input.website
    ) {
      return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
    }
    const { body, errors } = checkContact(input);
    const error = Object.values(errors)[0];
    if (error) return NextResponse.json({ error }, { status: 400 });

    // Get IP address from headers (works for Vercel/Next.js API routes)
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    // Rate limit logic
    const now = Date.now();
    if (ipMessageCounts.size >= 1000) {
      for (const [key, { last }] of ipMessageCounts) if (now - last > WINDOW_MS) ipMessageCounts.delete(key);
    }
    const entry = ipMessageCounts.get(ip);
    if (entry) {
      // Reset count if window expired
      if (now - entry.last > WINDOW_MS) {
        ipMessageCounts.set(ip, { count: 1, last: now });
      } else if (entry.count >= MESSAGE_LIMIT) {
        return NextResponse.json(
          {
            error: "You have reached the message limit. Please try again later.",
          },
          { status: 429 },
        );
      } else {
        ipMessageCounts.set(ip, { count: entry.count + 1, last: now });
      }
    } else {
      ipMessageCounts.set(ip, { count: 1, last: now });
    }

    const {
      CONTACT_SMTP_HOST,
      CONTACT_SMTP_PORT,
      CONTACT_SMTP_USER,
      CONTACT_SMTP_PASS,
      CONTACT_TO,
    } = process.env;

    if (
      !CONTACT_SMTP_HOST ||
      !CONTACT_SMTP_PORT ||
      !CONTACT_SMTP_USER ||
      !CONTACT_SMTP_PASS ||
      !CONTACT_TO
    ) {
      return NextResponse.json({ error: "Email is unavailable at the moment. Please try again later." }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: CONTACT_SMTP_HOST,
      port: Number(CONTACT_SMTP_PORT),
      // secure: Number(CONTACT_SMTP_PORT) === 465,
      auth: {
        user: CONTACT_SMTP_USER,
        pass: CONTACT_SMTP_PASS,
      },
    });

    const [portrait, head] = await Promise.all([
      readFile(join(process.cwd(), "src/app/api/contact/daniel.jpg")),
      readFile(join(process.cwd(), "src/app/api/contact/head.png")),
    ]);
    const envelope = {
      from: { name: "Daniel Pisati", address: CONTACT_SMTP_USER },
      attachments: [
        { filename: "daniel.jpg", content: portrait, cid: "plane@pisati.dev" },
        { filename: "daniel-head.png", content: head, cid: "head@pisati.dev" },
      ],
    };
    const { notification, confirmation } = contactEmails(body);
    await transporter.sendMail({
      ...envelope,
      ...notification,
      to: CONTACT_TO,
      replyTo: { address: body.email, name: body.name },
    });

    // The original has already been accepted. A failed receipt must not trigger a duplicate.
    try {
      await transporter.sendMail({
        ...envelope,
        ...confirmation,
        to: { address: body.email, name: body.name },
        replyTo: "daniel@pisati.dev",
        headers: { "Auto-Submitted": "auto-replied" },
      });
    } catch {
      console.error("Contact notification accepted but confirmation failed.");
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ error: "Your message didn’t go through. Please try again in a moment." }, { status: 500 });
  }
}
