import { Link } from "react-router-dom";

export function TaskPage() {
  return (
    <div className="space-y-16 md:space-y-24">
      {/* HERO */}
      <header className="relative overflow-hidden surface">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_14%_18%,hsl(var(--accent-blue)/0.12),transparent_54%),radial-gradient(circle_at_86%_26%,hsl(var(--accent-orange)/0.12),transparent_50%),linear-gradient(to_bottom,rgba(255,255,255,0.92),rgba(255,255,255,0.97))]" />

        <div className="p-7 md:p-12">
          <div className="grid gap-10 md:grid-cols-12 md:items-start">
            <div className="space-y-6 md:col-span-7">
              <div className="kicker">
                <span className="h-2 w-2 rounded-full bg-[hsl(var(--accent-orange))]" />
                CLEARCUT (DEMO) · The Task
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight md:text-6xl md:leading-[1.02]">The Task</h1>
                <p className="max-w-3xl text-neutral-900 md:text-[17.5px] text-balance font-semibold">
                  A realistic problem. Incomplete by design.
                </p>

                <div className="signal-line opacity-85" />
              </div>

              <div className="max-w-2xl space-y-2">
                <p className="text-neutral-700 md:text-[15.5px] md:leading-7">
                  In real engineering work, problems rarely arrive fully formed. Details are missing. Constraints conflict. Time is limited.
                </p>
                <p className="text-neutral-800 md:text-[16.5px]">This task reflects that reality.</p>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <div className="h-px w-10 bg-[hsl(var(--hairline))]" />
                <p className="text-xs text-neutral-500">Timebox · Constraints · Backward compatibility · Judgment</p>
              </div>
            </div>

            {/* Right: single calm editorial panel (no card-in-card) */}
            <div className="md:col-span-5">
              <aside className="p-6 panel-soft md:p-7">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="label">Why this task exists</div>
                    <p className="text-neutral-800 md:text-[15.5px]">
                      It is not designed to test speed or trick knowledge. It is designed to surface how you reason when clarity is incomplete.
                    </p>
                  </div>

                  <div className="hairline" />

                  <div className="space-y-1">
                    <div className="label">What “good” looks like</div>
                    <p className="text-neutral-800 md:text-[15.5px]">
                      You are not expected to solve everything.
                    </p>
                  </div>
                </div>

                <div className="mt-6 quote">
                  <p className="text-neutral-900 font-semibold md:text-[15.5px] text-center">
                    The goal is not completeness. The goal is clarity.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </header>

      {/* 1 — Context */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">The context</h2>
        </div>

        <div className="panel p-7 md:p-10">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="space-y-3 md:col-span-5">
              <p className="text-neutral-900 md:text-[17.5px] font-semibold">You’ve joined a product team maintaining a live system in production.</p>
              <p className="text-neutral-900 md:text-[17.5px] font-semibold">The system:</p>
              <div className="signal-line opacity-55" />
            </div>

            <div className="space-y-5 md:col-span-7">
              <div className="p-6 panel-soft">
                <ul className="pl-5 space-y-2 list-disc text-neutral-700">
                  <li>has real users</li>
                  <li>carries technical debt</li>
                  <li>cannot afford downtime</li>
                  <li>cannot be fully refactored</li>
                </ul>
              </div>

              <div className="quote">
                <p className="text-neutral-900 font-semibold md:text-[16.5px] text-center">
                  A small change is requested under time pressure. This is a familiar situation in most engineering roles.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Existing system */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="font-semibold">The existing system (simplified)</h2>
        </div>

        <div className="panel p-7 md:p-10 space-y-7">
          <div className="space-y-3">
            <p className="text-neutral-900 md:text-[16.5px] text-center font-semibold">The backend service manages user records.</p>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-6 panel-soft">
                <div className="label">Currently:</div>
                <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
                  <li>users have an id, email, and createdAt</li>
                  <li>the system exposes a REST API</li>
                  <li>data is stored in a relational database</li>
                </ul>
              </div>

              <div className="p-6 panel-soft">
                <div className="label">Assume:</div>
                <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
                  <li>traffic exists</li>
                  <li>other teams depend on existing behavior</li>
                  <li>backward compatibility matters</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 — New requirement */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">The new requirement</h2>
        </div>

        <div className="panel p-7 md:p-10">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="space-y-3 md:col-span-5">
              <p className="text-neutral-900 md:text-[17.5px] font-semibold">The product team wants to add a user status.</p>
              <p className="text-neutral-900 md:text-[17.5px] font-semibold">The status:</p>
              <div className="signal-line opacity-55" />
            </div>

            <div className="space-y-5 md:col-span-7">
              <div className="p-6 panel-soft">
                <ul className="pl-5 space-y-2 list-disc text-neutral-700">
                  <li>is a short string (e.g. “active”, “away”, “out_of_office”)</li>
                  <li>can change multiple times per day</li>
                  <li>must be quickly accessible as the current value</li>
                </ul>
              </div>

              <div className="quote">
                <p className="text-neutral-900 font-semibold md:text-[17.5px] text-center">
                  No additional requirements are provided on purpose.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 — Constraints */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">The constraints</h2>
        </div>

        <div className="panel p-7 md:p-10 space-y-7">
          <div className="panel-soft p-7">
            <ul className="pl-5 space-y-2 list-disc text-neutral-700">
              <li>Timebox: 60–90 minutes</li>
              <li>You may add new API endpoints</li>
              <li>Existing endpoints must remain unchanged</li>
              <li>There is no UI requirement</li>
              <li>The solution must be understandable by another engineer</li>
            </ul>
          </div>

          <div className="quote">
            <p className="text-neutral-900 font-semibold md:text-[18.5px] text-center">You are not expected to solve everything.</p>
          </div>
        </div>
      </section>

      {/* 5 — Your task */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">Your task</h2>
        </div>

        <div className="panel p-7 md:p-10 space-y-7">
          <div className="panel-soft p-7">
            <ol className="pl-5 space-y-2 list-decimal text-neutral-700">
              <li>Propose a reasonable technical approach.</li>
              <li>Implement a minimal working version.</li>
              <li>Make your decisions explicit.</li>
            </ol>
          </div>

          <div className="callout">
            <p className="text-neutral-900 font-semibold md:text-[19.5px] text-center">
              The goal is not completeness. The goal is clarity.
            </p>
          </div>
        </div>
      </section>

      {/* 6 — Open questions */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">Open questions (deliberately left open)</h2>
        </div>

        <div className="panel p-7 md:p-10 space-y-7">
          <div className="panel-soft p-7">
            <ol className="pl-5 space-y-2 list-decimal text-neutral-700">
              <li>Should status changes be stored historically or only as the latest value?</li>
              <li>How does this affect the existing data model?</li>
              <li>What happens if updates occur at the same time?</li>
              <li>What would you revisit if this became business-critical?</li>
            </ol>
          </div>

          <div className="quote">
            <p className="text-neutral-900 font-semibold md:text-[19.5px] text-center">
              There are no correct answers here. Only visible reasoning.
            </p>
          </div>
        </div>
      </section>

      {/* 7 — AI usage */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">AI usage</h2>
        </div>

        <div className="panel p-7 md:p-10 space-y-7">
          <div className="panel-soft p-7">
            <p className="text-neutral-700 md:text-[15.5px]">Using AI is allowed. Use it as you would in real work:</p>
            <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
              <li>to explore options</li>
              <li>to validate assumptions</li>
              <li>to challenge your thinking</li>
            </ul>
          </div>

          <div className="quote">
            <p className="text-neutral-900 font-semibold md:text-[19.5px] text-center">AI is not a shortcut. It’s a tool.</p>
          </div>
        </div>
      </section>

      {/* 8 — When to stop */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">When to stop</h2>
        </div>

        <div className="panel p-7 md:p-10 space-y-7">
          <div className="quote">
            <p className="text-neutral-900 font-semibold md:text-[17.5px] text-center">When your solution feels “good enough for now”, stop.</p>
          </div>
          <p className="text-neutral-900 md:text-[19.5px] text-center font-semibold">
            Knowing when to stop — and why — is part of the task.
          </p>
        </div>
      </section>

      {/* 9 — What this surfaces */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">What this task surfaces</h2>
        </div>

        <div className="panel p-7 md:p-10 space-y-7">
          <div className="callout">
            <p className="text-neutral-900 font-semibold md:text-[19.5px] text-center">
              This task makes it possible to observe how scope is defined under pressure, how trade-offs are handled, how risks are
              acknowledged and how modern tools are used responsibly.
            </p>
          </div>

          <p className="text-neutral-800 md:text-[19.5px] text-center">
            These signals rarely appear in traditional interviews.
          </p>
        </div>
      </section>

      {/* Final statement + CTA */}
      <section className="surface p-7 md:p-12">
        <div className="max-w-3xl mx-auto space-y-6 text-center">
          <div className="quote">
            <p className="text-neutral-900 font-semibold md:text-[19px]">
              This task is intentionally incomplete. Not to create pressure, but to reflect reality.
            </p>
          </div>

          <div className="signal-line opacity-70" />

          <div className="pt-1">
            <Link to="/ai-usage-logs" className="btn-primary">
              See how different approaches emerge
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
