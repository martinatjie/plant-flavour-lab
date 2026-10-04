"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BRAND,
  MONKEYS,
  PART_SECTIONS,
} from "@/lib/flavour/constants";
import { ALL_ENTRIES, entriesByCategory, searchEntries } from "@/lib/flavour/data";
import type { PartCategory, PersonalNote, PlantPartEntry } from "@/lib/flavour/types";
import { ColourLegend, MonkeyLegend, ProcessLegend } from "./score-chips";
import { FlavourTable } from "./flavour-table";
import { NoteEditor } from "./note-editor";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const NOTES_KEY = "plant-flavour-lab-notes-v1";

export function PlantLab() {
  const [query, setQuery] = useState("");
  const [activeSection, setActiveSection] = useState<PartCategory | "all">("all");
  const [notes, setNotes] = useState<Record<string, PersonalNote>>({});
  const [editing, setEditing] = useState<PlantPartEntry | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const raw = localStorage.getItem(NOTES_KEY);
      if (raw) setNotes(JSON.parse(raw) as Record<string, PersonalNote>);
    } catch {
      // ignore corrupt storage
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }, [notes, mounted]);

  const filtered = useMemo(() => {
    const base = query.trim()
      ? searchEntries(query)
      : activeSection === "all"
        ? ALL_ENTRIES
        : entriesByCategory(activeSection);
    if (query.trim() && activeSection !== "all") {
      return base.filter((e) => e.partCategory === activeSection);
    }
    return base;
  }, [query, activeSection]);

  const sectionsToRender = useMemo(() => {
    if (query.trim() || activeSection !== "all") {
      return [
        {
          id: "results" as const,
          title: query.trim()
            ? `Search results (${filtered.length})`
            : PART_SECTIONS.find((s) => s.id === activeSection)?.title ?? "Results",
          blurb: query.trim()
            ? "Matching plants and parts, alphabetically."
            : PART_SECTIONS.find((s) => s.id === activeSection)?.blurb ?? "",
          entries: filtered,
        },
      ];
    }
    return PART_SECTIONS.map((section) => ({
      ...section,
      entries: entriesByCategory(section.id),
    }));
  }, [activeSection, filtered, query]);

  return (
    <div className="relative mx-auto max-w-[1400px] px-4 pb-20 pt-6 sm:px-6 lg:px-8">
      <header className="lab-hero relative overflow-hidden rounded-2xl px-5 py-10 shadow-sm sm:px-10 sm:py-14">
        <div className="hero-glow pointer-events-none absolute -right-10 top-0 h-56 w-56 rounded-full bg-[rgba(201,120,42,0.45)] blur-3xl" />
        <div className="relative max-w-3xl">
          <p className="animate-rise font-heading text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            {BRAND}
          </p>
          <h1 className="animate-rise-delay mt-4 max-w-2xl font-heading text-2xl font-medium leading-snug text-white sm:text-3xl">
            A living experimenter&apos;s table for how plants change when you crush, dry, roast, steep, or extract them.
          </h1>
          <p className="animate-rise-delay-2 mt-4 max-w-xl text-sm leading-relaxed text-[#e7f0e4] sm:text-base">
            Built for South African kitchens and gardens. Rows are edible plant parts; columns are chemically meaningful processes. Every taste axis has a comparative monkey at 5/10.
          </p>
          <div className="animate-rise-delay-2 mt-6 flex flex-wrap gap-2">
            {MONKEYS.slice(0, 3).map((m) => (
              <Badge
                key={m.axis}
                className="border border-white/25 bg-[#c9782a] text-white hover:bg-[#c9782a]"
              >
                {m.label}: {m.plant} = 5/10
              </Badge>
            ))}
            <Badge className="border border-white/30 bg-[#244a30] text-white hover:bg-[#244a30]">
              +{MONKEYS.length - 3} more monkeys
            </Badge>
            <Badge className="border border-white/30 bg-[#244a30] text-white hover:bg-[#244a30]">
              {ALL_ENTRIES.length} plant-part entries
            </Badge>
          </div>
        </div>
      </header>

      <section className="animate-rise mt-8 grid gap-4 rounded-xl border border-border bg-card/80 p-4 backdrop-blur sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-heading text-2xl font-semibold">How to read the lab</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Raw cells show the sensory baseline. Process cells show what you experience, whether it becomes sweeter / saltier / more bitter (and so on), why chemically, and a confidence tag. Use <span className="font-semibold text-foreground">Add note</span> on each plant row to log your own tasting scores.
            </p>
          </div>
          <div className="w-full max-w-md">
            <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Search plants or parts
            </label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. celery, spekboom, zest, aloe…"
              className="mt-1 flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        </div>
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Taste monkeys (each = 5/10 on its axis)
          </h3>
          <MonkeyLegend />
        </div>
        <ColourLegend />
        <ProcessLegend />
        <p className="text-xs text-muted-foreground">
          All scores are comparative to these monkeys, not laboratory measurements. Taste chips (↑ sweeter, ↓ less bitter, …) describe the direction of change versus that row&apos;s raw baseline.
        </p>
      </section>

      <nav className="sticky top-0 z-20 -mx-4 mt-6 border-y border-border/70 bg-[color-mix(in_oklab,var(--background)_88%,white)] px-4 py-3 backdrop-blur sm:-mx-0 sm:rounded-xl sm:border sm:px-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          <Button
            size="sm"
            variant={activeSection === "all" && !query ? "default" : "outline"}
            onClick={() => {
              setActiveSection("all");
              setQuery("");
            }}
          >
            All sections
          </Button>
          {PART_SECTIONS.map((section) => (
            <Button
              key={section.id}
              size="sm"
              variant={activeSection === section.id && !query ? "default" : "outline"}
              onClick={() => {
                setActiveSection(section.id);
                setQuery("");
                document.getElementById(`section-${section.id}`)?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
            >
              {section.title}
            </Button>
          ))}
        </div>
      </nav>

      <div className="mt-8 space-y-12">
        {sectionsToRender.map((section) => (
          <section
            key={section.id}
            id={section.id === "results" ? "results" : `section-${section.id}`}
            className="scroll-mt-24"
          >
            <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-heading text-3xl font-semibold tracking-tight">
                  {section.title}
                </h2>
                {section.blurb ? (
                  <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{section.blurb}</p>
                ) : null}
              </div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                {section.entries.length} rows · A–Z within section
              </p>
            </div>
            <FlavourTable
              entries={section.entries}
              notes={notes}
              onOpenNote={setEditing}
            />
          </section>
        ))}
      </div>

      <section className="mt-14 rounded-xl border border-border bg-card/80 p-5">
        <h2 className="font-heading text-2xl font-semibold">Safety & confidence</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          <li>
            Toxic / not-recommended rows (potato leaves, rhubarb leaves, apple seeds, tomato leaves) stay visible so you do not accidentally experiment with them.
          </li>
          <li>
            High confidence marks well-established pathways (e.g. garlic alliinase → allicin, mustard myrosinase, citrus peel limonene). Experimental marks are invitations to taste and log — not facts.
          </li>
          <li>
            Availability focuses on what you can commonly buy or grow in South Africa, including indigenous options like spekboom, amaranth/morogo, marula, and amadumbe.
          </li>
        </ul>
      </section>

      <NoteEditor
        entry={editing}
        note={editing ? notes[editing.id] : undefined}
        onClose={() => setEditing(null)}
        onSave={(entryId, data) => {
          setNotes((prev) => ({
            ...prev,
            [entryId]: {
              entryId,
              ...data,
              updatedAt: new Date().toISOString(),
            },
          }));
        }}
      />
    </div>
  );
}
