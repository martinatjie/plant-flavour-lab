import type {
  Confidence,
  FlavourScores,
  ProcessDirection,
  ProcessEffect,
} from "./types";

export function scores(
  partial: Partial<FlavourScores> & Pick<FlavourScores, "bitter">,
): FlavourScores {
  return {
    bitter: partial.bitter,
    sweet: partial.sweet ?? 0,
    sour: partial.sour ?? 0,
    salty: partial.salty ?? 0,
    umami: partial.umami ?? 0,
    astringent: partial.astringent ?? 0,
    pungent: partial.pungent ?? 0,
    green: partial.green ?? 0,
  };
}

export function summarise(s: FlavourScores): string {
  const parts: string[] = [];
  const push = (label: string, value: number, threshold = 1) => {
    if (value >= threshold) parts.push(`${label} ${value}/10`);
  };
  push("bitter", s.bitter);
  push("sweet", s.sweet);
  push("sour", s.sour);
  push("salty/mineral", s.salty);
  push("umami", s.umami);
  push("astringent", s.astringent);
  push("pungent", s.pungent);
  push("green/herbal", s.green);
  return parts.join(" · ") || "very mild";
}

export function effect(
  experience: string,
  why: string,
  opts: {
    chemicals?: string;
    direction?: ProcessDirection;
    confidence?: Confidence;
    relevant?: boolean;
  } = {},
): ProcessEffect {
  return {
    experience,
    why,
    chemicals: opts.chemicals,
    direction: opts.direction ?? "shift",
    confidence: opts.confidence ?? "medium",
    relevant: opts.relevant ?? true,
  };
}

export function na(
  reason = "Not particularly relevant for this part's chemistry or texture.",
): ProcessEffect {
  return {
    experience: "—",
    why: reason,
    direction: "irrelevant",
    confidence: "high",
    relevant: false,
  };
}

export function scoreBand(value: number): 1 | 2 | 3 | 4 | 5 {
  if (value <= 1) return 1;
  if (value <= 3) return 2;
  if (value <= 5) return 3;
  if (value <= 7) return 4;
  return 5;
}

export function directionClass(direction: ProcessDirection): string {
  switch (direction) {
    case "increase":
    case "concentrate":
      return "cell-up";
    case "decrease":
      return "cell-down";
    case "extract":
      return "cell-extract";
    case "shift":
      return "cell-shift";
    case "baseline":
      return "cell-base";
    case "irrelevant":
    default:
      return "cell-na";
  }
}
