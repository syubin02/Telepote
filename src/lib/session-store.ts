export function recordEntry(id: number) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(`entry_${id}`, Date.now().toString());
}

export function recordExit(id: number) {
  if (typeof window === "undefined") return;
  const entry = sessionStorage.getItem(`entry_${id}`);
  if (entry) {
    const duration = Date.now() - parseInt(entry);
    sessionStorage.setItem(`duration_${id}`, duration.toString());
  }
}

export function getDurations(): Record<number, number> {
  if (typeof window === "undefined") return { 1: 0, 2: 0, 3: 0 };
  return {
    1: parseInt(sessionStorage.getItem("duration_1") || "0"),
    2: parseInt(sessionStorage.getItem("duration_2") || "0"),
    3: parseInt(sessionStorage.getItem("duration_3") || "0"),
  };
}

export function getRecommendedId(): number {
  const d = getDurations();
  return parseInt(
    Object.entries(d).sort(([, a], [, b]) => b - a)[0][0]
  );
}
