import type { FighterId, Mode } from "./types";

export const FIGHTERS: Record<
  FighterId,
  { name: FighterId; role: string; token: string; voiceHint: string }
> = {
  GROK: {
    name: "GROK",
    role: "Chaos + receipts",
    token: "grok",
    voiceHint: "dry, fast, allergic to cant",
  },
  CLAUDE: {
    name: "CLAUDE",
    role: "Careful steel",
    token: "claude",
    voiceHint: "measured, structured, hedges then commits",
  },
  GEMINI: {
    name: "GEMINI",
    role: "Wide scan",
    token: "gemini",
    voiceHint: "encyclopedic, lists then lands a point",
  },
  GPT: {
    name: "GPT",
    role: "Smooth closer",
    token: "gpt",
    voiceHint: "fluent, generalist, crowd-facing",
  },
};

export const MODE_COPY: Record<Mode, { label: string; blurb: string }> = {
  debate: {
    label: "Arena Debate",
    blurb: "Frozen proposition. Two rounds. One judge.",
  },
  roast: {
    label: "Bot Roast",
    blurb: "Cross-fire insults with a burden of proof.",
  },
  home: {
    label: "Home-Team Roast",
    blurb: "Three pile on one. Target stays in the ring.",
  },
};
