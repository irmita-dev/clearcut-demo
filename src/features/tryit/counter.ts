const STORAGE_KEY = "clearcut_tryit_visits";
const DEFAULT_START = 101;

function parseStoredNumber(value: string | null): number | null {
  if (value === null) return null;

  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed)) return null;

  return parsed;
}

export function getTryItVisitCount(): number {
  try {
    const stored = parseStoredNumber(window.localStorage.getItem(STORAGE_KEY));
    if (stored === null) return DEFAULT_START;
    return stored;
  } catch {
    return DEFAULT_START;
  }
}

export function incrementTryItVisitCount(): number {
  const current = getTryItVisitCount();
  const next = current + 1;

  try {
    window.localStorage.setItem(STORAGE_KEY, String(next));
  } catch {
    // I keep the demo functional even when localStorage is unavailable.
  }

  return next;
}

export function resetTryItVisitCountForTestsOnly(): void {
  window.localStorage.removeItem(STORAGE_KEY);
}
