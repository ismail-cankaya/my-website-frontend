import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ProjectLinks } from "./ProjectLinks";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/lib/i18n/navigation", () => ({ Link: () => null }));

describe("ProjectLinks", () => {
  it("shows only the links that are filled in, the running site first", () => {
    const links = { repository: "https://github.com/a/b", live: "https://b.dev", download: "" };
    render(<ProjectLinks links={links} />);

    const shown = screen.getAllByRole("link");
    expect(shown.map((link) => link.getAttribute("href"))).toEqual([links.live, links.repository]);
  });

  it("shows nothing for a project without links", () => {
    const { container } = render(
      <ProjectLinks links={{ repository: "", live: "", download: "" }} />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
