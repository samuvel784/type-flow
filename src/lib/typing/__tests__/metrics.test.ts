import { describe, expect, it } from "vitest";
import {
  compareGraphemes,
  finalTextAccuracy,
  grossWpm,
  keystrokeAccuracy,
  netWpm,
  weightedAverageWpm,
} from "../metrics";

describe("typing metrics", () => {
  it("calculates gross WPM with the standard five-character word", () => {
    expect(grossWpm(250, 60_000)).toBe(50);
    expect(grossWpm(250, 120_000)).toBe(25);
  });

  it("returns zero when there is no meaningful elapsed time", () => {
    expect(grossWpm(0, 1_000)).toBe(0);
    expect(grossWpm(100, 0)).toBe(0);
    expect(netWpm(0, 1_000)).toBe(0);
  });

  it("calculates net WPM from correct entry events", () => {
    expect(netWpm(200, 60_000)).toBe(40);
  });

  it("treats empty keystroke accuracy and empty text as 0%", () => {
    expect(keystrokeAccuracy(0, 0)).toBe(0);
    expect(finalTextAccuracy(0, 0)).toBe(0);
  });

  it("calculates keystroke and final-text accuracy independently", () => {
    expect(keystrokeAccuracy(9, 10)).toBe(90);
    expect(finalTextAccuracy(10, 10)).toBe(100);
  });

  it("honours case sensitivity", () => {
    expect(compareGraphemes("a", "a", true)).toBe(true);
    expect(compareGraphemes("A", "a", true)).toBe(false);
    expect(compareGraphemes("A", "a", false)).toBe(true);
  });

  it("weights average WPM by duration, not session count", () => {
    const average = weightedAverageWpm([
      { netWpm: 20, durationMs: 60_000 },
      { netWpm: 60, durationMs: 180_000 },
    ]);
    expect(average).toBeCloseTo(50, 5);
  });
});
