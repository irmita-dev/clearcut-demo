export type CandidateAction = "applied" | "adapted" | "set_aside" | "context_only";

export type ApproachId = "implementation_driven" | "balanced_problem_solving" | "decision_led";

export type AiLogEntry = {
  id: string;
  atMinute: number;
  prompt: string;
  responseSummary: string;
  action: CandidateAction;
  observedSignal: string;
};

export type Approach = {
  id: ApproachId;
  label: string;
  description: string;
  entries: AiLogEntry[];
};
