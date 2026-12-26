import { describe, expect, it } from "vitest";
import { aggregateVerifiedFocusSessions } from "../src/engine/focus_activity";

describe("aggregateVerifiedFocusSessions", () => {
  it("aggregates only server-verified completed sessions by UTC date", () => {
    const result = aggregateVerifiedFocusSessions([
      { state: "completed", duration_seconds: 1500, completed_at: "2026-12-26T10:00:00.000Z" },
      { state: "completed", duration_seconds: 1800, completed_at: "2026-12-26T13:00:00.000Z" },
      { state: "running", duration_seconds: 900, completed_at: null },
      { state: "completed", duration_seconds: 1499, completed_at: "2026-12-27T10:00:00.000Z" },
    ]);
    expect(result).toEqual([
      { date: "2026-12-26", sessions: 2, focusMinutes: 55 },
    ]);
  });

  it("returns an empty series for no verified sessions", () => {
    expect(aggregateVerifiedFocusSessions([])).toEqual([]);
  });
});
