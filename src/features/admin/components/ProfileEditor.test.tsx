import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "@/lib/api-client";

import { refreshSiteContent, saveProfile } from "../browserApi";
import type { AdminProfile, AdminProfileContent } from "../types";
import { ProfileEditor } from "./ProfileEditor";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/lib/i18n/navigation", () => ({ Link: () => null }));
const router = { push: vi.fn(), refresh: vi.fn(), bfcacheId: "visit-1" };
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("../browserApi", () => ({
  saveProfile: vi.fn(),
  refreshSiteContent: vi.fn(async () => undefined),
  uploadFile: vi.fn(),
}));

const saveMock = vi.mocked(saveProfile);

function emptyProfile(): AdminProfile {
  const translation = { headline: "", location: "", bio: "", photoAlt: "", cv: null };
  return {
    version: 0,
    updatedAt: null,
    content: {
      photo: null,
      email: "",
      links: { github: "", linkedin: "", x: "" },
      skills: [],
      timeline: [],
      translations: { tr: translation, en: translation },
    },
  };
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("ProfileEditor", () => {
  it("saves both languages and the timeline, then refreshes the site", async () => {
    saveMock.mockImplementation(async ({ content }: { content: AdminProfileContent }) => ({
      ...emptyProfile(),
      version: 1,
      content,
    }));
    render(<ProfileEditor profile={emptyProfile()} />);

    await userEvent.type(screen.getByLabelText("fields.headline"), "Geliştirici");
    await userEvent.click(screen.getByRole("tab", { name: "en" }));
    await userEvent.type(screen.getByLabelText("fields.headline"), "Developer");
    await userEvent.click(screen.getByRole("button", { name: "addEntry" }));
    await userEvent.type(screen.getByLabelText("entryFields.startYear"), "2023");
    await userEvent.click(screen.getByRole("button", { name: "actions.save" }));

    const [{ version, content }] = saveMock.mock.calls[0];
    expect(version).toBe(0);
    expect(content.translations.tr.headline).toBe("Geliştirici");
    expect(content.translations.en.headline).toBe("Developer");
    expect(content.timeline[0]).toMatchObject({ startYear: 2023, endYear: null });
    expect(refreshSiteContent).toHaveBeenCalledWith("profile");
    expect(screen.getByRole("status")).toHaveTextContent("profile.saved");
  });

  it("marks the wrong field and keeps what was typed", async () => {
    saveMock.mockRejectedValue(
      new ApiError({
        status: 400,
        code: "VALIDATION_ERROR",
        message: "Invalid",
        details: [{ path: "content.links.github", message: "Use a full address" }],
      }),
    );
    render(<ProfileEditor profile={emptyProfile()} />);

    await userEvent.type(screen.getByLabelText("accounts.github"), "github.com/a");
    await userEvent.click(screen.getByRole("button", { name: "actions.save" }));

    expect(screen.getByRole("alert")).toHaveTextContent("profile.notReady");
    expect(screen.getByLabelText("accounts.github")).toHaveAccessibleDescription("errors.invalid");
    expect(screen.getByLabelText("accounts.github")).toHaveValue("github.com/a");
  });
});
