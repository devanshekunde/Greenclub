import fs from "node:fs/promises";
import path from "node:path";
import ExcelJS from "exceljs";

const HOST_DATA_DIR = path.join(process.cwd(), "host-data");
const EXCEL_PATH = path.join(HOST_DATA_DIR, "tcet-green-club-records.xlsx");

export type HostRecordInput =
  | {
      type: "challenge";
      studentName: string;
      studentEmail: string;
      sessionId: string;
      action: "Completed" | "Unchecked" | "Reset";
      challengeId: string;
      challengeTitle: string;
      pointsDelta: number;
      totalPoints: number;
      unlockedBadges: string[];
    }
  | {
      type: "volunteer";
      name: string;
      email: string;
      branch: string;
      year: string;
      phone?: string;
      interests: string[];
      note?: string;
    }
  | {
      type: "event";
      eventId: string;
      eventTitle: string;
      name: string;
      email: string;
      branch: string;
      year: string;
    };

const SHEET_DEFINITIONS: Record<
  string,
  { header: string; key: string; width: number }[]
> = {
  Weekly_Green_Challenges: [
    { header: "Timestamp (IST)", key: "timestamp", width: 24 },
    { header: "Student Name", key: "studentName", width: 22 },
    { header: "Student Email", key: "studentEmail", width: 28 },
    { header: "Session ID", key: "sessionId", width: 18 },
    { header: "Action", key: "action", width: 14 },
    { header: "Challenge ID", key: "challengeId", width: 20 },
    { header: "Challenge Title", key: "challengeTitle", width: 38 },
    { header: "Points Change", key: "pointsDelta", width: 15 },
    { header: "Total Green Points", key: "totalPoints", width: 18 },
    { header: "Unlocked Badges", key: "unlockedBadges", width: 34 },
  ],
  Volunteer_Signups: [
    { header: "Timestamp (IST)", key: "timestamp", width: 24 },
    { header: "Full Name", key: "name", width: 24 },
    { header: "Email", key: "email", width: 28 },
    { header: "Branch", key: "branch", width: 14 },
    { header: "Year", key: "year", width: 10 },
    { header: "Phone", key: "phone", width: 18 },
    { header: "Interests", key: "interests", width: 38 },
    { header: "Note", key: "note", width: 36 },
  ],
  Event_Registrations: [
    { header: "Timestamp (IST)", key: "timestamp", width: 24 },
    { header: "Event ID", key: "eventId", width: 26 },
    { header: "Event Title", key: "eventTitle", width: 36 },
    { header: "Full Name", key: "name", width: 24 },
    { header: "Email", key: "email", width: 28 },
    { header: "Branch", key: "branch", width: 14 },
    { header: "Year", key: "year", width: 10 },
  ],
};

let writeQueue: Promise<void> = Promise.resolve();

function formatIstTimestamp(): string {
  return new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "medium",
  });
}

function ensureSheet(workbook: ExcelJS.Workbook, sheetName: string) {
  let sheet = workbook.getWorksheet(sheetName);
  const cols = SHEET_DEFINITIONS[sheetName];
  if (!sheet) {
    sheet = workbook.addWorksheet(sheetName);
    sheet.columns = cols;
    const headerRow = sheet.getRow(1);
    headerRow.font = { bold: true, color: { argb: "FFFFFFFF" } };
    headerRow.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF1E462F" },
    };
    sheet.views = [{ state: "frozen", ySplit: 1 }];
  } else {
    sheet.columns = cols;
  }
  return sheet;
}

async function loadOrCreateWorkbook(): Promise<ExcelJS.Workbook> {
  await fs.mkdir(HOST_DATA_DIR, { recursive: true });
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "TCET Green Club Host Logger";
  workbook.modified = new Date();

  try {
    await fs.access(EXCEL_PATH);
    await workbook.xlsx.readFile(EXCEL_PATH);
  } catch {
    // File does not exist yet; sheets will be initialized below
  }

  for (const name of Object.keys(SHEET_DEFINITIONS)) {
    ensureSheet(workbook, name);
  }

  return workbook;
}

export async function initializeHostWorkbook(): Promise<void> {
  const task = writeQueue.then(async () => {
    const workbook = await loadOrCreateWorkbook();
    await workbook.xlsx.writeFile(EXCEL_PATH);
  });
  writeQueue = task.catch(() => {});
  return task;
}

export async function appendHostRecord(record: HostRecordInput): Promise<void> {
  const task = writeQueue.then(async () => {
    const workbook = await loadOrCreateWorkbook();
    const timestamp = formatIstTimestamp();

    if (record.type === "challenge") {
      const sheet = ensureSheet(workbook, "Weekly_Green_Challenges");
      sheet.addRow({
        timestamp,
        studentName: record.studentName || "Guest",
        studentEmail: record.studentEmail || "Not provided",
        sessionId: record.sessionId,
        action: record.action,
        challengeId: record.challengeId,
        challengeTitle: record.challengeTitle,
        pointsDelta: record.pointsDelta,
        totalPoints: record.totalPoints,
        unlockedBadges:
          record.unlockedBadges.length > 0
            ? record.unlockedBadges.join(", ")
            : "None",
      });
    } else if (record.type === "volunteer") {
      const sheet = ensureSheet(workbook, "Volunteer_Signups");
      sheet.addRow({
        timestamp,
        name: record.name,
        email: record.email,
        branch: record.branch,
        year: record.year,
        phone: record.phone || "",
        interests: record.interests.join(", "),
        note: record.note || "",
      });
    } else if (record.type === "event") {
      const sheet = ensureSheet(workbook, "Event_Registrations");
      sheet.addRow({
        timestamp,
        eventId: record.eventId,
        eventTitle: record.eventTitle,
        name: record.name,
        email: record.email,
        branch: record.branch,
        year: record.year,
      });
    }

    await workbook.xlsx.writeFile(EXCEL_PATH);
  });

  writeQueue = task.catch(() => {});
  return task;
}
