"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { FLAVOUR_AXES } from "@/lib/flavour/constants";
import type { FlavourScores, PersonalNote, PlantPartEntry } from "@/lib/flavour/types";

export function NoteEditor({
  entry,
  note,
  onSave,
  onClose,
}: {
  entry: PlantPartEntry | null;
  note?: PersonalNote;
  onSave: (entryId: string, data: Omit<PersonalNote, "entryId" | "updatedAt">) => void;
  onClose: () => void;
}) {
  const titleId = useId();
  const [mounted, setMounted] = useState(false);
  const [observation, setObservation] = useState("");
  const [scores, setScores] = useState<Partial<FlavourScores>>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!entry) return;
    setObservation(note?.observation ?? "");
    setScores(note?.scores ?? {});
  }, [entry, note]);

  useEffect(() => {
    if (!entry) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [entry, onClose]);

  if (!mounted || !entry) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center bg-black/45 p-3 sm:items-center"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="animate-rise w-full max-w-lg rounded-xl border border-border bg-card p-4 shadow-xl sm:p-5"
        onClick={(event) => event.stopPropagation()}
      >
        <h3 id={titleId} className="font-heading text-xl font-semibold">
          Your tasting — {entry.plant} ({entry.part})
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Compare subjectively to the monkey: raw celery leaf bitterness = 5/10.
        </p>

        <label className="mt-4 block text-sm font-medium">
          Observation
          <textarea
            className="mt-1 min-h-28 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            value={observation}
            onChange={(e) => setObservation(e.target.value)}
            placeholder="What did you taste after crushing / roasting / steeping…?"
            autoFocus
          />
        </label>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {FLAVOUR_AXES.map((axis) => (
            <label key={axis.key} className="text-xs font-medium">
              {axis.label}
              <input
                type="number"
                min={0}
                max={10}
                step={1}
                className="mt-1 h-9 w-full rounded-md border border-input bg-background px-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                value={scores[axis.key] ?? ""}
                onChange={(e) => {
                  const v = e.target.value;
                  setScores((prev) => ({
                    ...prev,
                    [axis.key]:
                      v === "" ? undefined : Math.min(10, Math.max(0, Number(v))),
                  }));
                }}
              />
            </label>
          ))}
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onSave(entry.id, { observation, scores });
              onClose();
            }}
            className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Save note
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
