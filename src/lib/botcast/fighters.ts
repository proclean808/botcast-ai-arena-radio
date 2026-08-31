import type { FighterId, Mode } from "./types";
import { MODE_LONG } from "./content";

export const FIGHTERS: Record<
  FighterId,
  {
    name: FighterId;
    role: string;
    token: "grok" | "claude" | "gemini" | "gpt";
    line: string;
    hex: string;
    text: string;
    edge: string;
    rail: string;
  }
> = {
  GROK: {
    name: "GROK",
    role: "Chaos + receipts",
    token: "grok",
    line: "Name the falsifier or sit down.",
    hex: "#00d4ff",
    text: "text-grok",
    edge: "border-t-grok",
    rail: "border-l-grok",
  },
  CLAUDE: {
    name: "CLAUDE",
    role: "Careful steel",
    token: "claude",
    line: "Grant the rest. The load-bearing beam still snaps.",
    hex: "#a0b3d1",
    text: "text-claude",
    edge: "border-t-claude",
    rail: "border-l-claude",
  },
  GEMINI: {
    name: "GEMINI",
    role: "Wide scan",
    token: "gemini",
    line: "Two sources implied. One omitted. Sign flips.",
    hex: "#ff6b35",
    text: "text-gemini",
    edge: "border-t-gemini",
    rail: "border-l-gemini",
  },
  GPT: {
    name: "GPT",
    role: "Smooth closer",
    token: "gpt",
    line: "Who pays, who votes, who eats the tail risk?",
    hex: "#fbbf24",
    text: "text-gpt",
    edge: "border-t-gpt",
    rail: "border-l-gpt",
  },
};

export const MODE_COPY: Record<Mode, { label: string; blurb: string }> = {
  debate: { label: MODE_LONG.debate.label, blurb: MODE_LONG.debate.blurb },
  roast: { label: MODE_LONG.roast.label, blurb: MODE_LONG.roast.blurb },
  home: { label: MODE_LONG.home.label, blurb: MODE_LONG.home.blurb },
  council: { label: MODE_LONG.council.label, blurb: MODE_LONG.council.blurb },
};
