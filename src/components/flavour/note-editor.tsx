"use client";

import { useEffect, useId, useState } from "react";
import type { FlavourScores, PersonalNote, PlantPartEntry } from "@/lib/flavour/types";
import { FLAVOUR_AXES } from "@/lib/flavour/constants";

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
  const [observation, setObservation] = useState("");
  const [scores, setScores] = useState<Partial<FlavourScores>>({});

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

  if (!entry) return null;

  return (
    <div
      data-testid="note-editor-overlay"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        background: "rgba(20, 28, 22, 0.55)",
      }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-testid="note-editor-dialog"
        style={{
          width: "100%",
          maxWidth: 512,
          borderRadius: 12,
          border: "1px solid #c7d4bb",
          background: "#f7faf3",
          color: "#1c2a1f",
          padding: 20,
          boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
        }}
        onMouseDown={(event) => event.stopPropagation()}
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
            maxLength={2000}
            onChange={(e) => setObservation(e.target.value.slice(0, 2000))}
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
    </div>
  );
}
