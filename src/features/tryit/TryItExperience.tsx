import { useMemo, useState } from "react";
import type { SuggestionDecision, TryItState } from "./models";

type Props = {
  visitCount: number | null;
};

type Suggestion = {
  id: "suggestion1" | "suggestion2" | "suggestion3";
  title: string;
  text: string;
};

const suggestions: Suggestion[] = [
  {
    id: "suggestion1",
    title: "AI Suggestion 1",
    text: "Add a status field directly to the existing user record and update it whenever the user changes status.",
  },
  {
    id: "suggestion2",
    title: "AI Suggestion 2",
    text: "Store status changes in a separate table with timestamps to preserve historical data.",
  },
  {
    id: "suggestion3",
    title: "AI Suggestion 3",
    text: "Use an event-based approach so status changes emit events that other services can react to.",
  },
];

const initialState: TryItState = {
  step: 0,
  decisions: {},
  reflections: {
    keptSimple: "",
    knownRisks: "",
    revisitLater: "",
  },
};

function formatDecision(decision: SuggestionDecision | undefined): string {
  if (!decision) return "Not decided";
  if (decision === "apply") return "Applied as-is";
  if (decision === "adapt") return "Adapted";
  return "Reviewed and set aside";
}

function getDecisionTone(decision: SuggestionDecision | undefined): string {
  if (!decision) return "border-neutral-200 bg-white hover:bg-neutral-50";
  if (decision === "apply") return "border-blue bg-blue-soft";
  if (decision === "adapt") return "border-orange bg-orange-soft";
  return "border-neutral-200 bg-white";
}

