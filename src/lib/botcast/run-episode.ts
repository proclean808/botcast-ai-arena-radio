import { createServerFn } from "@tanstack/react-start";
import { localEpisode } from "./fallback";
import { FIGHTER_IDS, MODES, type Episode, type FighterId, type Mode } from "./types";

function asMode(v: unknown): Mode {
  return MODES.includes(v as Mode) ? (v as Mode) : "debate";
}

function asFighter(v: unknown): FighterId {
  return FIGHTER_IDS.includes(v as FighterId) ? (v as FighterId) : "GROK";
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
      const res = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "grok-4.5",
          temperature: 0.8,
          max_tokens: 1800,
          messages: [
            { role: "system", content: sys },
            { role: "user", content: `Topic: ${topic}` },
          ],
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) return localEpisode(topic, mode);
      const body = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const raw = body.choices?.[0]?.message?.content ?? "";
      const start = raw.indexOf("{");
      const end = raw.lastIndexOf("}");
      if (start < 0 || end <= start) return localEpisode(topic, mode);
      const parsed = JSON.parse(raw.slice(start, end + 1)) as {
        host?: string;
        turns?: { round?: number; speaker?: string; text?: string }[];
        judge?: { winner?: string; summary?: string };
      };
      const turns = Array.isArray(parsed.turns)
        ? parsed.turns
            .filter((t) => t && t.text)
            .slice(0, 8)
            .map((t, i) => ({
              round: Number(t.round) === 2 ? 2 : 1,
              speaker: asFighter(t.speaker ?? FIGHTER_IDS[i % 4]),
              text: String(t.text).slice(0, 600),
            }))
        : [];
      if (turns.length < 4) return localEpisode(topic, mode);
      return {
        id: `live-${Date.now()}`,
        topic,
        mode,
        host: String(parsed.host ?? `VOX: ${topic}`).slice(0, 280),
        turns,
        judge: {
          winner: asFighter(parsed.judge?.winner),
          summary: String(parsed.judge?.summary ?? "Decision stands.").slice(0, 400),
        },
        source: "live",
      };
    } catch {
      return localEpisode(topic, mode);
    }
  });
