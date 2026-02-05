import type { Approach } from "./types";

export const approaches: Approach[] = [
  {
    id: "implementation_driven",
    label: "Implementation-Driven Approach",
    description:
      "Uses AI primarily to move forward quickly, leaning toward direct implementation and minimizing time spent on exploratory trade-offs.",
    entries: [
      {
        id: "imp-01",
        atMinute: 6,
        prompt: "What's the simplest way to add a user status to an existing REST API?",
        responseSummary: "Add a status column on the user record and expose it via existing endpoints or a small new endpoint.",
        action: "applied",
        observedSignal: "Optimizes for speed and shipping a minimal change with low coordination overhead."
      },
      {
        id: "imp-02",
        atMinute: 18,
        prompt: "How do I implement optimistic locking for concurrent updates in a relational DB?",
        responseSummary: "Use a version column and reject updates when the version mismatches; retry on conflict.",
        action: "context_only",
        observedSignal: "Acknowledges concurrency as a risk but keeps scope tight under the timebox."
      },
      {
        id: "imp-03",
        atMinute: 31,
        prompt: "Should I store historical status changes or only the latest value?",
        responseSummary: "Depends on product needs; default to latest value unless history is required for analytics or audits.",
        action: "set_aside",
        observedSignal: "Defers uncertain requirements instead of overbuilding without explicit value."
      }
    ]
  },
  {
    id: "balanced_problem_solving",
    label: "Balanced Problem-Solving Approach",
    description:
      "Uses AI to explore alternatives and validate assumptions, then implements a pragmatic baseline with explicit follow-ups.",
    entries: [
      {
        id: "bal-01",
        atMinute: 5,
        prompt: "List 2–3 viable designs for user status with trade-offs (latest only vs history).",
        responseSummary: "Options: status on user row, separate status table (latest row), or history table with current pointer; each has trade-offs.",
        action: "adapted",
        observedSignal: "Explores alternatives early, then chooses a path with an explicit trade-off narrative."
      },
      {
        id: "bal-02",
        atMinute: 20,
        prompt: "If I use a separate table for status history, how do I query the current status efficiently?",
        responseSummary: "Store a current_status column on user, or maintain a latest_status table with an index; consider write/read patterns.",
        action: "adapted",
        observedSignal: "Balances read performance with implementation complexity; shapes design around access patterns."
      },
      {
        id: "bal-03",
        atMinute: 42,
        prompt: "What are the main failure modes with frequent status updates in production?",
        responseSummary: "Concurrency conflicts, write amplification, stale caches, and partial deployments; mitigate with idempotency and clear API semantics.",
        action: "context_only",
        observedSignal: "Identifies operational risk and communicates mitigation options without expanding scope beyond the timebox."
      }
    ]
  },
  {
    id: "decision_led",
    label: "Decision-Led Engineering Approach",
    description:
      "Uses AI to pressure-test decisions and clarify constraints, prioritizing explicit assumptions, risk framing, and long-term maintainability.",
    entries: [
      {
        id: "dec-01",
        atMinute: 4,
        prompt: "Given incomplete requirements, what questions should I ask and what assumptions are reasonable to state?",
        responseSummary: "Ask about history/audit needs, expected update frequency, downstream dependencies, and read paths; propose defaults explicitly.",
        action: "applied",
        observedSignal: "Makes assumptions first-class and creates shared clarity before committing to implementation."
      },
      {
        id: "dec-02",
        atMinute: 16,
        prompt: "Compare: status column on user vs separate status entity. Include backward compatibility risks.",
        responseSummary: "Column is simplest but couples change to user schema; separate entity isolates change and can support history; each impacts migrations and consumers.",
        action: "adapted",
        observedSignal: "Frames choice as a trade-off with compatibility and rollout risk, not just schema preference."
      },
      {
        id: "dec-03",
        atMinute: 37,
        prompt: "Propose an API contract for status updates that supports idempotency and safe retries.",
        responseSummary: "Use PUT with full desired status, consider request id for idempotency, return current status and version, document conflict behavior.",
        action: "adapted",
        observedSignal: "Uses AI to strengthen API clarity and operational safety rather than to generate code."
      }
    ]
  }
];
