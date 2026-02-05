import type { CandidateAction } from "./types";

export function formatMinute(atMinute: number): string {
  return `T+${atMinute}m`;
}

export function formatCandidateAction(action: CandidateAction): string {
  if (action === "applied") return "Applied";
  if (action === "adapted") return "Adapted";
  if (action === "set_aside") return "Reviewed and Set Aside";
  return "Used for Context Only";
}

export function actionBadgeClass(action: CandidateAction): string {
  if (action === "applied") return "bg-neutral-900 text-white";
  if (action === "adapted") return "bg-neutral-200 text-neutral-900";
  if (action === "set_aside") return "bg-white text-neutral-900 border border-neutral-200";
  return "bg-neutral-50 text-neutral-700 border border-neutral-200";
}
