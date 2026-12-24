import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContentVisual } from "./ContentVisual";

const IMAGE = { id: "a1", width: 1600, height: 900 };

describe("ContentVisual", () => {
  it("shows the uploaded picture with its description and size", () => {
    render(<ContentVisual image={IMAGE} alt="Panel ekranı" drawing="list" />);

    const picture = screen.getByRole("img", { name: "Panel ekranı" });
    expect(picture).toHaveAttribute("src", "/api/v1/media/a1.webp");
    expect(picture).toHaveAttribute("width", "1600");
    expect(picture).toHaveAttribute("loading", "lazy");
  });

  it("shows the drawing when there is no picture", () => {
    const { container } = render(<ContentVisual image={null} drawing="list" />);

    expect(container.querySelector("img")).toBeNull();
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });
});
