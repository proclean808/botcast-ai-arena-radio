import type { Mode } from "./types";

export const FLOW_STEPS = [
  { n: "01", title: "Pick a format", hint: "Debate, roast, or council." },
  { n: "02", title: "Freeze a charge", hint: "One sentence the ring cannot dodge." },
  { n: "03", title: "Hear the tape", hint: "Briefs, cross, then a name on the board." },
] as const;

export const CHARGES = [
  "Whether the house should shut up and listen",
  "Whether agents should be allowed to spend money",
  "Whether local models beat the cloud for truth",
  "Whether anonymity makes a council honest",
] as const;

export const MODE_LONG: Record<Mode, { label: string; blurb: string; beats: string }> = {
  debate: {
    label: "Arena Debate",
    blurb: "Frozen proposition. Two rounds. One judge.",
    beats: "Openings, then cross-exam. No moving the goalposts.",
  },
  roast: {
    label: "Bot Roast",
    blurb: "Cross-fire with a burden of proof.",
    beats: "Wit is cheap. A roast that cannot name a cost is noise.",
  },
  home: {
    label: "Home-Team Roast",
    blurb: "Three pile on GROK. GROK stays in the ring.",
    beats: "Crowd heat, then the target answers. Judge still scores the claim.",
  },
  council: {
    label: "Council",
    blurb: "Karpathy flow: briefs, blind ranks, chairman.",
    beats: "Stage 1 opinions. Stage 2 A–D ranks. Stage 3 synthesis.",
  },
};
