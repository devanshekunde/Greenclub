import { NextRequest, NextResponse } from "next/server";
import { appendHostRecord, type HostRecordInput } from "@/lib/hostExcel";

export const runtime = "nodejs";

function cleanText(val: unknown, maxLen = 240): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

function cleanArray(val: unknown, maxItems = 12): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => cleanText(item, 80))
    .filter(Boolean)
    .slice(0, maxItems);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    let record: HostRecordInput | null = null;

    if (body.type === "challenge") {
      const action =
        body.action === "Completed" ||
        body.action === "Unchecked" ||
        body.action === "Reset"
          ? body.action
          : null;
      const challengeId = cleanText(body.challengeId, 80);
      const challengeTitle = cleanText(body.challengeTitle, 160);
      if (!action || !challengeId || !challengeTitle) {
        return NextResponse.json(
          { error: "Missing challenge fields" },
          { status: 400 }
        );
      }
      record = {
        type: "challenge",
        studentName: cleanText(body.studentName, 100) || "Guest",
        studentEmail: cleanText(body.studentEmail, 120) || "Not provided",
        sessionId: cleanText(body.sessionId, 60) || "browser-session",
        action,
        challengeId,
        challengeTitle,
        pointsDelta: Number(body.pointsDelta) || 0,
        totalPoints: Math.max(0, Number(body.totalPoints) || 0),
        unlockedBadges: cleanArray(body.unlockedBadges, 10),
      };
    } else if (body.type === "volunteer") {
      const name = cleanText(body.name, 100);
      const email = cleanText(body.email, 120);
      const branch = cleanText(body.branch, 40);
      const year = cleanText(body.year, 20);
      const interests = cleanArray(body.interests, 10);
      if (!name || !email || !branch || !year) {
        return NextResponse.json(
          { error: "Missing volunteer fields" },
          { status: 400 }
        );
      }
      record = {
        type: "volunteer",
        name,
        email,
        branch,
        year,
        phone: cleanText(body.phone, 30),
        interests,
        note: cleanText(body.note, 400),
      };
    } else if (body.type === "event") {
      const eventId = cleanText(body.eventId, 80);
      const eventTitle = cleanText(body.eventTitle, 160);
      const name = cleanText(body.name, 100);
      const email = cleanText(body.email, 120);
      const branch = cleanText(body.branch, 40);
      const year = cleanText(body.year, 20);
      if (!eventId || !eventTitle || !name || !email) {
        return NextResponse.json(
          { error: "Missing event registration fields" },
          { status: 400 }
        );
      }
      record = {
        type: "event",
        eventId,
        eventTitle,
        name,
        email,
        branch,
        year,
      };
    } else {
      return NextResponse.json({ error: "Unknown record type" }, { status: 400 });
    }

    await appendHostRecord(record);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not record entry" },
      { status: 500 }
    );
  }
}

// Host-only Excel storage: never allow reading or downloading via HTTP
export async function GET() {
  return NextResponse.json(
    { error: "Access denied. Records are restricted to the host." },
    { status: 403 }
  );
}
