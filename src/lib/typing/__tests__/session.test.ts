import { describe, expect, it } from "vitest";
import {
  applyInput,
  buildResult,
  createSessionState,
  getLiveMetrics,
  type SessionOptions,
} from "../session";
import { CHALLENGES } from "@/content/catalog";
import { normalizeInput } from "../segment";

const loose: SessionOptions = { caseSensitive: true, strictMode: false };
const strict: SessionOptions = { caseSensitive: true, strictMode: true };

function typeAll(target: string, values: string[], options = loose) {
  let state = createSessionState(target);
  for (const value of values) {
    state = applyInput(state, value, options).state;
  }
  return state;
}

describe("typing session", () => {
  it("starts on the first inserted grapheme and uses the injected time", () => {
    const initial = createSessionState("abc");
    expect(initial.startedAt).toBeNull();

    const result = applyInput(initial, "a", loose, 12_345);
    expect(result.state.startedAt).toBe(12_345);
    expect(result.state.entries).toBe(1);
    expect(result.state.correctEntries).toBe(1);
  });

  it("counts wrong entry events but not backspace as an entry", () => {
    const wrong = applyInput(createSessionState("abc"), "x", loose, 1_000);
    expect(wrong.state.entries).toBe(1);
    expect(wrong.state.incorrectEntries).toBe(1);

    const corrected = applyInput(wrong.state, "", loose, 1_100);
    expect(corrected.state.entries).toBe(1);
    expect(corrected.state.input).toEqual([]);
    expect(corrected.state.mistakeCounts).toEqual({ 0: 1 });

    const retyped = applyInput(corrected.state, "a", loose, 1_200);
    expect(retyped.state.entries).toBe(2);
    expect(retyped.state.correctEntries).toBe(1);
  });

  it("separates corrected and uncorrected mistakes", () => {
    const corrected = typeAll("ab", ["x", "", "a", "ab"]);
    const correctedMetrics = getLiveMetrics(corrected, 10_000, true);
    expect(correctedMetrics.correctedMistakes).toBe(1);
    expect(correctedMetrics.uncorrectedMistakes).toBe(0);
    expect(correctedMetrics.finalTextAccuracy).toBe(100);

    const uncorrected = typeAll("ab", ["x", "xy"]);
    const uncorrectedMetrics = getLiveMetrics(uncorrected, 10_000, true);
    expect(uncorrectedMetrics.correctedMistakes).toBe(0);
    expect(uncorrectedMetrics.uncorrectedMistakes).toBe(2);
    expect(uncorrectedMetrics.finalTextAccuracy).toBe(0);
  });

  it("completes every challenge text with 100% final-text accuracy", () => {
    // Free practice draws randomly from this list; no entry can produce a
    // text whose typed form cannot match the target.
    for (const challenge of CHALLENGES) {
      const state = createSessionState(challenge.text);
      const applied = applyInput(
        state,
        normalizeInput(challenge.text),
        { caseSensitive: true, strictMode: false },
        1_000,
      );
      expect(applied.blocked).toBe(false);
      expect(applied.state.status).toBe("completed");
      expect(
        getLiveMetrics(applied.state, 1_000, true).finalTextAccuracy,
      ).toBe(100);
    }
  });

  it("normalizes CRLF and Unicode-composed targets", () => {
    const state = createSessionState("a\r\nb");
    expect(state.target).toEqual(["a", "\n", "b"]);
    const applied = applyInput(state, "a\nb", {
      caseSensitive: true,
      strictMode: false,
    });
    expect(applied.state.status).toBe("completed");
  });

  it("blocks deletion in strict mode without changing entries", () => {
    const state = typeAll("abc", ["a", "ab"], strict);
    const blocked = applyInput(state, "a", strict, 2_000);
    expect(blocked.blocked).toBe(true);
    expect(blocked.state).toBe(state);
    expect(blocked.state.entries).toBe(2);
  });

  it("marks completion exactly at the target length", () => {
    const partial = typeAll("abc", ["a", "b"]);
    expect(partial.status).toBe("in_progress");
    const complete = applyInput(partial, "abc", loose, 3_000);
    expect(complete.state.status).toBe("completed");
    expect(complete.state.target).toHaveLength(3);
  });

  it("blocks input beyond the target", () => {
    const state = typeAll("ab", ["a", "b"]);
    const extra = applyInput(state, "abc", loose, 3_000);
    expect(extra.blocked).toBe(true);
    expect(extra.state).toBe(state);
  });

  it("segments Unicode by grapheme cluster", () => {
    const target = "a😀b";
    const state = createSessionState(target);
    expect(state.target).toEqual(["a", "😀", "b"]);
    const complete = typeAll(target, ["a😀b"]);
    expect(complete.status).toBe("completed");
    expect(complete.correctEntries).toBe(3);
  });

  it("supports case-insensitive comparison when requested", () => {
    const insensitive: SessionOptions = {
      caseSensitive: false,
      strictMode: false,
    };
    const state = typeAll("Ab", ["ab"], insensitive);
    expect(state.correctEntries).toBe(2);
    expect(getLiveMetrics(state, 5_000, false).finalTextAccuracy).toBe(100);
  });

  it("builds a result with explicit status, duration and metadata", () => {
    const state = typeAll("abc", ["a", "ab"]);
    const result = buildResult(state, {
      sessionMode: "curriculum",
      challengeSlug: "s01-test",
      challengeTitle: "Test",
      stageId: 1,
      status: "time_expired",
      endedAt: 10_000,
      elapsedMs: 9_000,
      strictMode: false,
      caseSensitive: true,
      id: "fixed-id",
    });
    expect(result.id).toBe("fixed-id");
    expect(result.status).toBe("time_expired");
    expect(result.durationMs).toBe(9_000);
    expect(result.enteredCharacterCount).toBe(2);
    expect(result.finalTextAccuracy).toBeCloseTo(66.67, 1);
  });
});
