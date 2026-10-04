import { FLAVOUR_AXES } from "./constants";
import type {
  Confidence,
  FlavourAxis,
  FlavourScores,
  ProcessDirection,
  ProcessEffect,
  ProcessKey,
  TasteChanges,
  TasteDelta,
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
    tasteChanges?: TasteChanges;
    processKey?: Exclude<ProcessKey, "raw">;
  } = {},
): ProcessEffect {
  return {
    experience,
    why,
    chemicals: opts.chemicals,
    direction: opts.direction ?? "shift",
    confidence: opts.confidence ?? "medium",
    relevant: opts.relevant ?? true,
    // Only store author-supplied taste changes here; inference runs at enrich time with processKey
    tasteChanges: opts.tasteChanges,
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

function setDelta(map: TasteChanges, axis: FlavourAxis, delta: TasteDelta) {
  map[axis] = delta;
}

function negated(text: string, word: string): boolean {
  const re = new RegExp(
    String.raw`\b(less|fewer|lose[sd]?|loses|losing|reduced?|lower|milder|softer|fades?|drops?|diminished?)\b(?:\s+\w+){0,3}\s+${word}`,
  );
  return re.test(text) || new RegExp(String.raw`${word}\s+(fades?|drops?|softens?|falls?|collapses?|vanishes?|dies)`).test(text);
}

/** Infer taste direction chips from sensory wording + process context. */
export function inferTasteChanges(
  effect: ProcessEffect,
  processKey?: Exclude<ProcessKey, "raw">,
): TasteChanges {
  if (!effect.relevant || effect.direction === "irrelevant") return {};
  const text = `${effect.experience} ${effect.why}`.toLowerCase();
  const out: TasteChanges = {};

  // SWEET
  if (/\b(much sweeter|very sweet|deeply sweet|intensely sweet|honeyed|jammy|candy-like)\b/.test(text)) {
    setDelta(out, "sweet", 2);
  } else if (
    /\b(sweeter|more sweet|sweetens|caramelis|carameliz|maltose)\b/.test(text) ||
    (/\bsweet\b/.test(text) && /\b(concentrat|deepens|amplif)/.test(text) && !negated(text, "sweet"))
  ) {
    if (!negated(text, "sweet")) setDelta(out, "sweet", 1);
  } else if (negated(text, "sweet") || /\b(less sweet|milder sweet|sweetness washes)\b/.test(text)) {
    setDelta(out, "sweet", -1);
  }

  // BITTER
  if (/\b(much more bitter|considerably more bitter|harsh bitter concentrate)\b/.test(text)) {
    setDelta(out, "bitter", 2);
  } else if (
    (/\b(more bitter|bitterness (rises|concentrates|increases)|bitterer|bitter punch|toasted bitterness)\b/.test(text) ||
      (/\bbitter/.test(text) && /\bconcentrat/.test(text))) &&
    !negated(text, "bitter")
  ) {
    setDelta(out, "bitter", 1);
  } else if (
    negated(text, "bitter") ||
    /\b(less bitter|loses bitterness|bitterness (drops|softens|falls|fades)|debitter|bitterness muted|milder than)\b/.test(text) ||
    (/\bbleach|leach/.test(text) && /\bbitter/.test(text))
  ) {
    setDelta(out, "bitter", /\b(drops a lot|much less bitter)\b/.test(text) ? -2 : -1);
  }

  // SOUR
  if (
    /\b(sourer|more sour|more tart|lactic|tart burst|sour-sweet|sour-savory|sour-anise|sour-peppery|sour-green|sour-celery|sour-herb|pickles?|acid frames)\b/.test(text) &&
    !negated(text, "sour")
  ) {
    setDelta(out, "sour", 1);
  } else if (negated(text, "sour") || /\b(less sour|sour softens|acid softens|tartness drops)\b/.test(text)) {
    setDelta(out, "sour", -1);
  }

  // SALTY / MINERAL
  if (
    /\b(saltier|more (salty|mineral)|salt (wakes|amplifies|enhances|essential)|mineral (note|finish|notes))\b/.test(text) &&
    !negated(text, "salty") &&
    !negated(text, "mineral")
  ) {
    setDelta(out, "salty", 1);
  } else if (negated(text, "salty") || negated(text, "mineral")) {
    setDelta(out, "salty", -1);
  }

  // UMAMI
  if (
    /\b(more umami|umami|savoury|savory|glutamate)\b/.test(text) &&
    !negated(text, "umami")
  ) {
    setDelta(out, "umami", 1);
  } else if (negated(text, "umami")) {
    setDelta(out, "umami", -1);
  }

  // ASTRINGENT
  if (
    /\b(more astringent|astringency (rises|increases)|more tannic)\b/.test(text) &&
    !negated(text, "astringent")
  ) {
    setDelta(out, "astringent", 1);
  } else if (
    negated(text, "astringent") ||
    /\b(less astringent|astringency (drops|softens|falls)|softens astringency)\b/.test(text)
  ) {
    setDelta(out, "astringent", -1);
  }

  // PUNGENT
  if (/\b(heat explodes|heat spikes|much hotter|pepper heat spikes)\b/.test(text)) {
    setDelta(out, "pungent", 2);
  } else if (
    /\b(more pungent|heat (spikes|blooms|builds)|peppery heat|sharper|mustard notes rise|pungency (rises|opens|surges)|cooling mint intensifies)\b/.test(text) &&
    !negated(text, "pungent") &&
    !negated(text, "heat")
  ) {
    setDelta(out, "pungent", 1);
  } else if (
    negated(text, "pungent") ||
    negated(text, "pepper") ||
    /\b(less pungent|heat (drops|fades)|pepper (fades|softens)|pungency (drops|weaker|fades)|milder heat|less aggressive|cooling softens|cooling drops)\b/.test(text)
  ) {
    setDelta(out, "pungent", /\b(drops a lot|much milder)\b/.test(text) ? -2 : -1);
  }

  // GREEN / HERBAL
  if (
    /\b(greener|more green|green surge|fresh green intensif|bright green)\b/.test(text) &&
    !negated(text, "green") &&
    !/\bless grassy\b/.test(text)
  ) {
    setDelta(out, "green", 1);
  } else if (
    negated(text, "green") ||
    /\b(less green|less grassy|green (fades|softens|collapses)|loses grassy|duller green|hay-like|loses punch|freshness fades|fresh note vanishes|aroma quieter|perfume fades)\b/.test(text)
  ) {
    setDelta(out, "green", -1);
  }

  // Process-aware soft defaults when still empty
  if (Object.keys(out).length === 0 && processKey) {
    const defaults = processDefaults(processKey, text, effect.direction);
    Object.assign(out, defaults);
  }

  return out;
}

function processDefaults(
  processKey: Exclude<ProcessKey, "raw">,
  text: string,
  direction: ProcessDirection,
): TasteChanges {
  const out: TasteChanges = {};
  switch (processKey) {
    case "roasted":
    case "fried":
      if (/\b(sweet|sugar|caramel|maillard|nutty)\b/.test(text)) setDelta(out, "sweet", 1);
      if (/\b(savory|savoury|umami|glutamate)\b/.test(text)) setDelta(out, "umami", 1);
      if (/\b(pepper|pungent|heat|mustard|allicin)\b/.test(text)) setDelta(out, "pungent", -1);
      if (/\b(green|grassy|fresh|herbal)\b/.test(text)) setDelta(out, "green", -1);
      break;
    case "dried":
      if (direction === "concentrate" || /\bconcentrat/.test(text)) {
        if (/\bbitter/.test(text)) setDelta(out, "bitter", 1);
        if (/\bsweet|sugar/.test(text)) setDelta(out, "sweet", 1);
        if (/\bsour|acid/.test(text)) setDelta(out, "sour", 1);
      }
      if (/\b(fresh|green|grassy|top-note)/.test(text)) setDelta(out, "green", -1);
      break;
    case "boiled":
    case "steamed":
    case "soakedWater":
      if (/\b(bitter|pungent|pepper|heat|astringent|mineral)/.test(text)) {
        if (/\bbitter/.test(text)) setDelta(out, "bitter", -1);
        if (/\b(pungent|pepper|heat)/.test(text)) setDelta(out, "pungent", -1);
        if (/\bastringent/.test(text)) setDelta(out, "astringent", -1);
      }
      if (/\b(green|fresh|aromatic|perfume)/.test(text)) setDelta(out, "green", -1);
      if (/\bmilder/.test(text) && /\bsweet/.test(text)) setDelta(out, "sweet", -1);
      break;
    case "fermented":
      setDelta(out, "sour", 1);
      if (/\bbitter/.test(text)) setDelta(out, "bitter", -1);
      if (/\b(pungent|pepper|heat|sulfur|sharp)/.test(text)) setDelta(out, "pungent", -1);
      break;
    case "crushed":
      if (/\b(aromatic|perfume|bloom|intensif|juice|opens|surges)/.test(text)) {
        if (/\bbitter/.test(text)) setDelta(out, "bitter", 1);
        if (/\b(pungent|pepper|heat|mustard|allicin)/.test(text)) setDelta(out, "pungent", 1);
        if (/\b(green|grassy|herbal)/.test(text)) setDelta(out, "green", 1);
        if (/\b(sour|tart|acid)/.test(text)) setDelta(out, "sour", 1);
        if (/\bsweet/.test(text)) setDelta(out, "sweet", 1);
      }
      break;
    case "sugarSalt":
      if (/\bsugar/.test(text)) setDelta(out, "sweet", 1);
      if (/\bsalt/.test(text)) setDelta(out, "salty", 1);
      if (/\bbitter/.test(text) && /\b(soft|mask)/.test(text)) setDelta(out, "bitter", -1);
      break;
    case "lowTemp":
      if (/\bmilder|softens|less/.test(text)) {
        if (/\bbitter/.test(text)) setDelta(out, "bitter", -1);
        if (/\b(pungent|heat)/.test(text)) setDelta(out, "pungent", -1);
      }
      break;
    case "frozen":
      if (/\b(duller|quieter|weaker|softer)/.test(text)) setDelta(out, "green", -1);
      break;
    case "milkInfusion":
      if (/\b(soft|mute|round|mild)/.test(text)) {
        if (/\bbitter/.test(text)) setDelta(out, "bitter", -1);
        if (/\b(pungent|pepper|heat)/.test(text)) setDelta(out, "pungent", -1);
        if (/\bastringent/.test(text)) setDelta(out, "astringent", -1);
      }
      break;
    default:
      break;
  }
  return out;
}

export function resolveTasteChanges(
  effect: ProcessEffect,
  processKey?: Exclude<ProcessKey, "raw">,
): TasteChanges {
  if (effect.tasteChanges && Object.keys(effect.tasteChanges).length > 0) {
    return effect.tasteChanges;
  }
  return inferTasteChanges(effect, processKey);
}

export function tasteChangeChips(
  changes: TasteChanges,
): { axis: FlavourAxis; label: string; delta: TasteDelta; up: boolean }[] {
  const chips: { axis: FlavourAxis; label: string; delta: TasteDelta; up: boolean }[] = [];
  for (const axis of FLAVOUR_AXES) {
    const delta = changes[axis.key];
    if (!delta) continue;
    const up = delta > 0;
    const base = up ? axis.up : axis.down;
    const label = Math.abs(delta) >= 2 ? `much ${base}` : base;
    chips.push({ axis: axis.key, label, delta, up });
  }
  return chips;
}

export function enrichProcessEffect(
  effect: ProcessEffect,
  processKey?: Exclude<ProcessKey, "raw">,
): ProcessEffect {
  if (!effect.relevant) return effect;
  if (effect.tasteChanges && Object.keys(effect.tasteChanges).length > 0) return effect;
  const inferred = inferTasteChanges(effect, processKey);
  if (Object.keys(inferred).length === 0) return effect;
  return { ...effect, tasteChanges: inferred };
}
