import { createFileRoute } from "@tanstack/react-router";
import { Mic, Play, Square } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { RingCanvas } from "@/components/ring-canvas";
import { cn } from "@/lib/cn";
import { FIGHTERS, MODE_COPY } from "@/lib/botcast/fighters";
import { runEpisode } from "@/lib/botcast/run-episode";
import { FIGHTER_IDS, MODES, type Episode, type FighterId, type Mode } from "@/lib/botcast/types";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [topic, setTopic] = useState("Whether the house should shut up and listen");
  const [mode, setMode] = useState<Mode>("debate");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [episode, setEpisode] = useState<Episode | null>(null);
  const [cursor, setCursor] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const active: FighterId | null = useMemo(() => {
    if (!episode) return null;
    if (cursor >= episode.turns.length) return episode.judge.winner;
    return episode.turns[cursor]?.speaker ?? null;
  }, [episode, cursor]);

  useEffect(() => {
    if (!playing || !episode) return;
    const turn = episode.turns[cursor];
    const text = turn
      ? `${turn.speaker}. ${turn.text}`
      : `Judge. Winner ${episode.judge.winner}. ${episode.judge.summary}`;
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

  async function ring() {
    setBusy(true);
    setError(null);
    setPlaying(false);
    window.speechSynthesis?.cancel();
    try {
      const ep = await runEpisode({ data: { topic, mode } });
      setEpisode(ep);
      setCursor(0);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ring failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 pb-16 pt-8 md:px-8">
      <header className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-sm tracking-[0.28em] text-muted uppercase">
            Arena radio
          </p>
          <h1 className="font-display text-5xl leading-none tracking-tight md:text-7xl">
            BOTCAST
          </h1>
          <p className="mt-2 max-w-md text-sm text-muted">
            Four personas. Two rounds. One frozen charge. Live Grok when the
            booth is open — local booth otherwise.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-subtle">
          <Mic className="size-4" aria-hidden />
          <span>Receipts, not vibes</span>
        </div>
      </header>

      <section className="rounded-xl border border-border bg-surface p-4 md:p-6">
        <RingCanvas active={active} reduced={reduced} />
        <ul className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-4">
          {FIGHTER_IDS.map((id) => (
            <li
              key={id}
              className={cn(
                "rounded-md border border-border bg-raised px-3 py-2",
                active === id && "border-accent",
              )}
            >
              <p className="font-display text-lg tracking-wide">{id}</p>
              <p className="text-xs text-muted">{FIGHTERS[id].role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-[1fr_220px]">
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-subtle">
            Frozen topic
          </span>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-border bg-raised px-3 py-3 text-sm text-fg outline-none focus:border-accent"
          />
        </label>
        <fieldset>
          <legend className="mb-2 text-xs font-medium uppercase tracking-wider text-subtle">
            Format
          </legend>
          <div className="flex flex-col gap-2">
            {MODES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={cn(
                  "rounded-md border px-3 py-2 text-left text-sm",
                  mode === m
                    ? "border-accent bg-accent text-accent-fg"
                    : "border-border bg-raised text-fg",
                )}
              >
                <span className="block font-medium">{MODE_COPY[m].label}</span>
                <span className="block text-xs opacity-80">{MODE_COPY[m].blurb}</span>
              </button>
            ))}
          </div>
        </fieldset>
      </section>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={ring}
          disabled={busy}
          className="min-h-11 rounded-lg bg-accent px-5 text-sm font-medium text-accent-fg disabled:opacity-50"
        >
          {busy ? "In the booth…" : "Ring the bell"}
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
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-raised px-4 text-sm"
          >
            {playing ? <Square className="size-4" /> : <Play className="size-4" />}
            {playing ? "Stop read" : "Read aloud"}
          </button>
        ) : null}
      </div>
      {error ? <p className="mt-3 text-sm text-muted">{error}</p> : null}

      {episode ? (
        <section className="mt-10 space-y-4">
          <p className="text-sm text-muted">{episode.host}</p>
          <p className="text-xs uppercase tracking-wider text-subtle">
            {episode.source === "live" ? "Live booth" : "Local booth"} · Round tape
          </p>
          <ol className="space-y-3">
            {episode.turns.map((turn, i) => (
              <li
                key={`${turn.round}-${turn.speaker}-${i}`}
                className={cn(
                  "rounded-lg border border-border bg-surface p-4",
                  i === cursor && "border-accent",
                )}
              >
                <p className="font-display text-sm tracking-wider text-muted">
                  R{turn.round} · {turn.speaker}
                </p>
                <p className="mt-1 text-sm leading-relaxed">{turn.text}</p>
              </li>
            ))}
          </ol>
          <div className="rounded-xl border border-border bg-raised p-5">
            <p className="font-display text-xs tracking-[0.2em] text-subtle uppercase">
              Judge
            </p>
            <p className="mt-1 font-display text-3xl tracking-tight">
              {episode.judge.winner}
            </p>
            <p className="mt-2 text-sm text-muted">{episode.judge.summary}</p>
          </div>
        </section>
      ) : null}
    </main>
  );
}
