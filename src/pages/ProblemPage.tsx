import { Link } from "react-router-dom";

export function ProblemPage() {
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
                CLEARCUT (DEMO) · The Problem
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight md:text-6xl md:leading-[1.02]">The Problem</h1>

                <div className="space-y-1">
                  <p className="text-neutral-900 md:text-[17.5px] text-balance">We didn’t lose talent.</p>
                  <p className="text-neutral-900 md:text-[17.5px] font-semibold text-balance">
                    We lost the ability to recognize it.
                  </p>
                </div>

                <div className="signal-line opacity-85" />
              </div>
            </div>

            <div className="md:col-span-5">
              <aside className="p-6 panel-soft md:p-7">
                <div className="space-y-2">
                  <div className="label">Intro</div>
                  <p className="text-neutral-800 md:text-[15.5px]">Across the global tech industry, hiring feels harder than ever.</p>
                  <p className="text-neutral-800 md:text-[15.5px]">
                    Not because there are fewer capable engineers — but because the way we evaluate them no longer reflects how work is
                    actually done.
                  </p>
                </div>

                <div className="mt-6 quote">
                  <p className="text-neutral-900 font-semibold md:text-[15.5px] text-center">
                    This gap is costly, exhausting, and deeply frustrating — for candidates and for companies.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </header>

      {/* The reality of modern engineering */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">The reality of modern engineering</h2>
        </div>

        <div className="panel p-7 md:p-10">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="space-y-3 md:col-span-5">
              <p className="text-neutral-900 md:text-[17.5px]">Real engineering work is rarely clean.</p>
              <p className="text-neutral-900 md:text-[17.5px]">Most teams operate in environments where:</p>
              <div className="signal-line opacity-55" />
            </div>

            <div className="space-y-5 md:col-span-7">
              <div className="p-6 panel-soft">
                <ul className="pl-5 space-y-2 list-disc text-neutral-700">
                  <li>requirements are incomplete or constantly evolving</li>
                  <li>time is constrained</li>
                  <li>systems carry technical debt</li>
                  <li>decisions have long-term consequences</li>
                  <li>AI is part of everyday problem-solving</li>
                </ul>
              </div>

              <div className="quote">
                <p className="text-neutral-900 font-semibold md:text-[15.5px] text-center">
                  Success in this environment depends less on perfect solutions and more on judgment, prioritization, and responsibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The reality of technical interviews */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">The reality of technical interviews</h2>
        </div>

        <div className="panel p-7 md:p-10">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="space-y-3 md:col-span-5">
              <p className="text-neutral-900 md:text-[17.5px]">Most technical interviews tell a very different story.</p>
              <p className="text-neutral-900 md:text-[17.5px]">They often:</p>
              <div className="signal-line opacity-55" />
            </div>

            <div className="space-y-5 md:col-span-7">
              <div className="p-6 panel-soft">
                <ul className="pl-5 space-y-2 list-disc text-neutral-700">
                  <li>isolate candidates from real context</li>
                  <li>present artificially well-defined problems</li>
                  <li>focus on speed and surface correctness</li>
                  <li>discourage or forbid AI usage</li>
                  <li>hide decision-making behind final output</li>
                </ul>
              </div>

              <div className="quote">
                <p className="text-neutral-900 font-semibold md:text-[15.5px] text-center">
                  What gets measured is performance — not how someone actually works when the stakes are real.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The signal mismatch */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">The signal mismatch</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="panel-soft p-7">
            <div className="label">In interviews, engineers are evaluated on:</div>
            <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
              <li>how fast they produce an answer</li>
              <li>how closely they match a predefined solution</li>
              <li>how well they perform under artificial pressure</li>
            </ul>
          </div>

          <div className="panel-soft p-7">
            <div className="label">But real work requires:</div>
            <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
              <li>knowing what not to build</li>
              <li>making trade-offs explicit</li>
              <li>managing risk under uncertainty</li>
              <li>using tools — including AI — responsibly</li>
              <li>communicating limitations clearly</li>
            </ul>
          </div>
        </div>

        <div className="callout">
          <div className="max-w-3xl mx-auto space-y-1">
            <p className="text-neutral-900 font-semibold md:text-[19.5px] text-center">
              The interview signal is distorted. And hiring decisions are built on that distortion.
            </p>
          </div>
        </div>
      </section>

      {/* The human cost */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">The human cost</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-6 panel p-7">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">For candidates</h3>
              <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
                <li>years of real-world experience become invisible</li>
                <li>thoughtful decision-making goes unrecognized</li>
                <li>rejection feels arbitrary and demoralizing</li>
                <li>confidence erodes — even among strong engineers</li>
              </ul>
            </div>

            <div className="quote">
              <div className="space-y-1">
                <p className="text-neutral-900 font-semibold md:text-[15.5px]">Many leave interviews questioning themselves.</p>
                <p className="text-neutral-900 font-semibold md:text-[15.5px]">
                  Not because they lack skill — but because the process failed to see it.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 panel p-7">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">For companies</h3>
              <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
                <li>strong candidates are filtered out early</li>
                <li>weak signals lead to expensive hiring mistakes</li>
                <li>teams struggle with misaligned hires</li>
                <li>trust in the hiring process slowly erodes</li>
              </ul>
            </div>

            <div className="quote">
              <div className="space-y-1">
                <p className="text-neutral-900 font-semibold md:text-[15.5px]">The cost is not just financial.</p>
                <p className="text-neutral-900 font-semibold md:text-[15.5px]">
                  It shows up in morale, velocity, and long-term stability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why AI made this worse — and clearer */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">Why AI made this worse — and clearer</h2>
        </div>

        <div className="space-y-6 panel p-7 md:p-10">
          <div className="quote">
            <p className="text-neutral-900 font-semibold md:text-[19.5px] text-center">AI didn’t create this problem. It exposed it.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="panel-soft p-7">
              <div className="label">In real work</div>
              <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
                <li>AI accelerates exploration</li>
                <li>helps validate assumptions</li>
                <li>supports decision-making</li>
              </ul>
            </div>

            <div className="panel-soft p-7">
              <div className="label">In interviews</div>
              <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
                <li>AI is banned, ignored, or treated as cheating</li>
                <li>candidates are forced to pretend it doesn’t exist</li>
              </ul>
            </div>
          </div>

          <div className="callout">
            <p className="text-neutral-900 text-center font-semibold md:text-[19.5px]">
              This adds a new layer of dishonesty — and pushes interviews even further from reality.
            </p>
          </div>
        </div>
      </section>

      {/* The core insight */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">The core insight</h2>
        </div>

        <div className="panel p-7 md:p-10 space-y-7">
          <div className="quote">
            <p className="text-lg font-semibold text-center md:text-2xl">AI is not the problem. Invisible thinking is.</p>
          </div>

          <div className="space-y-4">
            <p className="text-neutral-700 md:text-[15.5px]">When interviews focus only on final output:</p>
            <ul className="pl-5 space-y-2 list-disc text-neutral-700">
              <li>decisions disappear</li>
              <li>trade-offs remain hidden</li>
              <li>judgment is assumed, not observed</li>
            </ul>
          </div>

          <div className="quote">
            <p className="text-neutral-900 md:text-[19.5px] font-semibold md:leading-7 text-center">
              We end up guessing who will perform well — instead of seeing how people actually think.
            </p>
          </div>
        </div>
      </section>

      {/* The CLEARCUT perspective */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">The CLEARCUT perspective</h2>
        </div>

        <div className="space-y-6 panel p-7 md:p-10">
          <div className="quote">
            <p className="text-neutral-900 text-center font-semibold md:text-[17.5px]">
              CLEARCUT does not argue for easier interviews. And it does not argue against standards. It argues for better signals.
            </p>
          </div>

          <div className="panel-soft p-7">
            <p className="text-neutral-700 md:text-[15.5px]">Signals that reflect:</p>
            <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
              <li>how people reason under uncertainty</li>
              <li>how they use modern tools responsibly</li>
              <li>how they balance speed, quality, and risk</li>
              <li>how they communicate intent and limitations</li>
            </ul>
          </div>

          <div className="quote">
            <p className="text-neutral-900 md:text-[19.5px] text-center font-semibold">
              These signals already exist. They are simply not being captured.
            </p>
          </div>
        </div>
      </section>

      {/* What needs to change */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">What needs to change</h2>
        </div>

        <div className="panel p-7 md:p-10 space-y-7">
          <div className="quote">
            <p className="text-neutral-900 md:text-[16.5px] text-center font-semibold">
              We don’t need more trick questions. We don’t need stricter bans. We don’t need perfect tests.
            </p>
          </div>

          <div className="panel-soft p-7">
            <p className="text-neutral-900 font-semibold md:text-[15.5px]">We need:</p>
            <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
              <li>realistic problems</li>
              <li>visible decision-making</li>
              <li>observable AI usage</li>
              <li>narrative understanding instead of scores</li>
            </ul>
          </div>

          <div className="callout">
            <p className="text-neutral-900 md:text-[21.5px] md:leading-7 text-center font-semibold">
              We need interviews that resemble the work people are actually hired to do.
            </p>
          </div>
        </div>
      </section>

      {/* What CLEARCUT demonstrates */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">What CLEARCUT demonstrates</h2>
        </div>

        <div className="panel p-7 md:p-10 space-y-7">
          <div className="panel-soft p-7">
            <p className="text-neutral-700 md:text-[17.5px] font-semibold">CLEARCUT shows what happens when we stop:</p>
            <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
              <li>treating AI as a threat</li>
              <li>hiding uncertainty</li>
              <li>equating speed with competence</li>
            </ul>

            <div className="mt-6 hairline" />

            <p className="mt-6 text-neutral-700 md:text-[17.5px] font-semibold">And instead:</p>
            <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
              <li>make thinking visible</li>
              <li>make trade-offs explicit</li>
              <li>evaluate judgment — not performance theater</li>
            </ul>
          </div>

          <div className="quote">
            <p className="text-neutral-900 md:text-[19.5px] text-center font-semibold">This demo does not claim to solve hiring.</p>
            <p className="text-neutral-900 md:text-[21.5px] text-center font-bold">It shows a clearer way to see it.</p>
          </div>
        </div>
      </section>

      {/* Final statement + CTA */}
      <section className="surface p-7 md:p-12">
        <div className="max-w-3xl mx-auto space-y-6 text-center">
          <div className="quote">
            <p className="text-neutral-900 font-semibold md:text-[19px]">
              Hiring should not feel adversarial.
              <br />
              And interviews should not feel disconnected from reality.
            </p>
          </div>

          <div className="signal-line opacity-70" />

          <div className="space-y-2">
            <p className="text-neutral-800 md:text-[15.5px]">If we want better outcomes, we need better signals.</p>
            <p className="text-neutral-800 md:text-[15.5px]">CLEARCUT exists to make those signals visible.</p>
          </div>

          <div className="pt-1">
            <Link to="/task" className="btn-primary">
              See the task that makes this visible
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
