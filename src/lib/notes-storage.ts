import type { FlavourScores, PersonalNote } from "./flavour/types";

export const NOTES_KEY = "plant-flavour-lab-notes-v1";

const MAX_NOTES = 200;
const MAX_OBSERVATION_CHARS = 2000;
const MAX_PAYLOAD_CHARS = 80_000;

const AXIS_KEYS: (keyof FlavourScores)[] = [
  "bitter",
  "sweet",
  "sour",
  "salty",
  "umami",
  "astringent",
  "pungent",
  "green",
];

function sanitizeObservation(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, MAX_OBSERVATION_CHARS);
}

function sanitizeScores(value: unknown): Partial<FlavourScores> | undefined {
  if (!value || typeof value !== "object") return undefined;
  const out: Partial<FlavourScores> = {};
  for (const key of AXIS_KEYS) {
    const raw = (value as Record<string, unknown>)[key];
    if (typeof raw !== "number" || !Number.isFinite(raw)) continue;
    out[key] = Math.min(10, Math.max(0, Math.round(raw)));
  }
  return Object.keys(out).length ? out : undefined;
}

function sanitizeNote(entryId: string, value: unknown): PersonalNote | null {
  if (!value || typeof value !== "object") return null;
  if (typeof entryId !== "string" || !entryId || entryId.length > 120) return null;
  if (!/^[a-z0-9-]+$/i.test(entryId)) return null;

  const record = value as Record<string, unknown>;
  const observation = sanitizeObservation(record.observation);
  const scores = sanitizeScores(record.scores);
  const updatedAt =
    typeof record.updatedAt === "string" && record.updatedAt.length < 64
      ? record.updatedAt
      : new Date().toISOString();

  if (!observation && !scores) return null;

  return {
    entryId,
    observation,
    scores,
    updatedAt,
  };
}

/** Parse + validate tasting notes from localStorage. Rejects oversized / malformed payloads. */
export function loadNotesFromStorage(): Record<string, PersonalNote> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(NOTES_KEY);
    if (!raw) return {};
    if (raw.length > MAX_PAYLOAD_CHARS) {
      window.localStorage.removeItem(NOTES_KEY);
      return {};
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};

    const out: Record<string, PersonalNote> = {};
    for (const [entryId, value] of Object.entries(parsed)) {
      if (Object.keys(out).length >= MAX_NOTES) break;
      const note = sanitizeNote(entryId, value);
      if (note) out[entryId] = note;
    }
    return out;
  } catch {
    return {};
  }
}

export function saveNotesToStorage(notes: Record<string, PersonalNote>): void {
  if (typeof window === "undefined") return;
  const sanitized: Record<string, PersonalNote> = {};
  for (const [entryId, value] of Object.entries(notes)) {
    if (Object.keys(sanitized).length >= MAX_NOTES) break;
    const note = sanitizeNote(entryId, value);
    if (note) sanitized[entryId] = note;
  }
  const payload = JSON.stringify(sanitized);
  if (payload.length > MAX_PAYLOAD_CHARS) return;
  window.localStorage.setItem(NOTES_KEY, payload);
}

export function sanitizeNoteInput(
  entryId: string,
  data: Omit<PersonalNote, "entryId" | "updatedAt">,
): Omit<PersonalNote, "entryId" | "updatedAt"> {
  return {
    observation: sanitizeObservation(data.observation),
    scores: sanitizeScores(data.scores),
  };
}
