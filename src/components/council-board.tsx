import { cn } from "@/lib/cn";
import { FIGHTERS } from "@/lib/botcast/fighters";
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
              "arena-btn min-h-10 px-3 text-xs",
              stage === i ? "arena-btn-primary" : "arena-btn-outline",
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
              className={cn("arena-card border-l-[3px] p-4", FIGHTERS[turn.speaker].rail)}
            >
              <p className={cn("font-display text-sm tracking-wider", FIGHTERS[turn.speaker].text)}>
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
            These ranks are simulated within this episode. The named models did not independently review the responses.
          </p>
          {council.aggregate.length ? (
            <div className="arena-card overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="font-display text-xs uppercase tracking-wider text-subtle">
                  <tr>
                    <th className="px-4 py-3">Persona</th>
                    <th className="px-4 py-3">Label</th>
                    <th className="px-4 py-3">Avg rank</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {council.aggregate.map((row, i) => (
                    <tr key={row.label} className="border-t border-border">
                      <td className={cn("px-4 py-3 font-display", FIGHTERS[row.model].text)}>
                        {row.model}
                      </td>
                      <td className="px-4 py-3 text-muted">{row.label}</td>
                      <td className="px-4 py-3 font-mono">{row.average_rank}</td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "arena-badge",
                            i === 0 ? "text-success" : "text-muted",
                          )}
                        >
                          {i === 0 ? "Leading" : "Challenging"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {council.ranks.map((r) => (
            <article
              key={r.reviewer}
              className={cn("arena-card border-l-[3px] p-4", FIGHTERS[r.reviewer].rail)}
            >
              <p className={cn("font-display text-sm tracking-wider", FIGHTERS[r.reviewer].text)}>
                Simulated reviewer {r.reviewer}
              </p>
              <p className="mt-1 font-mono text-xs text-subtle">{r.order.join(" → ")}</p>
              <p className="mt-2 text-sm leading-relaxed">{r.notes}</p>
            </article>
          ))}
        </div>
      ) : null}

      {stage === 2 ? (
        <div className="arena-card p-5">
          <span className="arena-badge text-accent">Chairman</span>
          <p
            className={cn(
              "mt-3 font-display text-3xl tracking-tight",
              FIGHTERS[episode.judge.winner].text,
            )}
          >
            {episode.judge.winner}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {council.chairman || episode.judge.summary}
          </p>
        </div>
      ) : null}
    </div>
  );
}
