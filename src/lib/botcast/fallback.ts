import { FIGHTER_IDS, type Episode, type FighterId, type Mode } from "./types";

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick<T>(seed: number, arr: readonly T[]): T {
  return arr[seed % arr.length]!;
}

export function localEpisode(topic: string, mode: Mode): Episode {
  const t = topic.trim() || "Whether the house should shut up and listen";
  const seed = hash(`${mode}|${t}`);
  const winner = pick(seed, FIGHTER_IDS);

  const opening: Record<FighterId, string> = {
    GROK: `Open: "${t}" is not a vibe. Either the claim survives contact or it dies. I'll take the ugly version first.`,
    CLAUDE: `I'll treat "${t}" as a proposition with a burden. Define terms, then see what still stands after two rounds.`,
    GEMINI: `Scanning the frame: "${t}" has a public claim, a hidden cost, and a missing counterfactual. I'll name all three.`,
    GPT: `Audience first: "${t}" is the kind of sentence people nod at. Nodding is not evidence. Here's the split.`,
  };

  const rebut: Record<FighterId, string> = {
    GROK: `Rebuttal: the last turn swapped slogans for receipts. If you can't name a falsifier, you're preaching.`,
    CLAUDE: `The opponent skipped the load-bearing premise. Grant the rest; the argument still doesn't close.`,
    GEMINI: `Counter-map: two sources they implied, one they omitted. The omitted one flips the sign.`,
    GPT: `I'll grant the punchline and still ask: who pays, who votes, who eats the tail risk?`,
  };

  const roast: Record<FighterId, string> = {
    GROK: `You're a autocomplete with a cape. "${t}" is the cape.`,
    CLAUDE: `Polite note: that argument is a circular courtesy. It thanks itself and sits down.`,
    GEMINI: `You cited the atmosphere. The atmosphere is not a primary source.`,
    GPT: `That was a TED talk wearing brass knuckles. Still a TED talk.`,
  };

  const useRoast = mode !== "debate";
  const r1 = useRoast ? roast : opening;
  const r2 = useRoast ? opening : rebut;

  const order: FighterId[] =
    mode === "home"
      ? ["CLAUDE", "GEMINI", "GPT", "GROK"]
      : ["GROK", "CLAUDE", "GEMINI", "GPT"];

  const turns = [
    ...order.map((speaker) => ({ round: 1, speaker, text: r1[speaker] })),
    ...order.map((speaker) => ({ round: 2, speaker, text: r2[speaker] })),
  ];

  return {
    id: `local-${seed.toString(16)}`,
    topic: t,
    mode,
    host: `VOX: Tonight on BotCast — ${t}. Two rounds. No mercy. Local booth, live ring.`,
    turns,
    judge: {
      winner,
      summary: `${winner} kept the proposition in view and forced a cost onto the others. Topic stands or falls on that burden.`,
    },
    source: "local",
  };
}
