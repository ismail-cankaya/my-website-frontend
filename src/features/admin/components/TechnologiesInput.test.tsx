import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { TechnologiesInput } from "./TechnologiesInput";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: Record<string, string>) =>
    values?.name ? `${key}:${values.name}` : key,
}));

function Harness({ initial = [] }: { initial?: string[] }) {
  const [value, setValue] = useState(initial);
  return <TechnologiesInput value={value} onChange={setValue} />;
}

describe("TechnologiesInput", () => {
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
});
