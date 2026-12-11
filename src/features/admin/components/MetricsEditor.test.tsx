import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import type { ProjectDraftMetric } from "../types";
import { MetricsEditor } from "./MetricsEditor";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

let latest: ProjectDraftMetric[] = [];

function Harness() {
  const [metrics, setMetrics] = useState<ProjectDraftMetric[]>([]);
  return (
    <MetricsEditor
      metrics={metrics}
      onChange={(next) => {
        latest = next;
        setMetrics(next);
      }}
    />
  );
}

describe("MetricsEditor", () => {
  it("stops adding at six metrics", async () => {
    render(<Harness />);
    const addButton = screen.getByRole("button", { name: "addMetric" });

    for (let index = 0; index < 6; index++) await userEvent.click(addButton);

    expect(screen.getAllByRole("group")).toHaveLength(6);
    expect(addButton).toBeDisabled();
  });

  it("accepts a Turkish decimal comma and stores a number", async () => {
    render(<Harness />);
    await userEvent.click(screen.getByRole("button", { name: "addMetric" }));

    await userEvent.type(screen.getByLabelText("metricValue"), "42,5");

    expect(screen.getByLabelText("metricValue")).toHaveValue("42,5");
    expect(latest[0].value).toBe(42.5);
  });

  it("stores null when the value is cleared", async () => {
    render(<Harness />);
    await userEvent.click(screen.getByRole("button", { name: "addMetric" }));
    await userEvent.type(screen.getByLabelText("metricValue"), "7");

    await userEvent.clear(screen.getByLabelText("metricValue"));

    expect(latest[0].value).toBeNull();
  });
});
