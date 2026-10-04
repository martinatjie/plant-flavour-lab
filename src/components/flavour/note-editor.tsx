"use client";

import { useEffect, useState } from "react";
import { FLAVOUR_AXES } from "@/lib/flavour/constants";
import type { FlavourScores, PersonalNote, PlantPartEntry } from "@/lib/flavour/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
  const [observation, setObservation] = useState("");
  const [scores, setScores] = useState<Partial<FlavourScores>>({});

  useEffect(() => {
    if (!entry) return;
    setObservation(note?.observation ?? "");
    setScores(note?.scores ?? {});
  }, [entry, note]);

  if (!entry) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/35 p-3 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-title"
        className="animate-rise w-full max-w-lg rounded-xl border border-border bg-card p-4 shadow-xl sm:p-5"
      >
        <h3 id="note-title" className="font-heading text-xl font-semibold">
          Your tasting — {entry.plant} ({entry.part})
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Compare subjectively to the monkey: raw celery leaf bitterness = 5/10.
        </p>

        <label className="mt-4 block text-sm font-medium">
          Observation
          <textarea
            className="mt-1 min-h-28 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-ring focus:ring-2"
            value={observation}
            onChange={(e) => setObservation(e.target.value)}
            placeholder="What did you taste after crushing / roasting / steeping…?"
          />
        </label>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {FLAVOUR_AXES.map((axis) => (
            <label key={axis.key} className="text-xs font-medium">
              {axis.label}
              <Input
                type="number"
                min={0}
                max={10}
                step={1}
                className="mt-1 h-9"
                value={scores[axis.key] ?? ""}
                onChange={(e) => {
                  const v = e.target.value;
                  setScores((prev) => ({
                    ...prev,
                    [axis.key]: v === "" ? undefined : Math.min(10, Math.max(0, Number(v))),
                  }));
                }}
              />
            </label>
          ))}
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              onSave(entry.id, { observation, scores });
              onClose();
            }}
          >
            Save note
          </Button>
        </div>
      </div>
    </div>
  );
}
