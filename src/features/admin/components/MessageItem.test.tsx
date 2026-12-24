import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { deleteMessage, markMessage } from "../browserApi";
import type { AdminMessage } from "../types";
import { MessageItem } from "./MessageItem";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/lib/i18n/navigation", () => ({ Link: () => null }));
const router = { refresh: vi.fn() };
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("../browserApi", () => ({ markMessage: vi.fn(), deleteMessage: vi.fn() }));

const NOW = "2026-12-24T12:00:00.000Z";
const MESSAGE: AdminMessage = {
  id: "m1",
  name: "Ada",
  email: "ada@example.com",
  subject: "Yeni proje",
  message: "Bir proje hakkında yazıyorum.",
  locale: "tr",
  isRead: false,
  createdAt: "2026-12-24T10:00:00.000Z",
};

// jsdom does not fire "toggle" by itself.
function open(container: HTMLElement) {
  const details = container.querySelector("details")!;
  details.open = true;
  fireEvent(details, new Event("toggle"));
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("MessageItem", () => {
  it("marks an unread message as read when it is opened", async () => {
    const { container } = render(<MessageItem message={MESSAGE} now={NOW} />);
    open(container);

    await waitFor(() => expect(markMessage).toHaveBeenCalledWith("m1", true));
    expect(router.refresh).toHaveBeenCalled();
    expect(screen.queryByText("unreadPrefix")).not.toBeInTheDocument();
  });

  it("answers the visitor by e-mail", () => {
    render(<MessageItem message={MESSAGE} now={NOW} />);

    const link = screen.getByText("reply");
    expect(link).toHaveAttribute("href", "mailto:ada@example.com?subject=Re%3A%20Yeni%20proje");
  });

  it("deletes only after a confirmation, and says so when it fails", async () => {
    vi.mocked(deleteMessage).mockRejectedValue(new Error("offline"));
    const { container } = render(<MessageItem message={{ ...MESSAGE, isRead: true }} now={NOW} />);
    open(container);

    await userEvent.click(screen.getByText("delete"));
    expect(deleteMessage).not.toHaveBeenCalled();
    await userEvent.click(
      within(screen.getByRole("dialog")).getByRole("button", { name: "delete" }),
    );

    expect(deleteMessage).toHaveBeenCalledWith("m1");
    expect(await screen.findByRole("alert")).toHaveTextContent("failed");
  });
});
