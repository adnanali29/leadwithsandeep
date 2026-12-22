import { appendFile, mkdir } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { OPTIONS, QUESTIONS, type Answer } from "@/lib/reflection";

export const runtime = "nodejs";

// Enquiries are appended to a local file that only the account running the
// server can read. It is git-ignored and never served by the site.
// Before going live, replace saveSubmission() with a proper private store:
// hosts such as Vercel have no writable disk, so this will return an error there.
const DATA_DIR = path.join(process.cwd(), "data");

async function saveSubmission(entry: object) {
  await mkdir(DATA_DIR, { recursive: true, mode: 0o700 });
  await appendFile(
    path.join(DATA_DIR, "submissions.jsonl"),
    JSON.stringify(entry) + "\n",
    { mode: 0o600 }
  );
}

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

function parseReflection(value: unknown) {
  if (!value || typeof value !== "object") return null;
  const { answers, note } = value as { answers?: unknown; note?: unknown };
  if (
    !Array.isArray(answers) ||
    answers.length !== QUESTIONS.length ||
    !answers.every((a) => OPTIONS.includes(a as Answer))
  ) {
    return null;
  }
  return {
    answers: QUESTIONS.map((question, i) => ({ question, answer: answers[i] })),
    note: text(note, 2000),
  };
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = text(body.name, 200);
  const email = text(body.email, 320);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter your name and a valid email address." },
      { status: 400 }
    );
  }
  if (body.consent !== true) {
    return NextResponse.json(
      { error: "Please confirm that your details may be stored and used to reply to you." },
      { status: 400 }
    );
  }

  try {
    await saveSubmission({
      receivedAt: new Date().toISOString(),
      name,
      email,
      company: text(body.company, 300),
      phone: text(body.phone, 50),
      challenge: text(body.challenge, 5000),
      consent: true,
      reflection: parseReflection(body.reflection),
    });
  } catch (error) {
    // Log the cause only, never the visitor's details.
    console.error("Could not save enquiry:", (error as NodeJS.ErrnoException).code);
    return NextResponse.json(
      { error: "Your message could not be saved." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true });
}
