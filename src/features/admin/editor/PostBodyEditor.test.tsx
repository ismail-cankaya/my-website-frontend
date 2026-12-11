import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import type { PostBody } from "@/features/posts/types";

import { PostBodyEditor } from "./PostBodyEditor";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

function body(text: string): PostBody {
  return { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text }] }] };
}

function renderEditor(props: { value?: PostBody; error?: string } = {}) {
  const onChange = vi.fn();
  const view = render(
    <PostBodyEditor
      label="Gövde"
      locale="tr"
      value={props.value ?? body("İlk metin")}
      onChange={onChange}
      error={props.error}
    />,
  );
  return { ...view, onChange };
}

async function textbox() {
  return screen.findByRole("textbox", { name: "Gövde" });
}

describe("PostBodyEditor", () => {
  it("shows the body in a labelled text box with its toolbar", async () => {
    renderEditor();

    expect(await textbox()).toHaveTextContent("İlk metin");
    expect(screen.getByRole("toolbar", { name: "toolbar.label" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "bold" })).toHaveAttribute("aria-pressed", "false");
  });

  it("ties an error to the text box", async () => {
    renderEditor({ error: "Yayınlamak için gerekli." });

    const box = await textbox();
    await waitFor(() => expect(box).toHaveAttribute("aria-invalid", "true"));
    expect(box).toHaveAccessibleDescription("Yayınlamak için gerekli.");
  });

  it("takes a body the form changed on its own (discarded changes)", async () => {
    const { rerender, onChange } = renderEditor();
    await textbox();

    rerender(
      <PostBodyEditor
        label="Gövde"
        locale="tr"
        value={body("Yayındaki metin")}
        onChange={onChange}
      />,
    );

    await waitFor(async () => expect(await textbox()).toHaveTextContent("Yayındaki metin"));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("refuses a link address that is not allowed and keeps the form open", async () => {
    renderEditor();
    await textbox();

    await userEvent.click(screen.getByRole("button", { name: "link" }));
    const address = screen.getByRole("textbox", { name: "address" });
    await userEvent.type(address, "javascript:alert(1){Enter}");

    expect(screen.getByText("invalid")).toBeInTheDocument();
    expect(address).toHaveAttribute("aria-invalid", "true");

    await act(async () => {
      await userEvent.keyboard("{Escape}");
    });
    expect(screen.queryByRole("textbox", { name: "address" })).not.toBeInTheDocument();
  });

  it("moves between toolbar controls with the arrow keys", async () => {
    renderEditor();
    await textbox();
    const styleMenu = screen.getByRole("combobox", { name: "blockStyle" });

    await userEvent.tab();
    expect(styleMenu).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("button", { name: "bold" })).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(screen.getByRole("button", { name: "redo" })).toHaveFocus();
  });
});
