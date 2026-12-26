export interface VerifiedFocusSession {
  state: string;
  duration_seconds: number;
  completed_at: string | null;
}

export interface DailyFocusAggregate {
  date: string;
  sessions: number;
  focusMinutes: number;
}

/**
 * Convert server-verified TIMEŒ CHAMBER sessions into a daily time series.
 * Only completed records with a valid completion timestamp and at least
 * 25 accumulated minutes are included. This is descriptive aggregation,
 * not a productivity score or causal claim.
 */
export function aggregateVerifiedFocusSessions(
  sessions: VerifiedFocusSession[],
): DailyFocusAggregate[] {
  const daily = new Map<string, { sessions: number; seconds: number }>();

  for (const session of sessions) {
    if (session.state !== "completed" || !session.completed_at) continue;
    if (!Number.isFinite(session.duration_seconds) || session.duration_seconds < 1500) continue;
    const timestamp = Date.parse(session.completed_at);
    if (!Number.isFinite(timestamp)) continue;

    const date = new Date(timestamp).toISOString().slice(0, 10);
    const current = daily.get(date) ?? { sessions: 0, seconds: 0 };
    current.sessions += 1;
    current.seconds += session.duration_seconds;
    daily.set(date, current);
  }

  return [...daily.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, value]) => ({
      date,
      sessions: value.sessions,
      focusMinutes: Math.floor(value.seconds / 60),
    }));
}
