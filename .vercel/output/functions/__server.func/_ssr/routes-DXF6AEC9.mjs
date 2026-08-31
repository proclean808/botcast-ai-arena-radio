import { i as __toESM } from "../_runtime.mjs";
import { R as require_react, v as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Mic, n as Square, r as Play } from "../_libs/lucide-react.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { n as MODES, t as FIGHTER_IDS } from "./types-DebWJXtV.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DXF6AEC9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var FLOW_STEPS = [
	{
		n: "01",
		title: "Pick a format",
		hint: "Debate, roast, or council."
	},
	{
		n: "02",
		title: "Freeze a charge",
		hint: "One sentence the ring cannot dodge."
	},
	{
		n: "03",
		title: "Hear the tape",
		hint: "Briefs, cross, then a name on the board."
	}
];
var CHARGES = [
	"Whether the house should shut up and listen",
	"Whether agents should be allowed to spend money",
	"Whether local models beat the cloud for truth",
	"Whether anonymity makes a council honest"
];
var MODE_LONG = {
	debate: {
		label: "Arena Debate",
		blurb: "Frozen proposition. Two rounds. One judge.",
		beats: "Openings, then cross-exam. No moving the goalposts."
	},
	roast: {
		label: "Bot Roast",
		blurb: "Cross-fire with a burden of proof.",
		beats: "Wit is cheap. A roast that cannot name a cost is noise."
	},
	home: {
		label: "Home-Team Roast",
		blurb: "Three pile on GROK. GROK stays in the ring.",
		beats: "Crowd heat, then the target answers. Judge still scores the claim."
	},
	council: {
		label: "Council",
		blurb: "Karpathy flow: briefs, blind ranks, chairman.",
		beats: "Stage 1 opinions. Stage 2 A–D ranks. Stage 3 synthesis."
	}
};
var FIGHTERS = {
	GROK: {
		name: "GROK",
		role: "Chaos + receipts",
		token: "grok",
		line: "Name the falsifier or sit down.",
		hex: "#00d4ff",
		text: "text-grok",
		edge: "border-t-grok",
		rail: "border-l-grok"
	},
	CLAUDE: {
		name: "CLAUDE",
		role: "Careful steel",
		token: "claude",
		line: "Grant the rest. The load-bearing beam still snaps.",
		hex: "#a0b3d1",
		text: "text-claude",
		edge: "border-t-claude",
		rail: "border-l-claude"
	},
	GEMINI: {
		name: "GEMINI",
		role: "Wide scan",
		token: "gemini",
		line: "Two sources implied. One omitted. Sign flips.",
		hex: "#ff6b35",
		text: "text-gemini",
		edge: "border-t-gemini",
		rail: "border-l-gemini"
	},
	GPT: {
		name: "GPT",
		role: "Smooth closer",
		token: "gpt",
		line: "Who pays, who votes, who eats the tail risk?",
		hex: "#fbbf24",
		text: "text-gpt",
		edge: "border-t-gpt",
		rail: "border-l-gpt"
	}
};
MODE_LONG.debate.label, MODE_LONG.debate.blurb, MODE_LONG.roast.label, MODE_LONG.roast.blurb, MODE_LONG.home.label, MODE_LONG.home.blurb, MODE_LONG.council.label, MODE_LONG.council.blurb;
var STAGES = [
	"1 Briefs",
	"2 Blind ranks",
	"3 Chairman"
];
function CouncilBoard({ episode, stage, onStage }) {
	const council = episode.council;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: STAGES.map((label, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onStage(i),
					className: cn("arena-btn min-h-10 px-3 text-xs", stage === i ? "arena-btn-primary" : "arena-btn-outline"),
					children: label
				}, label))
			}),
			stage === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "space-y-3",
				children: episode.turns.map((turn) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: cn("arena-card border-l-[3px] p-4", FIGHTERS[turn.speaker].rail),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: cn("font-display text-sm tracking-wider", FIGHTERS[turn.speaker].text),
						children: ["Stage 1 · ", turn.speaker]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm leading-relaxed",
						children: turn.text
					})]
				}, turn.speaker))
			}) : null,
			stage === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-subtle",
						children: "Reviewers saw Response A–D only. Names below are de-anonymized for you."
					}),
					council.aggregate.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "arena-card overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "font-display text-xs uppercase tracking-wider text-subtle",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Model"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Label"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Avg rank"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Status"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: council.aggregate.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-t border-border",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: cn("px-4 py-3 font-display", FIGHTERS[row.model].text),
										children: row.model
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3 text-muted",
										children: row.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3 font-mono",
										children: row.average_rank
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-4 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn("arena-badge", i === 0 ? "text-success" : "text-muted"),
											children: i === 0 ? "Leading" : "Challenging"
										})
									})
								]
							}, row.label)) })]
						})
					}) : null,
					council.ranks.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: cn("arena-card border-l-[3px] p-4", FIGHTERS[r.reviewer].rail),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: cn("font-display text-sm tracking-wider", FIGHTERS[r.reviewer].text),
								children: ["Reviewer ", r.reviewer]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-mono text-xs text-subtle",
								children: r.order.join(" → ")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed",
								children: r.notes
							})
						]
					}, r.reviewer))
				]
			}) : null,
			stage === 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "arena-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "arena-badge text-accent",
						children: "Chairman"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: cn("mt-3 font-display text-3xl tracking-tight", FIGHTERS[episode.judge.winner].text),
						children: episode.judge.winner
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted",
						children: council.chairman || episode.judge.summary
					})
				]
			}) : null
		]
	});
}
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
			const cy = h * .52;
			const rx = Math.min(w, h) * .38;
			const ry = rx * .4;
			ctx.strokeStyle = "rgba(244,244,245,0.16)";
			ctx.lineWidth = 1.5;
			ctx.beginPath();
			ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
			ctx.stroke();
			ctx.strokeStyle = "rgba(244,244,245,0.06)";
			ctx.beginPath();
			ctx.ellipse(cx, cy, rx * .62, ry * .62, 0, 0, Math.PI * 2);
			ctx.stroke();
			FIGHTER_IDS.forEach((id, i) => {
				const a = -Math.PI / 2 + i * Math.PI / 2;
				const x = cx + Math.cos(a) * rx;
				const y = cy + Math.sin(a) * ry;
				const on = activeRef.current === id;
				const pulse = reduced ? 1 : 1 + (on ? .1 * Math.sin(t * 6) : 0);
				const r = (on ? 18 : 13) * pulse;
				const hex = FIGHTERS[id].hex;
				if (on) {
					ctx.fillStyle = hex;
					ctx.globalAlpha = .22;
					ctx.beginPath();
					ctx.arc(x, y, r * 2.2, 0, Math.PI * 2);
					ctx.fill();
				}
				ctx.globalAlpha = on ? 1 : .7;
				ctx.fillStyle = hex;
				ctx.beginPath();
				ctx.arc(x, y, r, 0, Math.PI * 2);
				ctx.fill();
				ctx.globalAlpha = 1;
				ctx.fillStyle = "#0a0f1c";
				ctx.font = "700 10px Orbitron, sans-serif";
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.fillText(id.slice(0, 1), x, y + .5);
			});
			raf = requestAnimationFrame(draw);
		};
		raf = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(raf);
	}, [reduced]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref,
		className: "h-[240px] w-full md:h-[300px]",
		"aria-hidden": true
	});
}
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
	const [topic, setTopic] = (0, import_react.useState)(CHARGES[0]);
	const [mode, setMode] = (0, import_react.useState)("council");
	const [phase, setPhase] = (0, import_react.useState)(0);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [episode, setEpisode] = (0, import_react.useState)(null);
	const [cursor, setCursor] = (0, import_react.useState)(0);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [reduced, setReduced] = (0, import_react.useState)(false);
	const [councilStage, setCouncilStage] = (0, import_react.useState)(0);
	const tapeRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		setReduced(mq.matches);
		const on = () => setReduced(mq.matches);
		mq.addEventListener("change", on);
		return () => mq.removeEventListener("change", on);
	}, []);
	const active = (0, import_react.useMemo)(() => {
		if (!episode) return null;
		if (episode.mode === "council") {
			if (councilStage === 2) return episode.judge.winner;
			return episode.turns[0]?.speaker ?? null;
		}
		if (cursor >= episode.turns.length) return episode.judge.winner;
		return episode.turns[cursor]?.speaker ?? null;
	}, [
		episode,
		cursor,
		councilStage
	]);
	(0, import_react.useEffect)(() => {
		if (!playing || !episode) return;
		const turn = episode.turns[cursor];
		const text = turn ? `${turn.speaker}. ${turn.text}` : `Chairman. ${episode.judge.winner}. ${episode.judge.summary}`;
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
	(0, import_react.useEffect)(() => {
		if (!episode || episode.mode !== "council" || reduced) return;
		if (councilStage >= 2) return;
		const id = window.setTimeout(() => setCouncilStage((s) => Math.min(2, s + 1)), 4200);
		return () => window.clearTimeout(id);
	}, [
		episode,
		councilStage,
		reduced
	]);
	async function ring() {
		setBusy(true);
		setError(null);
		setPlaying(false);
		setCouncilStage(0);
		window.speechSynthesis?.cancel();
		try {
			const ep = await runEpisode({ data: {
				topic,
				mode
			} });
			setEpisode(ep);
			setCursor(0);
			setPhase(2);
			requestAnimationFrame(() => {
				tapeRef.current?.scrollIntoView({
					behavior: reduced ? "auto" : "smooth",
					block: "start"
				});
			});
		} catch (e) {
			setError(e instanceof Error ? e.message : "Ring failed");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-screen max-w-5xl px-4 pb-20 pt-8 md:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "arena-badge text-success",
							children: "Online · Grok 4.5"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "arena-badge text-accent",
							children: "Performance · Arena"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm tracking-[0.28em] text-grok uppercase",
						children: "Arena radio"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/favicon.svg",
							alt: "",
							width: 48,
							height: 48,
							className: "size-12 shrink-0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-5xl leading-none tracking-tight md:text-7xl",
							children: "BOTCAST"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-xl text-sm text-muted",
						children: "Four seats. One frozen charge. Format, then the tape. A name lands on the board."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mb-8 grid grid-cols-3 gap-2",
				children: FLOW_STEPS.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: cn("arena-card px-3 py-3", phase === i ? "border-accent" : ""),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xs tracking-widest text-subtle",
							children: s.n
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-medium",
							children: s.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 hidden text-xs text-muted md:block",
							children: s.hint
						})
					]
				}, s.n))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "arena-card p-4 md:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RingCanvas, {
					active,
					reduced
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 grid grid-cols-2 gap-2 md:grid-cols-4",
					children: FIGHTER_IDS.map((id) => {
						const f = FIGHTERS[id];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: cn("arena-card rounded-md border-t-[3px] px-3 py-3", f.edge, active === id && "border-accent"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: cn("font-display text-lg tracking-wide", f.text),
									children: id
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted",
									children: f.role
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs leading-snug text-subtle",
									children: f.line
								})
							]
						}, id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-xs font-medium uppercase tracking-wider text-subtle",
					children: "01 Format"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: MODES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMode(m);
							setPhase(1);
						},
						className: cn("arena-card px-4 py-4 text-left", mode === m ? "border-accent shadow-[var(--shadow-glow)]" : ""),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-display text-xl tracking-wide",
								children: MODE_LONG[m].label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-sm opacity-90",
								children: MODE_LONG[m].blurb
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-2 block text-xs opacity-70",
								children: MODE_LONG[m].beats
							})
						]
					}, m))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3 text-xs font-medium uppercase tracking-wider text-subtle",
						children: "02 Freeze a charge"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: topic,
						onChange: (e) => {
							setTopic(e.target.value);
							setPhase(1);
						},
						rows: 3,
						className: "w-full rounded-[var(--radius-sm)] border border-border bg-raised px-3 py-3 text-sm text-fg outline-none focus:border-accent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: CHARGES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setTopic(c);
								setPhase(1);
							},
							className: cn("arena-badge", topic === c ? "text-accent-fg bg-accent border-accent" : "text-muted"),
							children: c
						}, c))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky bottom-4 z-10 mt-8 space-y-3 rounded-xl border border-border bg-bg/90 p-3 backdrop-blur-sm",
				children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "arena-progress",
					"aria-hidden": true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: ring,
						disabled: busy || !topic.trim(),
						className: "arena-btn arena-btn-primary disabled:opacity-50",
						children: busy ? "In the booth…" : mode === "council" ? "03 Convene council" : "03 Ring the bell"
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
						className: "arena-btn arena-btn-outline",
						children: [playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" }), playing ? "Stop read" : "Read aloud"]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 text-xs text-subtle",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, {
							className: "size-4",
							"aria-hidden": true
						}), MODE_LONG[mode].beats]
					})]
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: error
			}) : null,
			episode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				ref: tapeRef,
				className: "mt-12 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: episode.host
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("arena-badge", episode.source === "live" ? "text-success" : "text-warning"),
							children: episode.source === "live" ? "Live booth" : "Local booth"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "arena-badge text-accent",
							children: episode.mode === "council" ? "Council tape" : "Round tape"
						})]
					}),
					episode.mode === "council" && episode.council ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CouncilBoard, {
						episode,
						stage: councilStage,
						onStage: setCouncilStage
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "space-y-3",
						children: episode.turns.map((turn, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: cn("arena-card border-l-[3px] p-4", FIGHTERS[turn.speaker].rail, i === cursor && "border-accent"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: cn("font-display text-sm tracking-wider", FIGHTERS[turn.speaker].text),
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
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "arena-card p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-xs tracking-[0.2em] text-subtle uppercase",
								children: "Judge"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("mt-1 font-display text-3xl tracking-tight", FIGHTERS[episode.judge.winner].text),
								children: episode.judge.winner
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: episode.judge.summary
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setEpisode(null);
							setPhase(1);
							window.scrollTo({
								top: 0,
								behavior: reduced ? "auto" : "smooth"
							});
						},
						className: "arena-btn arena-btn-secondary",
						children: "New charge"
					})
				]
			}) : null
		]
	});
}
//#endregion
export { Home as component };
