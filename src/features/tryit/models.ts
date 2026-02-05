export type SuggestionDecision = "apply" | "adapt" | "set_aside";

export type TryItState = {
  step: 0 | 1 | 2 | 3 | 4;
  decisions: {
    suggestion1?: SuggestionDecision;
    suggestion2?: SuggestionDecision;
    suggestion3?: SuggestionDecision;
  };
  reflections: {
    keptSimple: string;
    knownRisks: string;
    revisitLater: string;
  };
};
