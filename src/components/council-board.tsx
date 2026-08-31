import { cn } from "@/lib/cn";
import type { Council, Episode } from "@/lib/botcast/types";

const STAGES = ["1 Briefs", "2 Blind ranks", "3 Chairman"] as const;

export function CouncilBoard({
  episode,
  stage,
  onStage,
}: {
  episode: Episode;
  stage: number;
  onStage: (n: number) => void;
}) {
  const council = episode.council as Council;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {STAGES.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => onStage(i)}
            className={cn(
              "min-h-10 rounded-md border px-3 text-sm",
              stage === i
                ? "border-accent bg-accent text-accent-fg"
                : "border-border bg-raised text-fg",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {stage === 0 ? (
        <ol className="space-y-3">
          {episode.turns.map((turn) => (
            <li
              key={turn.speaker}
              className="rounded-lg border border-border bg-surface p-4"
              style={{ borderLeftWidth: 3, borderLeftColor: `var(--color-${turn.speaker.toLowerCase()})` }}
            >
              <p className="font-display text-sm tracking-wider text-muted">
                Stage 1 · {turn.speaker}
              </p>
              <p className="mt-1 text-sm leading-relaxed">{turn.text}</p>
            </li>
          ))}
        </ol>
      ) : null}

      {stage === 1 ? (
        <div className="space-y-4">
          <p className="text-xs text-subtle">
            Reviewers saw Response A–D only. Names below are de-anonymized for you.
          </p>
          {council.aggregate.length ? (
            <ol className="rounded-lg border border-border bg-raised p-4 text-sm">
              {council.aggregate.map((row) => (
                <li key={row.label} className="flex justify-between gap-3 py-1">
                  <span>
                    {row.label} · {row.model}
                  </span>
                  <span className="font-mono text-muted">avg {row.average_rank}</span>
                </li>
              ))}
            </ol>
          ) : null}
          {council.ranks.map((r) => (
            <article
              key={r.reviewer}
              className="rounded-lg border border-border bg-surface p-4"
              style={{ borderLeftWidth: 3, borderLeftColor: `var(--color-${r.reviewer.toLowerCase()})` }}
            >
              <p className="font-display text-sm tracking-wider text-muted">
                Reviewer {r.reviewer}
              </p>
              <p className="mt-1 font-mono text-xs text-subtle">{r.order.join(" → ")}</p>
              <p className="mt-2 text-sm leading-relaxed">{r.notes}</p>
            </article>
          ))}
        </div>
      ) : null}

      {stage === 2 ? (
        <div className="rounded-xl border border-border bg-raised p-5">
          <p className="font-display text-xs tracking-[0.2em] text-subtle uppercase">
            Chairman
          </p>
          <p className="mt-1 font-display text-3xl tracking-tight">{episode.judge.winner}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {council.chairman || episode.judge.summary}
          </p>
        </div>
      ) : null}
    </div>
  );
}
