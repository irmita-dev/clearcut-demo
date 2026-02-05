import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <div className="space-y-16 md:space-y-24">
      {/* HERO */}
      <header className="relative overflow-hidden surface">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_16%_18%,hsl(var(--accent-blue)/0.14),transparent_52%),radial-gradient(circle_at_86%_30%,hsl(var(--accent-orange)/0.12),transparent_48%),linear-gradient(to_bottom,rgba(255,255,255,0.92),rgba(255,255,255,0.96))]" />

        <div className="p-7 md:p-12">
          <div className="grid gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-7 space-y-7">
              <div className="kicker">
                <span className="h-2 w-2 rounded-full bg-[hsl(var(--accent-orange))]" />
                CLEARCUT (DEMO) · Hiring signal exploration
              </div>

              <div className="space-y-5">
                <h1 className="text-4xl font-semibold tracking-tight md:text-6xl md:leading-[1.02]">
                  Hiring is broken — because the signal is.
                </h1>

                <div className="space-y-1">
                  <p className="text-lg text-neutral-800 md:text-xl">Not because engineers lack skill.</p>
                  <p className="text-lg text-neutral-800 md:text-xl">Because we keep measuring the wrong things.</p>
                </div>

                <div className="signal-line opacity-90" />
              </div>

              <div className="space-y-2">
                <p className="max-w-2xl text-neutral-700 md:text-[15.5px] md:leading-7">
                  CLEARCUT is an interactive demo that explores why technical interviews are failing in an AI-native world — and
                  what changes when we make thinking visible.
                </p>
                <p className="text-neutral-700 md:text-[15.5px]">This is not a product.</p>
                <p className="text-neutral-700 md:text-[15.5px]">It’s a demonstration of a different approach.</p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <Link to="/problem" className="btn-primary">
                  Explore the problem
                </Link>
                <Link to="/try-it" className="btn-secondary">
                  Try the demo
                </Link>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <div className="h-px w-10 bg-[hsl(var(--hairline))]" />
                <p className="text-xs text-neutral-500">Demo only · No accounts · No analytics · No stored decisions</p>
              </div>
            </div>

            {/* Right: no card-in-card. One calm panel with editorial rows. */}
            <div className="md:col-span-5">
              <aside className="p-5 panel-soft md:p-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold accent-blue">What this demo highlights</div>
                </div>

                <div className="mt-4 space-y-4">
                  <div className="space-y-1">
                    <div className="label">Signal</div>
                    <p className="text-sm text-neutral-700">
                      Outcome alone is easy to grade — reasoning is what predicts real work.
                    </p>
                    <div className="mt-4 hairline" />
                  </div>

                  <div className="space-y-1">
                    <div className="label">AI-native reality</div>
                    <p className="text-sm text-neutral-700">
                      AI exists in daily workflows. The question is how judgment is applied around it.
                    </p>
                    <div className="mt-4 hairline" />
                  </div>

                  <div className="space-y-1">
                    <div className="label">Decision-making</div>
                    <p className="text-sm text-neutral-700">
                      Trade-offs, risk, and “good enough” choices define seniority — and are usually invisible.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-5">
                  <span className="tag">No scoring</span>
                  <span className="tag">No ranking</span>
                  <span className="tag">Decision-focused</span>
                </div>
              </aside>
            </div>
          </div>
        </div>

        {/* HERO → Global consequence*/}
        <div className="hairline" />
        <div className="p-7 md:p-12">
          <div className="grid gap-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-4">
              <h2 className="section-title">The hiring signal is failing globally</h2>
              <p className="section-lead">The consequences show up on both sides — candidates and teams.</p>
            </div>

            <div className="space-y-4 md:col-span-8">
              <p className="text-neutral-700 md:text-[15.5px] md:leading-7">
                Talented engineers are being filtered out — not because they can’t do the work, but because interviews no longer
                resemble real work.
              </p>
              <p className="text-neutral-700 md:text-[15.5px] md:leading-7">
                At the same time, companies are hiring candidates who perform well under artificial conditions — and paying for it
                months later.
              </p>

              <div className="quote">
                <p className="text-neutral-800 md:text-[15.5px] text-center">
                  Everyone feels the cost. Few examine the cause.
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* SECTION: What’s actually going wrong */}
      <section className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="dot" />
            <h2 className="section-title">What’s actually going wrong</h2>
          </div>
          <p className="text-neutral-900 md:text-[17.5px]">The gap is simple: interviews test a world that doesn’t exist.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="panel p-7">
            <h3 className="label">In real engineering work</h3>
            <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
              <li>Requirements are incomplete</li>
              <li>Time is limited</li>
              <li>Trade-offs matter</li>
              <li>AI is a daily tool</li>
              <li>Communication and judgment shape outcomes</li>
            </ul>
          </div>

          <div className="panel p-7">
            <h3 className="label">In technical interviews</h3>
            <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
              <li>Problems are artificially clean</li>
              <li>Decisions stay hidden</li>
              <li>AI is banned or ignored</li>
              <li>Output is rewarded over reasoning</li>
              <li>Performance replaces judgment</li>
            </ul>
          </div>
        </div>

        <p className="text-neutral-900 md:text-[17.5px] text-center font-semibold">
          This disconnect creates a distorted signal — and that signal drives hiring decisions.
        </p>
      </section>

      {/* SECTION: Why this hurts both sides */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">Why this hurts both sides</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="panel p-7">
            <h3 className="text-lg font-semibold tracking-tight">For engineers</h3>
            <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
              <li>Real experience becomes hard to demonstrate</li>
              <li>Senior decision-making goes unseen</li>
              <li>Interviews reward performance, not responsibility</li>
              <li>Rejection feels arbitrary — and demoralizing</li>
            </ul>
          </div>

          <div className="panel p-7">
            <h3 className="text-lg font-semibold tracking-tight">For companies</h3>
            <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
              <li>Hiring becomes a gamble</li>
              <li>False positives are expensive</li>
              <li>False negatives are invisible — but devastating</li>
              <li>Teams pay the cost long after the interview</li>
            </ul>
          </div>
        </div>

        {/* Signature statement */}
        <div className="callout">
          <p className="text-lg font-semibold tracking-tight text-center md:text-2xl">
            This isn’t a talent problem. It’s a measurement problem.
          </p>
        </div>
      </section>

      {/* SECTION: Core idea */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">The core idea behind CLEARCUT</h2>
        </div>

        <div className="panel p-7 md:p-10 space-y-7">
          <div className="quote">
            <p className="text-lg text-center md:text-2xl">AI is not the threat. Invisible thinking is.</p>
          </div>

          <div className="hairline" />

          <div className="space-y-4">
            <p className="text-neutral-700 md:text-[15.5px]">When interviews focus only on output, they miss:</p>
            <ul className="pl-5 space-y-2 list-disc text-neutral-700">
              <li>how people reason under pressure</li>
              <li>which trade-offs they consciously accept</li>
              <li>how they use tools responsibly</li>
              <li>when they decide something is “good enough”</li>
              <li>how clearly they communicate uncertainty</li>
            </ul>
          </div>

          <div className="quote">
            <p className="text-lg text-center md:text-2xl">Those moments define seniority. They’re rarely captured.</p>
          </div>
        </div>
      </section>

      {/* SECTION: What CLEARCUT demonstrates */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">What CLEARCUT demonstrates</h2>
        </div>

        <div className="space-y-6 panel p-7 md:p-10">
          <p className="text-neutral-700 md:text-[15.5px]">CLEARCUT shows what changes when we change the signal.</p>

          <div className="quote">
            <p className="text-neutral-800 md:text-[15.5px]">
              Instead of asking: <span className="font-medium">“Can you solve this problem?”</span>
            </p>
            <p className="mt-2 text-neutral-800 md:text-[15.5px]">
              We ask: <span className="font-medium">“How do you think when the problem isn’t clean?”</span>
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-6 panel-soft">
              <div className="label">Makes visible</div>
              <ul className="pl-5 mt-3 space-y-2 list-disc text-neutral-700">
                <li>decision-making</li>
                <li>trade-offs</li>
                <li>AI usage patterns</li>
                <li>communication clarity</li>
              </ul>
            </div>

            <div className="p-6 panel-soft">
              <div className="label">Result</div>
              <p className="mt-3 text-neutral-700">Same task. Same constraints.</p>
              <p className="mt-1 text-neutral-700">Very different signals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: What this demo is — and isn’t */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">What this demo is — and isn’t</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="panel p-7">
            <h3 className="text-lg font-semibold tracking-tight">CLEARCUT is</h3>
            <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
              <li>a structured exploration of a broken system</li>
              <li>a realistic alternative interview concept</li>
              <li>a demo you can read, observe, and try</li>
            </ul>
          </div>

          <div className="panel p-7">
            <h3 className="text-lg font-semibold tracking-tight">CLEARCUT is not</h3>
            <ul className="pl-5 mt-4 space-y-2 list-disc text-neutral-700">
              <li>a hiring platform</li>
              <li>a coding test</li>
              <li>an automated scoring system</li>
              <li>a judgment of individuals</li>
            </ul>
          </div>
        </div>

        <div className="callout">
          <p className="text-lg font-semibold tracking-tight text-center md:text-2xl">
            There are no “right” answers here. Only clearer signals.
          </p>
        </div>
      </section>

      {/* SECTION: How to explore */}
      <section className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="dot" />
            <h2 className="section-title">How to explore the demo</h2>
          </div>
          <p className="text-neutral-700 md:text-[15.5px]">Move through it step by step:</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="panel-soft p-7">
            <ul className="pl-5 space-y-2 list-disc text-neutral-700">
              <li>
                <span className="font-medium">Problem</span> — why interviews fail today
              </li>
              <li>
                <span className="font-medium">The Task</span> — a realistic, incomplete engineering scenario
              </li>
              <li>
                <span className="font-medium">AI Usage Logs</span> — how different working styles emerge
              </li>
            </ul>
          </div>

          <div className="panel-soft p-7">
            <ul className="pl-5 space-y-2 list-disc text-neutral-700">
              <li>
                <span className="font-medium">Hiring Report</span> — what a clearer signal can look like
              </li>
              <li>
                <span className="font-medium">Try It</span> — experience the approach yourself
              </li>
              <li>
                <span className="font-medium">Nothing is stored</span>. Nothing is evaluated.
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <Link to="/problem" className="btn-primary">
            Explore the problem
          </Link>
          <Link to="/try-it" className="btn-secondary">
            Try the demo
          </Link>
        </div>
      </section>

      {/* Closing */}
      <section className="surface p-7 md:p-12">
        <div className="max-w-3xl mx-auto space-y-5 text-center">
          <p className="text-neutral-900 font-semibold md:text-[19px]">Hiring shouldn’t feel like theater. And interviews shouldn’t punish reality.</p>
          <div className="my-4 signal-line opacity-70" />
          <p className="text-neutral-900 md:text-[15.5px] md:leading-7 text-center">
            CLEARCUT exists to start a more honest conversation — about how we evaluate people, and what we choose to value.
          </p>
        </div>
      </section>
    </div>
  );
}
