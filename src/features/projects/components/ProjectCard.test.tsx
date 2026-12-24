import { render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";

import type { LocalizedProject } from "../types";
import { ProjectCard } from "./ProjectCard";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => ({ cardAction: "İncele" })[key],
}));

type TestHref = { pathname: string; params: { slug: string } };

// Simplified Link: writes the Turkish address the real one would build.
vi.mock("@/lib/i18n/navigation", () => ({
  Link: ({ href, ...rest }: Omit<ComponentProps<"a">, "href"> & { href: TestHref }) => (
    <a href={`/tr/projeler/${href.params.slug}`} {...rest} />
  ),
}));

const project: LocalizedProject = {
  id: "task-tracker",
  year: 2026,
  technologies: ["Next.js"],
  isFeatured: true,
  order: 1,
  visual: "list",
  image: null,
  links: { repository: "", live: "", download: "" },
  slug: "gorev-takibi",
  slugs: { tr: "gorev-takibi", en: "task-tracker" },
  title: "Görev Takibi",
  category: "Web uygulaması",
  headline: "Ekiplerin bütün işi tek ekranda.",
  summary: "Ekiplerin görevlerini tek ekranda yöneten platform.",
  platform: "Web",
  role: "Geliştirme",
  problem: "",
  solution: "",
  result: "",
  imageAlt: "",
  metrics: [],
};

describe("ProjectCard", () => {
  it("is one link to the project page", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByRole("link")).toHaveAttribute("href", "/tr/projeler/gorev-takibi");
  });

  it("shows the category, title and summary", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByText("Web uygulaması")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Görev Takibi" })).toBeInTheDocument();
    expect(screen.getByText(project.summary)).toBeInTheDocument();
  });

  it("can use a higher heading level on the list page", () => {
    render(<ProjectCard project={project} headingLevel="h2" />);

    expect(screen.getByRole("heading", { level: 2, name: "Görev Takibi" })).toBeInTheDocument();
  });

  it("hides the decorative screen drawing from screen readers", () => {
    const { container } = render(<ProjectCard project={project} />);

    expect(container.querySelector("[aria-hidden='true']")).toBeInTheDocument();
  });
});
