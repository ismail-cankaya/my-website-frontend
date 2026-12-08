import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { CountUp } from "./CountUp";

// The visitor asked the system for reduced motion, and the number is on screen.
vi.mock("motion/react", () => ({
  animate: vi.fn(),
  useInView: () => true,
  useReducedMotion: () => true,
}));

describe("CountUp", () => {
  it("shows the final number at once when motion is reduced", async () => {
    const { animate } = await import("motion/react");

    render(<CountUp value={99.9} locale="tr" format="percent" decimals={1} />);

    expect(screen.getAllByText("%99,9")).toHaveLength(2);
    expect(animate).not.toHaveBeenCalled();
  });

  it("hides the moving number from screen readers", () => {
    const { container } = render(<CountUp value={48} locale="en" />);

    const [visibleNumber, readableNumber] = container.querySelectorAll("span span");
    expect(visibleNumber).toHaveAttribute("aria-hidden", "true");
    expect(readableNumber).toHaveClass("visually-hidden");
    expect(readableNumber).toHaveTextContent("48");
  });
});