export function TryItExperience({ visitCount }: Props) {
  const [state, setState] = useState<TryItState>(initialState);

  const canContinueFromSuggestions = useMemo(() => {
    return Boolean(state.decisions.suggestion1 && state.decisions.suggestion2 && state.decisions.suggestion3);
  }, [state.decisions]);

  function start(): void {
    setState((prev) => ({ ...prev, step: 1 }));
  }

  function reset(): void {
    setState(initialState);
  }

  function setDecision(id: Suggestion["id"], decision: SuggestionDecision): void {
    setState((prev) => ({
      ...prev,
      decisions: { ...prev.decisions, [id]: decision },
    }));
  }

  function updateReflection(field: keyof TryItState["reflections"], value: string): void {
    setState((prev) => ({
      ...prev,
      reflections: { ...prev.reflections, [field]: value },
    }));
  }

  function nextStep(): void {
    setState((prev) => {
      const next = Math.min(prev.step + 1, 4) as TryItState["step"];
      return { ...prev, step: next };
    });
  }

  function prevStep(): void {
    setState((prev) => {
      const next = Math.max(prev.step - 1, 0) as TryItState["step"];
      return { ...prev, step: next };
    });
  }

  return (
    <section className="space-y-16 md:space-y-24" aria-label="Try It interactive demo">
      {/* Step 0 */}
      {state.step === 0 ? (
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="dot" />
            <h2 className="section-title">Before you start</h2>
          </div>

          <div className="space-y-6 panel p-7 md:p-10">
            <p className="text-neutral-700 md:text-[15.5px] md:leading-7">
              This is a short, interactive demo. There are no correct or incorrect answers. Nothing you do here is stored.
              This is not an assessment.
            </p>
            <p className="text-neutral-700 md:text-[15.5px] md:leading-7">
              The goal is simply to experience how everyday engineering decisions can become visible signals.
            </p>

            <div className="pt-1">
              <button type="button" className="btn-primary" onClick={start}>
                Start
              </button>
            </div>
          </div>
        </section>
      ) : null}

      {/* Step 1 */}
      {state.step === 1 ? (
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="dot" />
            <h2 className="section-title">A familiar moment at work</h2>
          </div>

          <div className="panel p-7 md:p-10 space-y-7">
            <div className="label">Step 1</div>

            <p className="text-neutral-700 md:text-[15.5px] md:leading-7">
              You’re part of a team maintaining a live product. A small change is requested. Details are incomplete. Time is
              limited.
            </p>

            <div className="quote">
              <div className="space-y-3">
                <div className="text-sm font-semibold text-neutral-900">Mini task</div>
                <p className="text-neutral-700 md:text-[15.5px]">
                  The product team wants to add a <span className="font-medium">user status</span> feature.
                </p>

                <div className="p-6 panel-soft">
                  <ul className="pl-5 space-y-2 list-disc text-neutral-700">
                    <li>
                      It is a short string (for example: <code className="text-xs">active</code>,{" "}
                      <code className="text-xs">away</code>, <code className="text-xs">out_of_office</code>).
                    </li>
                    <li>It can change multiple times per day.</li>
                    <li>It needs to be quickly accessible as the current value.</li>
                  </ul>
                  <p className="mt-4 text-neutral-700">Nothing else is specified — on purpose.</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button type="button" className="btn-secondary" onClick={prevStep}>
                Back
              </button>
              <button type="button" className="btn-primary" onClick={nextStep}>
                Continue
              </button>
            </div>
          </div>
        </section>
      ) : null}

      {/* Step 2 */}
      {state.step === 2 ? (
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="dot" />
            <h2 className="section-title">Explore options with AI</h2>
          </div>

          <div className="panel p-7 md:p-10 space-y-7">
            <div className="label">Step 2</div>

            <p className="text-neutral-700 md:text-[15.5px] md:leading-7">
              Below is a simulated AI assistant. Its suggestions are intentionally broad. Your role is to decide what helps
              — and what doesn’t.
            </p>

            <div className="grid gap-4">
              {suggestions.map((s) => {
                const decision = state.decisions[s.id];

                return (
                  <div key={s.id} className={["rounded-[28px] border p-6 transition", getDecisionTone(decision)].join(" ")}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-neutral-900">{s.title}</div>
                        <p className="mt-2 text-neutral-700 md:text-[15.5px]">“{s.text}”</p>
                      </div>

                      <div className="shrink-0">
                        <span className="tag">{formatDecision(decision)}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-5">
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => setDecision(s.id, "apply")}
                        aria-pressed={decision === "apply"}
                      >
                        Apply as-is
                      </button>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => setDecision(s.id, "adapt")}
                        aria-pressed={decision === "adapt"}
                      >
                        Adapt this idea
                      </button>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => setDecision(s.id, "set_aside")}
                        aria-pressed={decision === "set_aside"}
                      >
                        Set aside for now
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="quote">
              <p className="text-neutral-900 font-semibold md:text-[15.5px] text-center">
                There is no expected choice. This demo is about reasoning, not correctness.
              </p>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button type="button" className="btn-secondary" onClick={prevStep}>
                Back
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={nextStep}
                disabled={!canContinueFromSuggestions}
                aria-disabled={!canContinueFromSuggestions}
                title={!canContinueFromSuggestions ? "Choose an action for all three suggestions to continue." : undefined}
              >
                Continue
              </button>
            </div>
          </div>
        </section>
      ) : null}

      {/* Step 3 */}
      {state.step === 3 ? (
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="dot" />
            <h2 className="section-title">Reflect on decisions</h2>
          </div>

          <div className="panel p-7 md:p-10 space-y-7">
            <div className="label">Step 3</div>

            <p className="text-neutral-700 md:text-[15.5px] md:leading-7">
              Short explanations help teams understand intent and future trade-offs. Answer briefly. There is no required
              format.
            </p>

            <div className="grid gap-4">
              <div className="p-6 panel-soft">
                <div id="reflection-kept-simple-label" className="text-sm font-semibold text-neutral-900">
                  What did you intentionally keep simple, and why?
                </div>
                <div className="mt-1 text-xs text-neutral-600">For example: scope, data model, concurrency handling.</div>
                <textarea
                  id="reflection-kept-simple"
                  aria-labelledby="reflection-kept-simple-label"
                  className="w-full p-4 mt-4 text-sm leading-6 bg-white border outline-none rounded-2xl border-neutral-200 text-neutral-800 focus:ring-2 focus:ring-neutral-900/80 focus:ring-offset-2 focus:ring-offset-neutral-50"
                  rows={4}
                  value={state.reflections.keptSimple}
                  onChange={(e) => updateReflection("keptSimple", e.target.value)}
                />
              </div>

              <div className="p-6 panel-soft">
                <div id="reflection-known-risks-label" className="text-sm font-semibold text-neutral-900">
                  What risks are you aware of but chose not to address right now?
                </div>
                <textarea
                  id="reflection-known-risks"
                  aria-labelledby="reflection-known-risks-label"
                  className="w-full p-4 mt-4 text-sm leading-6 bg-white border outline-none rounded-2xl border-neutral-200 text-neutral-800 focus:ring-2 focus:ring-neutral-900/80 focus:ring-offset-2 focus:ring-offset-neutral-50"
                  rows={4}
                  value={state.reflections.knownRisks}
                  onChange={(e) => updateReflection("knownRisks", e.target.value)}
                />
              </div>

              <div className="p-6 panel-soft">
                <div id="reflection-revisit-later-label" className="text-sm font-semibold text-neutral-900">
                  What would you revisit if this feature became more critical later on?
                </div>
                <textarea
                  id="reflection-revisit-later"
                  aria-labelledby="reflection-revisit-later-label"
                  className="w-full p-4 mt-4 text-sm leading-6 bg-white border outline-none rounded-2xl border-neutral-200 text-neutral-800 focus:ring-2 focus:ring-neutral-900/80 focus:ring-offset-2 focus:ring-offset-neutral-50"
                  rows={4}
                  value={state.reflections.revisitLater}
                  onChange={(e) => updateReflection("revisitLater", e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button type="button" className="btn-secondary" onClick={prevStep}>
                Back
              </button>
              <button type="button" className="btn-primary" onClick={nextStep}>
                Continue
              </button>
            </div>
          </div>
        </section>
      ) : null}

      {/* Step 4 */}
      {state.step === 4 ? (
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="dot" />
            <h2 className="section-title">Demo report preview</h2>
          </div>

          <div className="panel p-7 md:p-10 space-y-7">
            <div className="label">Step 4</div>

            <p className="text-neutral-700 md:text-[15.5px] md:leading-7">
              Below is an example of how your approach could be summarized in a decision-focused report. This is not a
              score. It’s a structured snapshot of reasoning.
            </p>

            <div className="space-y-6 panel-soft p-7">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <div className="text-sm font-semibold text-neutral-900">Technical Outcome</div>
                  <p className="mt-2 text-sm text-neutral-700">
                    A minimal solution was chosen to meet the immediate need while respecting existing constraints.
                  </p>
                </div>

                <div>
                  <div className="text-sm font-semibold text-neutral-900">Decision Signals</div>
                  <p className="mt-2 text-sm text-neutral-700">
                    Trade-offs were acknowledged explicitly, with scope intentionally limited to reduce risk.
                  </p>
                </div>

                <div className="md:col-span-2">
                  <div className="my-2 hairline" />
                </div>

                <div>
                  <div className="text-sm font-semibold text-neutral-900">AI Interaction Pattern</div>
                  <p className="mt-2 text-sm text-neutral-700">
                    Suggestion decisions:{" "}
                    <span className="font-medium">
                      {formatDecision(state.decisions.suggestion1)} · {formatDecision(state.decisions.suggestion2)} ·{" "}
                      {formatDecision(state.decisions.suggestion3)}
                    </span>
                  </p>
                </div>

                <div>
                  <div className="text-sm font-semibold text-neutral-900">Communication &amp; Clarity</div>
                  <p className="mt-2 text-sm text-neutral-700">Assumptions and limitations were clearly articulated.</p>
                </div>
              </div>
            </div>

            <p className="text-xs text-center text-neutral-600">
              Different approaches surface different working styles. The value is in making those differences visible.
            </p>
          </div>

          <section className="surface p-7 md:p-12">
            <div className="max-w-3xl mx-auto space-y-6 text-center">
              <div className="quote">
                <h3 className="text-lg font-semibold tracking-tight">Next actions</h3>

                <div className="flex flex-wrap justify-center gap-2 mt-4">
                  <button type="button" className="btn-secondary" onClick={reset}>
                    Reset demo
                  </button>
                  <a className="btn-secondary" href="/ai-usage-logs">
                    View AI usage examples
                  </a>
                  <a className="btn-secondary" href="/hiring-report">
                    Read a sample hiring report
                  </a>
                </div>
              </div>

              <div className="signal-line opacity-70" />

              <div className="text-left panel-soft p-7 md:text-center">
                <div className="text-sm font-semibold text-neutral-900">Demo visits (local)</div>
                <div className="mt-2 text-sm text-neutral-900">
                  <span className="font-semibold tabular-nums">{visitCount ?? "—"}</span> people have explored this demo so far.
                </div>
                <div className="mt-3 text-xs text-neutral-500">
                  This counter increments when you enter the Try It page and is stored only in your browser (localStorage).
                  No tracking, no identity, no analytics. Clearing site data resets it.
                </div>
              </div>

              <p className="text-neutral-900 md:text-[17.5px] md:leading-7 font-semibold">
                This demo is not about being right. It’s about making everyday reasoning visible — in a way that helps both
                candidates and teams.
              </p>
            </div>
          </section>
        </section>
      ) : null}
    </section>
  );
}
