export const ACTIVE_STUDENT_KEY = "tcet-active-student";
export const SESSION_ID_KEY = "tcet-challenge-session-id";

export interface ActiveStudentIdentity {
  name: string;
  email: string;
}

export function getActiveStudentIdentity(): ActiveStudentIdentity {
  if (typeof window === "undefined") return { name: "", email: "" };
  try {
    const raw = window.localStorage.getItem(ACTIVE_STUDENT_KEY);
    if (!raw) return { name: "", email: "" };
    const parsed = JSON.parse(raw);
    return {
      name: typeof parsed?.name === "string" ? parsed.name : "",
      email: typeof parsed?.email === "string" ? parsed.email : "",
    };
  } catch {
    return { name: "", email: "" };
  }
}

export function saveActiveStudentIdentity(name: string, email: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      ACTIVE_STUDENT_KEY,
      JSON.stringify({ name: name.trim(), email: email.trim() })
    );
  } catch {
    // Ignore storage write errors
  }
}

export function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "server";
  try {
    const existing = window.localStorage.getItem(SESSION_ID_KEY);
    if (existing) return existing;
    const created = `stu-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(SESSION_ID_KEY, created);
    return created;
  } catch {
    return "browser-session";
  }
}

export async function logHostRecord(
  payload: Record<string, unknown>
): Promise<void> {
  try {
    await fetch("/api/records", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    // Non-blocking: UI state remains responsive if offline or static-hosted
  }
}
