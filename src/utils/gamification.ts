export function tsToMillis(ts: any): number {
  if (!ts) return 0;
  if (typeof ts === "number") return ts;
  if (ts instanceof Date) return ts.getTime();
  if (typeof ts.toMillis === "function") return ts.toMillis();
  if (typeof ts.seconds === "number") return ts.seconds * 1000;
  return 0;
}

export function getCommunityLevel(points: number = 0): number {
  if (!Number.isFinite(points) || points <= 0) return 1;
  return Math.max(1, Math.floor(Math.sqrt(points / 100)) + 1);
}
