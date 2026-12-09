import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TypingEngine } from "../TypingEngine";
import type { Preferences } from "@/lib/progress/schema";

const preferences: Preferences = {
  soundEnabled: false,
  caseSensitive: true,
  strictMode: false,
};

function renderEngine(
  options: Partial<React.ComponentProps<typeof TypingEngine>> = {},
) {
  const onResult = vi.fn();
  render(
    <TypingEngine
      targetText="abc"
      mode="curriculum"
      preferences={preferences}
      onResult={onResult}
      backHref="/learn"
      backLabel="Dashboard"
      {...options}
    />,
  );
  return {
    onResult,
    input: screen.getByLabelText(/Typing input/i) as HTMLTextAreaElement,
  };
}

describe("TypingEngine integration", () => {
  it("completes once and reports a result with the shared session shape", () => {
    const { input, onResult } = renderEngine();
    fireEvent.change(input, { target: { value: "abc" } });

    expect(onResult).toHaveBeenCalledTimes(1);
    const result = onResult.mock.calls[0][0];
    expect(result.status).toBe("completed");
    expect(result.targetCharacterCount).toBe(3);
    expect(result.enteredCharacterCount).toBe(3);
    expect(result.finalTextAccuracy).toBe(100);
    expect(screen.getByText("Session complete")).toBeInTheDocument();
  });

  it("does not count a backspace as a new entry and shows the corrected text", () => {
    const { input } = renderEngine({ targetText: "ab" });
    fireEvent.change(input, { target: { value: "x" } });
    fireEvent.change(input, { target: { value: "" } });
    fireEvent.change(input, { target: { value: "a" } });
    expect(input.value).toBe("a");
    expect(screen.getByText(/Corrected/)).toHaveTextContent("Corrected 1");
  });

  it("blocks deletion in strict mode", () => {
    const { input } = renderEngine({
      targetText: "ab",
      preferences: { ...preferences, strictMode: true },
    });
    fireEvent.change(input, { target: { value: "x" } });
    fireEvent.keyDown(input, { key: "Backspace" });
    fireEvent.change(input, { target: { value: "" } });
    expect(input.value).toBe("x");
    expect(
      screen.getByText(/Backspace is disabled while strict mode is on/i),
    ).toBeInTheDocument();
  });

  it("prevents paste from bypassing the session", () => {
    const { input, onResult } = renderEngine();
    fireEvent.paste(input, {
      clipboardData: { getData: () => "abc" },
    });
    expect(onResult).not.toHaveBeenCalled();
    expect(screen.getByText(/Pasting is disabled/i)).toBeInTheDocument();
  });
});
