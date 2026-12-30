/*
 * Visit / Inquiry Booking API — frontend stub.
 */

export type Level = "new" | "returning" | "regular";

export interface TrialPayload {
  name: string;
  phone: string; // 10 digits, Indian mobile
  date: string; // YYYY-MM-DD (local)
  hour: number; // arrival hour, 24h
  serviceId?: string; // optional service interest (gym, crossfit, zumba, pt-weight)
  level: Level;
  source: "website";
}

export interface TrialConfirmation extends TrialPayload {
  reference: string;
  createdAt: string; // ISO
}

const KEY = "fitlife.visit.v1";

export async function submitTrialBooking(payload: TrialPayload): Promise<TrialConfirmation> {
  await new Promise((r) => setTimeout(r, 900 + Math.random() * 500));
  const confirmation: TrialConfirmation = {
    ...payload,
    reference: "FL-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + String(Math.floor(Math.random() * 900) + 100),
    createdAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(confirmation));
  } catch {
    /* private mode etc. — booking still succeeds */
  }
  return confirmation;
}

export function loadSavedBooking(): TrialConfirmation | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const b = JSON.parse(raw) as TrialConfirmation;
    const end = new Date(b.date + "T23:59:59");
    if (end.getTime() < Date.now()) {
      localStorage.removeItem(KEY);
      return null;
    }
    return b;
  } catch {
    return null;
  }
}

export function clearSavedBooking() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

/* ------------------------------------------------------------ helpers the confirmation screen uses */

export function toLocalDateString(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function bookingDate(b: { date: string; hour: number }) {
  const [y, m, d] = b.date.split("-").map(Number);
  return new Date(y, m - 1, d, b.hour, 0, 0);
}

/** Builds a calendar file (floating local time, 60-minute visit). */
export function makeICS(b: TrialConfirmation, title: string, location: string, description: string) {
  const start = bookingDate(b);
  const end = new Date(start.getTime() + 60 * 60 * 1000);
  const f = (d: Date) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}T${String(d.getHours()).padStart(2, "0")}${String(d.getMinutes()).padStart(2, "0")}00`;
  const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//A_Fitlife Gym Begusarai//Visit//EN",
    "BEGIN:VEVENT",
    `UID:${b.reference}@afitlifegym`,
    `DTSTAMP:${f(new Date())}`,
    `DTSTART:${f(start)}`,
    `DTEND:${f(end)}`,
    `SUMMARY:${esc(title)}`,
    `LOCATION:${esc(location)}`,
    `DESCRIPTION:${esc(description)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT2H",
    "ACTION:DISPLAY",
    "DESCRIPTION:Visit to A_Fitlife Gym, Ratanpur Rd, Begusarai",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
}
