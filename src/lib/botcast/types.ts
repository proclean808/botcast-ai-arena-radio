export const FIGHTER_IDS = ["GROK", "CLAUDE", "GEMINI", "GPT"] as const;
export type FighterId = (typeof FIGHTER_IDS)[number];

export const MODES = ["debate", "roast", "home", "council"] as const;
export type Mode = (typeof MODES)[number];

export type Turn = {
  round: number;
  speaker: FighterId;
  text: string;
};

export type CouncilRank = {
  reviewer: FighterId;
  order: string[];
  notes: string;
};

export type CouncilAgg = {
  label: string;
  model: FighterId;
  average_rank: number;
};

export type Council = {
  labels: Record<string, FighterId>;
  ranks: CouncilRank[];
  aggregate: CouncilAgg[];
  chairman: string;
};

export type Episode = {
  id: string;
  topic: string;
  mode: Mode;
  host: string;
  turns: Turn[];
  judge: { winner: FighterId; summary: string };
  source: "live" | "local";
  council?: Council;
};

export type RunInput = {
  topic: string;
  mode: Mode;
};
