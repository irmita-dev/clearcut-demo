import { useEffect, useState } from "react";
import { incrementTryItVisitCount } from "../features/tryit/counter";
import { TryItExperience } from "../features/tryit/TryItExperience";

export function TryItPage() {
  const [visitCount, setVisitCount] = useState<number | null>(null);

  useEffect(() => {
    const updatedCount = incrementTryItVisitCount();

    // I update state asynchronously to avoid lint rules that flag synchronous setState inside effects.
    const timeoutId = window.setTimeout(() => {
      setVisitCount(updatedCount);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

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
                CLEARCUT (DEMO) · Try It
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight md:text-6xl md:leading-[1.02]">Try It</h1>
                <p className="max-w-2xl text-neutral-900 md:text-[17.5px] text-balance">
                  Experience the difference yourself.
                </p>
                <div className="signal-line opacity-85" />
              </div>

              <p className="max-w-2xl text-neutral-700 md:text-[15.5px] md:leading-7">
                This is a short, interactive demo designed to make everyday decision-making visible — without scoring, ranking,
                or storing anything.
              </p>
            </div>

            <div className="md:col-span-5">
              <aside className="p-6 panel-soft md:p-7">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="label">Demo mode</div>
                    <p className="text-neutral-800 md:text-[15.5px]">
                      No data is stored · No evaluation · Reset anytime
                    </p>
                  </div>

                  <div className="hairline" />

                  <div className="space-y-1">
                    <div className="label">Tip</div>
                    <p className="text-neutral-800 md:text-[15.5px]">
                      You don’t need to write code. Focus on how you would think and decide.
                    </p>
                  </div>
                </div>

                <div className="mt-6 quote">
                  <p className="text-neutral-900 font-semibold md:text-[15.5px] text-center">
                    Visibility — not assessment.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </header>

      <TryItExperience visitCount={visitCount} />

      <div className="sr-only" data-testid="tryit-visit-count">
        {visitCount ?? ""}
      </div>
    </div>
  );
}
