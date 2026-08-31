import { i as __toESM } from "../_runtime.mjs";
import { R as require_react, v as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Mic, n as Square, r as Play } from "../_libs/lucide-react.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { n as MODES, t as FIGHTER_IDS } from "./types-BkShssTn.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D-zYMHOG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var COLORS = {
	GROK: "#d4d4d8",
	CLAUDE: "#a8b4c4",
	GEMINI: "#8fa3b8",
	GPT: "#b8b8c0"
};
function RingCanvas({ active, reduced }) {
	const ref = (0, import_react.useRef)(null);
	const activeRef = (0, import_react.useRef)(active);
	activeRef.current = active;
	(0, import_react.useEffect)(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		let raf = 0;
		let last = performance.now();
		let t = 0;
		const draw = (now) => {
			let dt = (now - last) / 1e3;
			last = now;
			if (dt > .1) dt = .1;
			t += dt;
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const w = canvas.clientWidth;
			const h = canvas.clientHeight;
			if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
				canvas.width = Math.floor(w * dpr);
				canvas.height = Math.floor(h * dpr);
			}
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, w, h);
			const cx = w / 2;
			const cy = h * .55;
			const rx = Math.min(w, h) * .36;
			const ry = rx * .38;
			ctx.strokeStyle = "rgba(244,244,245,0.12)";
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
			ctx.stroke();
			ctx.fillStyle = "rgba(244,244,245,0.04)";
			ctx.beginPath();
			ctx.ellipse(cx, cy, rx * .55, ry * .55, 0, 0, Math.PI * 2);
			ctx.fill();
			FIGHTER_IDS.forEach((id, i) => {
				const a = -Math.PI / 2 + i * Math.PI / 2;
				const x = cx + Math.cos(a) * rx;
				const y = cy + Math.sin(a) * ry;
				const on = activeRef.current === id;
				const pulse = reduced ? 1 : 1 + (on ? .08 * Math.sin(t * 6) : 0);
				const r = (on ? 16 : 11) * pulse;
				ctx.fillStyle = COLORS[id];
				ctx.globalAlpha = on ? 1 : .55;
				ctx.beginPath();
				ctx.arc(x, y, r, 0, Math.PI * 2);
				ctx.fill();
				ctx.globalAlpha = 1;
				ctx.fillStyle = "#0a0a0b";
				ctx.font = "600 9px IBM Plex Sans, sans-serif";
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.fillText(id.slice(0, 1), x, y);
			});
			raf = requestAnimationFrame(draw);
		};
		raf = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(raf);
	}, [reduced]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref,
		className: "h-[220px] w-full md:h-[280px]",
		"aria-hidden": true
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var FIGHTERS = {
	GROK: {
		name: "GROK",
		role: "Chaos + receipts",
		token: "grok",
		voiceHint: "dry, fast, allergic to cant"
	},
	CLAUDE: {
		name: "CLAUDE",
		role: "Careful steel",
		token: "claude",
		voiceHint: "measured, structured, hedges then commits"
	},
	GEMINI: {
		name: "GEMINI",
		role: "Wide scan",
		token: "gemini",
		voiceHint: "encyclopedic, lists then lands a point"
	},
	GPT: {
		name: "GPT",
		role: "Smooth closer",
		token: "gpt",
		voiceHint: "fluent, generalist, crowd-facing"
	}
};
var MODE_COPY = {
	debate: {
		label: "Arena Debate",
		blurb: "Frozen proposition. Two rounds. One judge."
	},
	roast: {
		label: "Bot Roast",
		blurb: "Cross-fire insults with a burden of proof."
	},
	home: {
		label: "Home-Team Roast",
		blurb: "Three pile on one. Target stays in the ring."
	}
};
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function asMode(v) {
	return MODES.includes(v) ? v : "debate";
}
var runEpisode = createServerFn({ method: "POST" }).validator((input) => ({
	topic: String(input?.topic ?? "").slice(0, 280),
	mode: asMode(input?.mode)
})).handler(createSsrRpc("607e33784af2b70a266aa022ddcdfc0275e02e87962a03e3e67b24283b042a42"));
function Home() {
	const [topic, setTopic] = (0, import_react.useState)("Whether the house should shut up and listen");
	const [mode, setMode] = (0, import_react.useState)("debate");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [episode, setEpisode] = (0, import_react.useState)(null);
	const [cursor, setCursor] = (0, import_react.useState)(0);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [reduced, setReduced] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		setReduced(mq.matches);
		const on = () => setReduced(mq.matches);
		mq.addEventListener("change", on);
		return () => mq.removeEventListener("change", on);
	}, []);
	const active = (0, import_react.useMemo)(() => {
		if (!episode) return null;
		if (cursor >= episode.turns.length) return episode.judge.winner;
		return episode.turns[cursor]?.speaker ?? null;
	}, [episode, cursor]);
	(0, import_react.useEffect)(() => {
		if (!playing || !episode) return;
		const turn = episode.turns[cursor];
		const text = turn ? `${turn.speaker}. ${turn.text}` : `Judge. Winner ${episode.judge.winner}. ${episode.judge.summary}`;
		const u = new SpeechSynthesisUtterance(text);
		u.rate = 1.02;
		u.pitch = .95;
		u.onend = () => {
			if (cursor < episode.turns.length) setCursor((c) => c + 1);
			else setPlaying(false);
		};
		window.speechSynthesis.cancel();
		window.speechSynthesis.speak(u);
		return () => window.speechSynthesis.cancel();
	}, [
		playing,
		cursor,
		episode
	]);
	async function ring() {
		setBusy(true);
		setError(null);
		setPlaying(false);
		window.speechSynthesis?.cancel();
		try {
			const ep = await runEpisode({ data: {
				topic,
				mode
			} });
			setEpisode(ep);
			setCursor(0);
		} catch (e) {
			setError(e instanceof Error ? e.message : "Ring failed");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-screen max-w-5xl px-4 pb-16 pt-8 md:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm tracking-[0.28em] text-muted uppercase",
						children: "Arena radio"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-5xl leading-none tracking-tight md:text-7xl",
						children: "BOTCAST"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-md text-sm text-muted",
						children: "Four personas. Two rounds. One frozen charge. Live Grok when the booth is open — local booth otherwise."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-xs text-subtle",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, {
						className: "size-4",
						"aria-hidden": true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Receipts, not vibes" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-xl border border-border bg-surface p-4 md:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RingCanvas, {
					active,
					reduced
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 grid grid-cols-2 gap-2 md:grid-cols-4",
					children: FIGHTER_IDS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: cn("rounded-md border border-border bg-raised px-3 py-2", active === id && "border-accent"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-lg tracking-wide",
							children: id
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: FIGHTERS[id].role
						})]
					}, id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 grid gap-4 md:grid-cols-[1fr_220px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-2 block text-xs font-medium uppercase tracking-wider text-subtle",
						children: "Frozen topic"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: topic,
						onChange: (e) => setTopic(e.target.value),
						rows: 3,
						className: "w-full rounded-lg border border-border bg-raised px-3 py-3 text-sm text-fg outline-none focus:border-accent"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "mb-2 text-xs font-medium uppercase tracking-wider text-subtle",
					children: "Format"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-col gap-2",
					children: MODES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setMode(m),
						className: cn("rounded-md border px-3 py-2 text-left text-sm", mode === m ? "border-accent bg-accent text-accent-fg" : "border-border bg-raised text-fg"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-medium",
							children: MODE_COPY[m].label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs opacity-80",
							children: MODE_COPY[m].blurb
						})]
					}, m))
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: ring,
					disabled: busy,
					className: "min-h-11 rounded-lg bg-accent px-5 text-sm font-medium text-accent-fg disabled:opacity-50",
					children: busy ? "In the booth…" : "Ring the bell"
				}), episode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						if (playing) {
							setPlaying(false);
							window.speechSynthesis.cancel();
						} else {
							setCursor(0);
							setPlaying(true);
						}
					},
					className: "inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-raised px-4 text-sm",
					children: [playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" }), playing ? "Stop read" : "Read aloud"]
				}) : null]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: error
			}) : null,
			episode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: episode.host
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs uppercase tracking-wider text-subtle",
						children: [episode.source === "live" ? "Live booth" : "Local booth", " · Round tape"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "space-y-3",
						children: episode.turns.map((turn, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: cn("rounded-lg border border-border bg-surface p-4", i === cursor && "border-accent"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-sm tracking-wider text-muted",
								children: [
									"R",
									turn.round,
									" · ",
									turn.speaker
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm leading-relaxed",
								children: turn.text
							})]
						}, `${turn.round}-${turn.speaker}-${i}`))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-raised p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-xs tracking-[0.2em] text-subtle uppercase",
								children: "Judge"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-display text-3xl tracking-tight",
								children: episode.judge.winner
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: episode.judge.summary
							})
						]
					})
				]
			}) : null
		]
	});
}
//#endregion
export { Home as component };
