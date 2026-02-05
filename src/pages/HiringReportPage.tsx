import { Link } from "react-router-dom";

type ReportSection = {
  title: string;
  description: string;
  bullets?: string[];
};

const reportSections: ReportSection[] = [
  {
    title: "Technical Outcome (Snapshot)",
    description:
      "A concise overview of what was implemented, what was intentionally deferred, and how scope was managed under time constraints.",
    bullets: ["What was implemented", "What was intentionally deferred", "How scope was managed under the timebox"],
  },
  {
    title: "Decision-Making Signals",
    description:
      "Highlights explicit trade-offs, awareness of production risk, prioritization under pressure, and alignment with real-world constraints.",
    bullets: ["Explicit trade-offs", "Awareness of production risk", "Prioritization under pressure", "Alignment with real-world constraints"],
  },
  {
    title: "AI Usage Summary",
    description:
      "Focuses on patterns rather than prompt count. It shows when AI was used to explore options, how suggestions were adapted, and when recommendations were consciously set aside.",
    bullets: ["When AI was used to explore options", "How suggestions were adapted", "When recommendations were consciously set aside"],
  },
  {
    title: "Communication & Clarity",
    description:
      "Captures how assumptions were stated, how limitations were explained, and how intent was communicated — often more valuable than technical perfection.",
    bullets: ["Assumptions stated explicitly", "Limitations explained clearly", "Intent communicated for future work"],
  },
];

function ReportSectionBlock({ section }: { section: ReportSection }) {
  return (
    <div className="panel-soft p-7">
      <div className="space-y-2">
        <div className="label">{section.title}</div>
        <p className="text-neutral-800 md:text-[15.5px] md:leading-7">{section.description}</p>
      </div>

      {section.bullets ? (
        <>
          <div className="my-5 hairline" />
          <ul className="pl-5 space-y-2 list-disc text-neutral-700">
            {section.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}

export function HiringReportPage() {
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
                CLEARCUT (DEMO) · Hiring Report
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight md:text-6xl md:leading-[1.02]">Hiring Report</h1>
                <p className="max-w-3xl text-neutral-900 md:text-[17.5px] text-balance">
                  A clearer signal, without adding more work.
                </p>
                <div className="signal-line opacity-85" />
              </div>

              <p className="max-w-2xl text-neutral-700 md:text-[15.5px] md:leading-7">
                This is not a scorecard. And it is not an automated decision. It is a structured summary of how someone
                approached a realistic task — captured in a way that is comparable, explainable, and human.
              </p>
            </div>

            <div className="md:col-span-5">
              <aside className="p-6 panel-soft md:p-7">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="label">What this report represents</div>
                    <p className="text-neutral-800 md:text-[15.5px] md:leading-7">
                      A consistent, readable record of scope, decisions, and tool usage — so hiring discussions don’t depend on memory.
                    </p>
                  </div>

                  <div className="hairline" />

                  <div className="space-y-1">
                    <div className="label">What it avoids</div>
                    <p className="text-neutral-800 md:text-[15.5px] md:leading-7">
                      Rankings, “gotcha” grading, and false precision. The goal is shared evidence.
                    </p>
                  </div>
                </div>

                <div className="mt-6 quote">
                  <p className="text-neutral-900 font-semibold md:text-[15.5px] text-center">
                    Comparable without ranking. Informative without judgment.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </header>

      {/* Why this exists */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">Why this exists</h2>
        </div>

        <div className="panel p-7 md:p-10">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            <div className="space-y-3 md:col-span-5">
              <p className="text-neutral-900 md:text-[17.5px] font-semibold">
                Traditional interviews rarely capture what actually matters in real work.
              </p>
              <div className="signal-line opacity-55" />
            </div>

            <div className="space-y-5 md:col-span-7">
              <p className="text-neutral-700 md:text-[15.5px] md:leading-7">
                Traditional interviews rarely capture why an approach was chosen, which risks were acknowledged, what was
                consciously left out, or how tools like AI influenced decisions. Hiring discussions often rely on intuition and
                memory rather than concrete, shared evidence.
              </p>

              <div className="quote">
                <p className="text-neutral-900 font-semibold md:text-[15.5px] text-center">
                  The report exists to turn “impressions” into something explainable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What this report makes visible */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">What this report makes visible</h2>
        </div>

        <div className="panel p-7 md:p-10 space-y-7">
          <div className="grid gap-4 md:grid-cols-2">
            {reportSections.map((section) => (
              <ReportSectionBlock key={section.title} section={section} />
            ))}
          </div>

          <div className="callout">
            <p className="text-neutral-900 font-semibold md:text-[19.5px] text-center">
              Same task. Same constraints. A clearer signal to discuss.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">Who this helps — and why</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-6 panel p-7 md:p-10">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold tracking-tight">Why this helps companies</h3>
              <div className="signal-line opacity-55" />
            </div>

            <ul className="pl-5 space-y-2 list-disc text-neutral-700">
              <li>Fewer false positives</li>
              <li>Fewer expensive mis-hires</li>
              <li>Less time spent debating vague impressions</li>
              <li>More confidence in hiring decisions</li>
            </ul>

            <div className="quote">
              <p className="text-neutral-900 font-semibold md:text-[15.5px] text-center">
                Hiring becomes more predictable — and less emotionally draining for the team.
              </p>
            </div>
          </div>

          <div className="space-y-6 panel p-7 md:p-10">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold tracking-tight">Why this helps candidates</h3>
              <div className="signal-line opacity-55" />
            </div>

            <ul className="pl-5 space-y-2 list-disc text-neutral-700">
              <li>Values reasoning over performance</li>
              <li>Allows incomplete solutions when justified</li>
              <li>Treats AI as a legitimate tool</li>
              <li>Reduces the feeling of arbitrary rejection</li>
            </ul>

            <div className="quote">
              <p className="text-neutral-900 font-semibold md:text-[15.5px] text-center">
                It creates space to show real experience — not just interview skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fairness by design */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="dot" />
          <h2 className="section-title">Fairness by design</h2>
        </div>

        <div className="space-y-6 panel p-7 md:p-10">
          <div className="panel-soft p-7">
            <p className="text-neutral-700 md:text-[15.5px] md:leading-7">
              This report is designed to be comparable without ranking, informative without judgment, and structured without
              being rigid. It supports human decision-making. It does not replace it.
            </p>
          </div>

          <div className="quote">
            <p className="text-neutral-900 font-semibold md:text-[19.5px] text-center">
              Better hiring doesn’t require harsher filters. It requires clearer signals.
            </p>
          </div>
        </div>
      </section>

      {/* Final statement + CTA */}
      <section className="surface p-7 md:p-12">
        <div className="max-w-3xl mx-auto space-y-5 text-center">
          <p className="text-neutral-900 font-semibold md:text-[19px]">
            Better hiring doesn’t require harsher filters.
            <br />
            It requires clearer signals.
          </p>

          <div className="signal-line opacity-70" />

          <p className="text-neutral-700 md:text-[15.5px] md:leading-7">
            CLEARCUT demonstrates how visibility, context, and modern workflows can lead to better outcomes — for everyone involved.
          </p>

          <div className="pt-2">
            <Link to="/try-it" className="btn-primary">
              Experience the approach
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
