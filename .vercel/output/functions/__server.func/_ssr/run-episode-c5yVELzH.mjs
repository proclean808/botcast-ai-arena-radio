import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
import { n as MODES, t as FIGHTER_IDS } from "./types-BkShssTn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/run-episode-c5yVELzH.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function hash(s) {
	let h = 2166136261;
	for (let i = 0; i < s.length; i++) {
		h ^= s.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return h >>> 0;
}
function pick(seed, arr) {
	return arr[seed % arr.length];
}
function localEpisode(topic, mode) {
	const t = topic.trim() || "Whether the house should shut up and listen";
	const seed = hash(`${mode}|${t}`);
	const winner = pick(seed, FIGHTER_IDS);
	const opening = {
		GROK: `Open: "${t}" is not a vibe. Either the claim survives contact or it dies. I'll take the ugly version first.`,
		CLAUDE: `I'll treat "${t}" as a proposition with a burden. Define terms, then see what still stands after two rounds.`,
		GEMINI: `Scanning the frame: "${t}" has a public claim, a hidden cost, and a missing counterfactual. I'll name all three.`,
		GPT: `Audience first: "${t}" is the kind of sentence people nod at. Nodding is not evidence. Here's the split.`
	};
	const rebut = {
		GROK: `Rebuttal: the last turn swapped slogans for receipts. If you can't name a falsifier, you're preaching.`,
		CLAUDE: `The opponent skipped the load-bearing premise. Grant the rest; the argument still doesn't close.`,
		GEMINI: `Counter-map: two sources they implied, one they omitted. The omitted one flips the sign.`,
		GPT: `I'll grant the punchline and still ask: who pays, who votes, who eats the tail risk?`
	};
	const roast = {
		GROK: `You're a autocomplete with a cape. "${t}" is the cape.`,
		CLAUDE: `Polite note: that argument is a circular courtesy. It thanks itself and sits down.`,
		GEMINI: `You cited the atmosphere. The atmosphere is not a primary source.`,
		GPT: `That was a TED talk wearing brass knuckles. Still a TED talk.`
	};
	const useRoast = mode !== "debate";
	const r1 = useRoast ? roast : opening;
	const r2 = useRoast ? opening : rebut;
	const order = mode === "home" ? [
		"CLAUDE",
		"GEMINI",
		"GPT",
		"GROK"
	] : [
		"GROK",
		"CLAUDE",
		"GEMINI",
		"GPT"
	];
	const turns = [...order.map((speaker) => ({
		round: 1,
		speaker,
		text: r1[speaker]
	})), ...order.map((speaker) => ({
		round: 2,
		speaker,
		text: r2[speaker]
	}))];
	return {
		id: `local-${seed.toString(16)}`,
		topic: t,
		mode,
		host: `VOX: Tonight on BotCast — ${t}. Two rounds. No mercy. Local booth, live ring.`,
		turns,
		judge: {
			winner,
			summary: `${winner} kept the proposition in view and forced a cost onto the others. Topic stands or falls on that burden.`
		},
		source: "local"
	};
}
function asMode(v) {
	return MODES.includes(v) ? v : "debate";
}
function asFighter(v) {
	return FIGHTER_IDS.includes(v) ? v : "GROK";
}
var runEpisode_createServerFn_handler = createServerRpc({
	id: "607e33784af2b70a266aa022ddcdfc0275e02e87962a03e3e67b24283b042a42",
	name: "runEpisode",
	filename: "src/lib/botcast/run-episode.ts"
}, (opts) => runEpisode.__executeServer(opts));
var runEpisode = createServerFn({ method: "POST" }).validator((input) => ({
	topic: String(input?.topic ?? "").slice(0, 280),
	mode: asMode(input?.mode)
})).handler(runEpisode_createServerFn_handler, async ({ data }) => {
	const topic = data.topic.trim() || "Whether silence is a policy";
	const mode = data.mode;
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return localEpisode(topic, mode);
	const sys = `You write BotCast Arena transcripts. Four speakers only: GROK, CLAUDE, GEMINI, GPT.
Format: ${mode === "debate" ? "Arena debate. Frozen proposition. Cross-exam in round 2." : mode === "roast" ? "Bot roast. Witty, specific, still argumentative — not slurs." : "Home-team roast. CLAUDE, GEMINI, GPT pile on GROK; GROK answers in the ring."}
Return JSON only, no markdown:
{"host":"one intro sentence","turns":[{"round":1,"speaker":"GROK","text":"..."}],"judge":{"winner":"GROK","summary":"one sentence"}}
Rules: 2 rounds, every speaker once per round (8 turns), 40-70 words each turn, stay on the topic, no tools, no URLs.`;
	try {
		const res = await fetch("https://api.x.ai/v1/chat/completions", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${apiKey}`
			},
			body: JSON.stringify({
				model: "grok-4.5",
				temperature: .8,
				max_tokens: 1800,
				messages: [{
					role: "system",
					content: sys
				}, {
					role: "user",
					content: `Topic: ${topic}`
				}]
			}),
			signal: AbortSignal.timeout(12e3)
		});
		if (!res.ok) return localEpisode(topic, mode);
		const raw = (await res.json()).choices?.[0]?.message?.content ?? "";
		const start = raw.indexOf("{");
		const end = raw.lastIndexOf("}");
		if (start < 0 || end <= start) return localEpisode(topic, mode);
		const parsed = JSON.parse(raw.slice(start, end + 1));
		const turns = Array.isArray(parsed.turns) ? parsed.turns.filter((t) => t && t.text).slice(0, 8).map((t, i) => ({
			round: Number(t.round) === 2 ? 2 : 1,
			speaker: asFighter(t.speaker ?? FIGHTER_IDS[i % 4]),
			text: String(t.text).slice(0, 600)
		})) : [];
		if (turns.length < 4) return localEpisode(topic, mode);
		return {
			id: `live-${Date.now()}`,
			topic,
			mode,
			host: String(parsed.host ?? `VOX: ${topic}`).slice(0, 280),
			turns,
			judge: {
				winner: asFighter(parsed.judge?.winner),
				summary: String(parsed.judge?.summary ?? "Decision stands.").slice(0, 400)
			},
			source: "live"
		};
	} catch {
		return localEpisode(topic, mode);
	}
});
//#endregion
export { runEpisode_createServerFn_handler };
