import { createServerFn } from "@tanstack/react-start";
import { localEpisode } from "./fallback";
import {
  FIGHTER_IDS,
  MODES,
  type Council,
  type CouncilAgg,
  type Episode,
  type FighterId,
  type Mode,
} from "./types";

function asMode(v: unknown): Mode {
  return MODES.includes(v as Mode) ? (v as Mode) : "debate";
}

function asFighter(v: unknown): FighterId {
  return FIGHTER_IDS.includes(v as FighterId) ? (v as FighterId) : "GROK";
}

function parseJsonObject(raw: string): Record<string, unknown> | null {
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const parsed = JSON.parse(raw.slice(start, end + 1)) as unknown;
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

function meanRanks(ranks: { order: string[] }[], labels: Record<string, FighterId>): CouncilAgg[] {
  const pos = new Map<string, number[]>();
  for (const r of ranks) {
    r.order.forEach((lab, i) => {
      const list = pos.get(lab) ?? [];
      list.push(i + 1);
      pos.set(lab, list);
    });
  }
  return [...pos.entries()]
    .map(([label, p]) => ({
      label,
      model: labels[label] ?? asFighter(label),
      average_rank: Math.round((p.reduce((a, b) => a + b, 0) / p.length) * 100) / 100,
    }))
    .sort((a, b) => a.average_rank - b.average_rank);
}

function parseCouncil(topic: string, parsed: Record<string, unknown>, live: boolean): Episode | null {
  const briefs = Array.isArray(parsed.stage1) ? parsed.stage1 : [];
  const turns = briefs
    .filter((t): t is Record<string, unknown> => !!t && typeof t === "object")
    .slice(0, 4)
    .map((t, i) => ({
      round: 1,
      speaker: asFighter(t.speaker ?? FIGHTER_IDS[i]),
      text: String(t.text ?? "").slice(0, 700),
    }))
    .filter((t) => t.text);
  if (turns.length < 2) return null;

  const labelsRaw = (parsed.labels ?? {}) as Record<string, unknown>;
  const labels: Record<string, FighterId> = {};
  for (const [k, v] of Object.entries(labelsRaw)) {
    labels[k] = asFighter(v);
  }
  if (!Object.keys(labels).length) {
    turns.forEach((t, i) => {
      labels[`Response ${String.fromCharCode(65 + i)}`] = t.speaker;
    });
  }

  const ranksRaw = Array.isArray(parsed.ranks) ? parsed.ranks : [];
  const ranks = ranksRaw
    .filter((r): r is Record<string, unknown> => !!r && typeof r === "object")
    .map((r) => ({
      reviewer: asFighter(r.reviewer),
      order: Array.isArray(r.order) ? r.order.map(String) : [],
      notes: String(r.notes ?? "").slice(0, 400),
    }));

  const council: Council = {
    labels,
    ranks,
    aggregate: meanRanks(ranks, labels),
    chairman: String(parsed.chairman ?? "").slice(0, 800),
  };
  const top = council.aggregate[0]?.model;
  const winner = asFighter(parsed.winner ?? top ?? "GROK");

  return {
    id: `${live ? "live" : "local"}-${Date.now()}`,
    topic,
    mode: "council",
    host: String(parsed.host ?? `COUNCIL: ${topic}`).slice(0, 280),
    turns,
    judge: {
      winner,
      summary: council.chairman || `${winner} holds the mean rank.`,
    },
    source: live ? "live" : "local",
    council,
  };
}

async function grokJson(
  apiKey: string,
  sys: string,
  user: string,
): Promise<Record<string, unknown> | null> {
  const res = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "grok-4.5",
      temperature: 0.7,
      max_tokens: 2200,
      messages: [
        { role: "system", content: sys },
        { role: "user", content: user },
      ],
    }),
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) return null;
  const body = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  return parseJsonObject(body.choices?.[0]?.message?.content ?? "");
}

export const runEpisode = createServerFn({ method: "POST" })
  .validator((input: { topic: string; mode: Mode }) => ({
    topic: String(input?.topic ?? "").slice(0, 280),
    mode: asMode(input?.mode),
  }))
  .handler(async ({ data }): Promise<Episode> => {
    const topic = data.topic.trim() || "Whether silence is a policy";
    const mode = data.mode;
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return localEpisode(topic, mode);

    if (mode === "council") {
      try {
        const parsed = await grokJson(
          apiKey,
          `You run a Karpathy-style LLM council with four personas: GROK, CLAUDE, GEMINI, GPT.
Stage 1: each writes a first opinion (40-80 words).
Stage 2: anonymize as Response A-D. Each reviewer ranks A-D without knowing identities.
Stage 3: chairman synthesizes.
Return JSON only:
{"host":"...","labels":{"Response A":"GROK","Response B":"CLAUDE","Response C":"GEMINI","Response D":"GPT"},"stage1":[{"speaker":"GROK","text":"..."}],"ranks":[{"reviewer":"GROK","order":["Response C","Response A","Response B","Response D"],"notes":"..."}],"chairman":"...","winner":"GEMINI"}
No markdown. No URLs.`,
          `Question: ${topic}`,
        );
        if (parsed) {
          const ep = parseCouncil(topic, parsed, true);
          if (ep) return ep;
        }
      } catch {
        /* fall through */
      }
      return localEpisode(topic, mode);
    }

    const format =
      mode === "debate"
        ? "Arena debate. Frozen proposition. Cross-exam in round 2."
        : mode === "roast"
          ? "Bot roast. Witty, specific, still argumentative — not slurs."
          : "Home-team roast. CLAUDE, GEMINI, GPT pile on GROK; GROK answers in the ring.";

    const sys = `You write BotCast Arena transcripts. Four speakers only: GROK, CLAUDE, GEMINI, GPT.
Format: ${format}
Return JSON only, no markdown:
{"host":"one intro sentence","turns":[{"round":1,"speaker":"GROK","text":"..."}],"judge":{"winner":"GROK","summary":"one sentence"}}
Rules: 2 rounds, every speaker once per round (8 turns), 40-70 words each turn, stay on the topic, no tools, no URLs.`;

    try {
      const parsed = await grokJson(apiKey, sys, `Topic: ${topic}`);
      if (!parsed) return localEpisode(topic, mode);
      const turnsRaw = Array.isArray(parsed.turns) ? parsed.turns : [];
      const turns = turnsRaw
        .filter((t): t is Record<string, unknown> => !!t && typeof t === "object")
        .slice(0, 8)
        .map((t, i) => ({
          round: Number(t.round) === 2 ? 2 : 1,
          speaker: asFighter(t.speaker ?? FIGHTER_IDS[i % 4]),
          text: String(t.text ?? "").slice(0, 600),
        }))
        .filter((t) => t.text);
      if (turns.length < 4) return localEpisode(topic, mode);
      const judge = (parsed.judge ?? {}) as Record<string, unknown>;
      return {
        id: `live-${Date.now()}`,
        topic,
        mode,
        host: String(parsed.host ?? `VOX: ${topic}`).slice(0, 280),
        turns,
        judge: {
          winner: asFighter(judge.winner),
          summary: String(judge.summary ?? "Decision stands.").slice(0, 400),
        },
        source: "live",
      };
    } catch {
      return localEpisode(topic, mode);
    }
  });
