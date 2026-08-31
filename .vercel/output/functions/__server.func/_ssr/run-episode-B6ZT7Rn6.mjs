import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
import { n as MODES, t as FIGHTER_IDS } from "./types-DebWJXtV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/run-episode-B6ZT7Rn6.js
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
function rotate(arr, n) {
	const a = [...arr];
	return a.map((_, i) => a[(i + n) % a.length]);
}
function localCouncil(topic, seed, winner) {
	const labels = {
		"Response A": "GROK",
		"Response B": "CLAUDE",
		"Response C": "GEMINI",
		"Response D": "GPT"
	};
	const base = [
		"Response A",
		"Response B",
		"Response C",
		"Response D"
	];
	const ranks = FIGHTER_IDS.map((reviewer, i) => {
		const order = rotate(base, (seed + i) % 4);
		return {
			reviewer,
			order,
			notes: `${reviewer} ranks under blind labels. Lead: ${order[0]}.`
		};
	});
	const scores = /* @__PURE__ */ new Map();
	for (const r of ranks) r.order.forEach((lab, pos) => {
		const list = scores.get(lab) ?? [];
		list.push(pos + 1);
		scores.set(lab, list);
	});
	const aggregate = [...scores.entries()].map(([label, pos]) => ({
		label,
		model: labels[label] ?? "GROK",
		average_rank: Math.round(pos.reduce((a, b) => a + b, 0) / pos.length * 100) / 100
	})).sort((a, b) => a.average_rank - b.average_rank);
	if (aggregate[0]) aggregate[0].model = winner;
	return {
		labels,
		ranks,
		aggregate,
		chairman: `Chairman synthesis: ${winner} holds the mean rank. Topic: ${topic}.`
	};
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
	if (mode === "council") {
		const turns = [
			"GROK",
			"CLAUDE",
			"GEMINI",
			"GPT"
		].map((speaker) => ({
			round: 1,
			speaker,
			text: opening[speaker]
		}));
		const council = localCouncil(t, seed, winner);
		return {
			id: `local-${seed.toString(16)}`,
			topic: t,
			mode,
			host: `COUNCIL: Stage 1 briefs on "${t}". Blind ranks next. Chairman last.`,
			turns,
			judge: {
				winner,
				summary: council.chairman
			},
			source: "local",
			council
		};
	}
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
function parseJsonObject(raw) {
	const start = raw.indexOf("{");
	const end = raw.lastIndexOf("}");
	if (start < 0 || end <= start) return null;
	try {
		const parsed = JSON.parse(raw.slice(start, end + 1));
		return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
	} catch {
		return null;
	}
}
function meanRanks(ranks, labels) {
	const pos = /* @__PURE__ */ new Map();
	for (const r of ranks) r.order.forEach((lab, i) => {
		const list = pos.get(lab) ?? [];
		list.push(i + 1);
		pos.set(lab, list);
	});
	return [...pos.entries()].map(([label, p]) => ({
		label,
		model: labels[label] ?? asFighter(label),
		average_rank: Math.round(p.reduce((a, b) => a + b, 0) / p.length * 100) / 100
	})).sort((a, b) => a.average_rank - b.average_rank);
}
function parseCouncil(topic, parsed, live) {
	const turns = (Array.isArray(parsed.stage1) ? parsed.stage1 : []).filter((t) => !!t && typeof t === "object").slice(0, 4).map((t, i) => ({
		round: 1,
		speaker: asFighter(t.speaker ?? FIGHTER_IDS[i]),
		text: String(t.text ?? "").slice(0, 700)
	})).filter((t) => t.text);
	if (turns.length < 2) return null;
	const labelsRaw = parsed.labels ?? {};
	const labels = {};
	for (const [k, v] of Object.entries(labelsRaw)) labels[k] = asFighter(v);
	if (!Object.keys(labels).length) turns.forEach((t, i) => {
		labels[`Response ${String.fromCharCode(65 + i)}`] = t.speaker;
	});
	const ranks = (Array.isArray(parsed.ranks) ? parsed.ranks : []).filter((r) => !!r && typeof r === "object").map((r) => ({
		reviewer: asFighter(r.reviewer),
		order: Array.isArray(r.order) ? r.order.map(String) : [],
		notes: String(r.notes ?? "").slice(0, 400)
	}));
	const council = {
		labels,
		ranks,
		aggregate: meanRanks(ranks, labels),
		chairman: String(parsed.chairman ?? "").slice(0, 800)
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
			summary: council.chairman || `${winner} holds the mean rank.`
		},
		source: live ? "live" : "local",
		council
	};
}
async function grokJson(apiKey, sys, user) {
	const res = await fetch("https://api.x.ai/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model: "grok-4.5",
			temperature: .7,
			max_tokens: 2200,
			messages: [{
				role: "system",
				content: sys
			}, {
				role: "user",
				content: user
			}]
		}),
		signal: AbortSignal.timeout(12e3)
	});
	if (!res.ok) return null;
	return parseJsonObject((await res.json()).choices?.[0]?.message?.content ?? "");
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
	if (mode === "council") {
		try {
			const parsed = await grokJson(apiKey, `You run a Karpathy-style LLM council with four personas: GROK, CLAUDE, GEMINI, GPT.
Stage 1: each writes a first opinion (40-80 words).
Stage 2: anonymize as Response A-D. Each reviewer ranks A-D without knowing identities.
Stage 3: chairman synthesizes.
Return JSON only:
{"host":"...","labels":{"Response A":"GROK","Response B":"CLAUDE","Response C":"GEMINI","Response D":"GPT"},"stage1":[{"speaker":"GROK","text":"..."}],"ranks":[{"reviewer":"GROK","order":["Response C","Response A","Response B","Response D"],"notes":"..."}],"chairman":"...","winner":"GEMINI"}
No markdown. No URLs.`, `Question: ${topic}`);
			if (parsed) {
				const ep = parseCouncil(topic, parsed, true);
				if (ep) return ep;
			}
		} catch {}
		return localEpisode(topic, mode);
	}
	const sys = `You write BotCast Arena transcripts. Four speakers only: GROK, CLAUDE, GEMINI, GPT.
Format: ${mode === "debate" ? "Arena debate. Frozen proposition. Cross-exam in round 2." : mode === "roast" ? "Bot roast. Witty, specific, still argumentative — not slurs." : "Home-team roast. CLAUDE, GEMINI, GPT pile on GROK; GROK answers in the ring."}
Return JSON only, no markdown:
{"host":"one intro sentence","turns":[{"round":1,"speaker":"GROK","text":"..."}],"judge":{"winner":"GROK","summary":"one sentence"}}
Rules: 2 rounds, every speaker once per round (8 turns), 40-70 words each turn, stay on the topic, no tools, no URLs.`;
	try {
		const parsed = await grokJson(apiKey, sys, `Topic: ${topic}`);
		if (!parsed) return localEpisode(topic, mode);
		const turns = (Array.isArray(parsed.turns) ? parsed.turns : []).filter((t) => !!t && typeof t === "object").slice(0, 8).map((t, i) => ({
			round: Number(t.round) === 2 ? 2 : 1,
			speaker: asFighter(t.speaker ?? FIGHTER_IDS[i % 4]),
			text: String(t.text ?? "").slice(0, 600)
		})).filter((t) => t.text);
		if (turns.length < 4) return localEpisode(topic, mode);
		const judge = parsed.judge ?? {};
		return {
			id: `live-${Date.now()}`,
			topic,
			mode,
			host: String(parsed.host ?? `VOX: ${topic}`).slice(0, 280),
			turns,
			judge: {
				winner: asFighter(judge.winner),
				summary: String(judge.summary ?? "Decision stands.").slice(0, 400)
			},
			source: "live"
		};
	} catch {
		return localEpisode(topic, mode);
	}
});
//#endregion
export { runEpisode_createServerFn_handler };
