import { useMemo, useState } from "react";
import { approaches } from "./mockData";
import type { ApproachId } from "./types";
import { actionBadgeClass, formatCandidateAction, formatMinute } from "./ui";

export function AiUsageLogsView() {
  const [selectedId, setSelectedId] = useState<ApproachId>("implementation_driven");

  const selected = useMemo(() => {
    return approaches.find((a) => a.id === selectedId) ?? approaches[0];
  }, [selectedId]);

  return (
    <div className="space-y-16 md:space-y-24" aria-label="AI Usage Logs">
      {/* HERO */}
      <header className="relative overflow-hidden surface">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_14%_18%,hsl(var(--accent-blue)/0.12),transparent_54%),radial-gradient(circle_at_86%_26%,hsl(var(--accent-orange)/0.12),transparent_50%),linear-gradient(to_bottom,rgba(255,255,255,0.92),rgba(255,255,255,0.97))]" />

        <div className="p-7 md:p-12">
          <div className="grid gap-10 md:grid-cols-12 md:items-start">
            <div className="space-y-6 md:col-span-7">
              <div className="kicker">
                <span className="h-2 w-2 rounded-full bg-[hsl(var(--accent-orange))]" />
                CLEARCUT (DEMO) · AI Usage Logs
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight md:text-6xl md:leading-[1.02]">AI Usage Logs</h1>
                <p className="max-w-3xl text-neutral-900 md:text-[17.5px] text-balance">
                  How AI is used reveals more than the final solution.
                </p>
                <div className="signal-line opacity-85" />
              </div>

              <p className="max-w-2xl text-neutral-700 md:text-[15.5px] md:leading-7">
                Each example represents a different approach to working with AI while solving the same task, under the same constraints.
                These are patterns of interaction — not scores, rankings, or evaluations.
              </p>
            </div>

            <div className="md:col-span-5">
              <aside className="p-6 panel-soft md:p-7">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="label">What you’re looking at</div>
                    <p className="text-neutral-800 md:text-[15.5px]">
                      The signal is in intent and judgment — not in prompt cleverness or frequency.
                    </p>
                  </div>

                  <div className="hairline" />

                  <div className="space-y-1">
                    <div className="label">How to use it</div>
                    <p className="text-neutral-800 md:text-[15.5px]">
                      Pick an approach. Read the timeline. Notice what gets made explicit.
                    </p>
                  </div>
                </div>

                <div className="mt-6 quote">
                  <p className="text-neutral-900 font-semibold md:text-[15.5px] text-center">
                    Visibility — not judgment.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </header>

      {/* Approach selector */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">Approach selector</h2>
        </div>

        <div className="panel p-7 md:p-10">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="space-y-2 md:col-span-5">
              <p className="text-neutral-900 md:text-[17.5px] font-semibold">
                Each reflects a valid working style. The signals speak for themselves.
              </p>
              <div className="signal-line opacity-55" />
              <p className="text-neutral-700 md:text-[15.5px] md:leading-7">
                Select one to see the interaction timeline and the observed signals that emerge.
              </p>
            </div>

            <div className="md:col-span-7">
              <div className="grid gap-3 md:grid-cols-2" role="tablist" aria-label="Approach selector">
                {approaches.map((a) => {
                  const isActive = a.id === selectedId;

                  return (
                    <button
                      key={a.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedId(a.id)}
                      className={[
                        "text-left rounded-2xl border p-6 transition",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/80 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-50",
                        isActive
                          ? "border-blue bg-blue-soft"
                          : "border-neutral-200 bg-white hover:bg-neutral-50",
                      ].join(" ")}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-neutral-900">{a.label}</div>
                          <div className="mt-1 text-xs text-neutral-600">{a.description}</div>
                        </div>

                        {/* signature tiny indicator */}
                        <span
                          className={[
                            "mt-0.5 h-2 w-2 shrink-0 rounded-full",
                            isActive ? "bg-[hsl(var(--accent-orange))]" : "bg-neutral-300",
                          ].join(" ")}
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">AI interaction timeline</h2>
        </div>

        <div className="panel p-7 md:p-10 space-y-7">
          <div className="quote">
            <p className="text-neutral-900 font-semibold md:text-[17.5px] text-center">
              AI usage isn’t evaluated by frequency or clever prompts. It’s evaluated by intent and judgment.
            </p>
          </div>

          <ol className="space-y-4" aria-label="Timeline entries">
            {selected.entries.map((entry) => (
              <li key={entry.id} className="p-6 panel-soft">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="label">{formatMinute(entry.atMinute)}</div>

                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${actionBadgeClass(
                      entry.action
                    )}`}
                  >
                    {formatCandidateAction(entry.action)}
                  </span>
                </div>

                <div className="grid gap-5 mt-5 md:grid-cols-2">
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-neutral-900">AI Prompt</div>
                    <p className="text-sm text-neutral-700">{entry.prompt}</p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-neutral-900">AI Response</div>
                    <p className="text-sm text-neutral-700">{entry.responseSummary}</p>
                  </div>

                  <div className="md:col-span-2">
                    <div className="my-2 hairline" />

                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-neutral-900">Observed Signal</div>
                      <p className="text-sm text-neutral-700">{entry.observedSignal}</p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="callout">
            <p className="text-neutral-900 font-semibold md:text-[19.5px] text-center">
              This demo does not label approaches as right or wrong. The purpose is visibility — not judgment.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
