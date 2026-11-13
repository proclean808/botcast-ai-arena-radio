import { createFileRoute } from "@tanstack/react-router";
import { Mic, Play, Square } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { CouncilBoard } from "@/components/council-board";
import { RingCanvas } from "@/components/ring-canvas";
import { cn } from "@/lib/cn";
import { CHARGES, FLOW_STEPS, MODE_LONG } from "@/lib/botcast/content";
import { FIGHTERS } from "@/lib/botcast/fighters";
import { runEpisode } from "@/lib/botcast/run-episode";
import { FIGHTER_IDS, MODES, type Episode, type FighterId, type Mode } from "@/lib/botcast/types";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [topic, setTopic] = useState<string>(CHARGES[0]);
  const [mode, setMode] = useState<Mode>("council");
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [episode, setEpisode] = useState<Episode | null>(null);
  const [cursor, setCursor] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [councilStage, setCouncilStage] = useState(0);
  const tapeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const active: FighterId | null = useMemo(() => {
    if (!episode) return null;
    if (episode.mode === "council") {
      if (councilStage === 2) return episode.judge.winner;
      return episode.turns[0]?.speaker ?? null;
    }
    if (cursor >= episode.turns.length) return episode.judge.winner;
    return episode.turns[cursor]?.speaker ?? null;
  }, [episode, cursor, councilStage]);

  useEffect(() => {
    if (!playing || !episode) return;
    const turn = episode.turns[cursor];
    const text = turn
      ? `${turn.speaker}. ${turn.text}`
      : `Chairman. ${episode.judge.winner}. ${episode.judge.summary}`;
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1.02;
    u.pitch = 0.95;
    u.onend = () => {
      if (cursor < episode.turns.length) setCursor((c) => c + 1);
      else setPlaying(false);
    };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    return () => window.speechSynthesis.cancel();
  }, [playing, cursor, episode]);

  useEffect(() => {
    if (!episode || episode.mode !== "council" || reduced) return;
    if (councilStage >= 2) return;
    const id = window.setTimeout(() => setCouncilStage((s) => Math.min(2, s + 1)), 4200);
    return () => window.clearTimeout(id);
  }, [episode, councilStage, reduced]);

  async function ring() {
    setBusy(true);
    setError(null);
    setPlaying(false);
    setCouncilStage(0);
    window.speechSynthesis?.cancel();
    try {
      const ep = await runEpisode({ data: { topic, mode } });
      setEpisode(ep);
      setCursor(0);
      setPhase(2);
      requestAnimationFrame(() => {
        tapeRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ring failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 pb-20 pt-8 md:px-8">
      <header className="mb-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <span className="arena-badge text-success">BotCast prototype</span>
          <span className="arena-badge text-accent">Performance · Arena</span>
        </div>
        <p className="font-display text-sm tracking-[0.28em] text-grok uppercase">
          Arena radio
        </p>
        <div className="mt-1 flex items-center gap-3">
          <img
            src="/favicon.svg"
            alt=""
            width={48}
            height={48}
            className="size-12 shrink-0"
          />
          <h1 className="font-display text-5xl leading-none tracking-tight md:text-7xl">
            BOTCAST
          </h1>
        </div>
        <p className="mt-3 max-w-xl text-sm text-muted">
          Four scripted personas, one topic. Generated episodes use one hosted Grok call; when unavailable, this app shows a scripted preview.
        </p>
      </header>

      <ol className="mb-8 grid grid-cols-3 gap-2">
        {FLOW_STEPS.map((s, i) => (
          <li
            key={s.n}
            className={cn(
              "arena-card px-3 py-3",
              phase === i ? "border-accent" : "",
            )}
          >
            <p className="font-display text-xs tracking-widest text-subtle">{s.n}</p>
            <p className="mt-1 text-sm font-medium">{s.title}</p>
            <p className="mt-1 hidden text-xs text-muted md:block">{s.hint}</p>
          </li>
        ))}
      </ol>

      <section className="arena-card p-4 md:p-6">
        <RingCanvas active={active} reduced={reduced} />
        <ul className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
          {FIGHTER_IDS.map((id) => {
            const f = FIGHTERS[id];
            return (
              <li
                key={id}
                className={cn(
                  "arena-card rounded-md border-t-[3px] px-3 py-3",
                  f.edge,
                  active === id && "border-accent",
                )}
              >
                <p className={cn("font-display text-lg tracking-wide", f.text)}>{id}</p>
                <p className="text-xs text-muted">{f.role}</p>
                <p className="mt-2 text-xs leading-snug text-subtle">{f.line}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-8">
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-subtle">01 Format</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setPhase(1);
              }}
              className={cn(
                "arena-card px-4 py-4 text-left",
                mode === m ? "border-accent shadow-[var(--shadow-glow)]" : "",
              )}
            >
              <span className="block font-display text-xl tracking-wide">{MODE_LONG[m].label}</span>
              <span className="mt-1 block text-sm opacity-90">{MODE_LONG[m].blurb}</span>
              <span className="mt-2 block text-xs opacity-70">{MODE_LONG[m].beats}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-subtle">
          02 Freeze a charge
        </p>
        <textarea
          value={topic}
          onChange={(e) => {
            setTopic(e.target.value);
            setPhase(1);
          }}
          rows={3}
          className="w-full rounded-[var(--radius-sm)] border border-border bg-raised px-3 py-3 text-sm text-fg outline-none focus:border-accent"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {CHARGES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setTopic(c);
                setPhase(1);
              }}
              className={cn(
                "arena-badge",
                topic === c ? "text-accent-fg bg-accent border-accent" : "text-muted",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <div className="sticky bottom-4 z-10 mt-8 space-y-3 rounded-xl border border-border bg-bg/90 p-3 backdrop-blur-sm">
        {busy ? (
          <div className="arena-progress" aria-hidden>
            <span />
          </div>
        ) : null}
        <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={ring}
          disabled={busy || !topic.trim()}
          className="arena-btn arena-btn-primary disabled:opacity-50"
        >
          {busy
            ? "In the booth…"
            : mode === "council"
              ? "03 Convene council"
              : "03 Ring the bell"}
        </button>
        {episode ? (
          <button
            type="button"
            onClick={() => {
              if (playing) {
                setPlaying(false);
                window.speechSynthesis.cancel();
              } else {
                setCursor(0);
                setPlaying(true);
              }
            }}
            className="arena-btn arena-btn-outline"
          >
            {playing ? <Square className="size-4" /> : <Play className="size-4" />}
            {playing ? "Stop read" : "Read aloud"}
          </button>
        ) : (
          <p className="flex items-center gap-2 text-xs text-subtle">
            <Mic className="size-4" aria-hidden />
            {MODE_LONG[mode].beats}
          </p>
        )}
        </div>
      </div>
      {error ? <p className="mt-3 text-sm text-muted">{error}</p> : null}

      {episode ? (
        <section ref={tapeRef} className="mt-12 space-y-4">
          <p className="text-sm text-muted">{episode.host}</p>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "arena-badge",
                episode.source === "live" ? "text-success" : "text-warning",
              )}
            >
              {episode.source === "live" ? "Hosted Grok generation" : "Scripted preview"}
            </span>
            <span className="arena-badge text-accent">
              {episode.mode === "council" ? "Council simulation" : "Round transcript"}
            </span>
          </div>
          {episode.mode === "council" && episode.council ? (
            <CouncilBoard
              episode={episode}
              stage={councilStage}
              onStage={setCouncilStage}
            />
          ) : (
            <>
              <ol className="space-y-3">
                {episode.turns.map((turn, i) => (
                  <li
                    key={`${turn.round}-${turn.speaker}-${i}`}
                    className={cn(
                      "arena-card border-l-[3px] p-4",
                      FIGHTERS[turn.speaker].rail,
                      i === cursor && "border-accent",
                    )}
                  >
                    <p
                      className={cn(
                        "font-display text-sm tracking-wider",
                        FIGHTERS[turn.speaker].text,
                      )}
                    >
                      R{turn.round} · {turn.speaker}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed">{turn.text}</p>
                  </li>
                ))}
              </ol>
              <div className="arena-card p-5">
                <p className="font-display text-xs tracking-[0.2em] text-subtle uppercase">
                  Judge
                </p>
                <p
                  className={cn(
                    "mt-1 font-display text-3xl tracking-tight",
                    FIGHTERS[episode.judge.winner].text,
                  )}
                >
                  {episode.judge.winner}
                </p>
                <p className="mt-2 text-sm text-muted">{episode.judge.summary}</p>
              </div>
            </>
          )}
          <button
            type="button"
            onClick={() => {
              setEpisode(null);
              setPhase(1);
              window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
            }}
            className="arena-btn arena-btn-secondary"
          >
            New charge
          </button>
        </section>
      ) : null}
    </main>
  );
}
