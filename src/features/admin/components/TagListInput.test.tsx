import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";

import { TagListInput } from "./TagListInput";

function Harness({ initial = [], max = 20 }: { initial?: string[]; max?: number }) {
  const [value, setValue] = useState(initial);
  return (
    <TagListInput
      label="technologies"
      value={value}
      onChange={setValue}
      max={max}
      maxLength={50}
      hint="hint"
      fullHint="full"
      removeLabel={(name) => `removeTechnology:${name}`}
    />
  );
}

describe("TagListInput", () => {
  it("adds a technology with Enter", async () => {
    render(<Harness />);

    await userEvent.type(screen.getByLabelText("technologies"), "Next.js{Enter}");

    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByLabelText("technologies")).toHaveValue("");
  });

  it("adds with a comma and ignores the same name twice", async () => {
    render(<Harness initial={["PostgreSQL"]} />);

    await userEvent.type(screen.getByLabelText("technologies"), "postgresql,");

    expect(screen.getAllByRole("listitem")).toHaveLength(1);
  });

  it("removes a technology", async () => {
    render(<Harness initial={["Next.js", "Express"]} />);

    await userEvent.click(screen.getByRole("button", { name: "removeTechnology:Express" }));

    expect(screen.queryByText("Express")).not.toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
  });

  it("stops at the limit and says so", async () => {
    render(<Harness initial={["Next.js"]} max={2} />);

    await userEvent.type(screen.getByLabelText("technologies"), "Express{Enter}");

    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByLabelText("technologies")).toBeDisabled();
    expect(screen.getByText("full")).toBeInTheDocument();
  });
});
