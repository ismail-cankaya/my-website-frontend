import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "@/lib/api-client";

import { uploadFile } from "../browserApi";
import { MAX_UPLOAD_BYTES } from "../types";
import { ImageField } from "./ImageField";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("../browserApi", () => ({ uploadFile: vi.fn() }));

const uploadMock = vi.mocked(uploadFile);
const IMAGE = { id: "a1", width: 1600, height: 900 };

function pngFile(size = 10) {
  const file = new File(["x"], "ekran.png", { type: "image/png" });
  Object.defineProperty(file, "size", { value: size });
  return file;
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("ImageField", () => {
  it("uploads the chosen file and reports its id and size", async () => {
    uploadMock.mockResolvedValue({
      ...IMAGE,
      kind: "IMAGE",
      name: "ekran.png",
      byteSize: 10,
      createdAt: "2026-12-24T10:00:00.000Z",
    });
    const onChange = vi.fn();
    render(<ImageField label="Görsel" value={null} onChange={onChange} />);

    await userEvent.upload(screen.getByLabelText("chooseImage"), pngFile());

    expect(onChange).toHaveBeenCalledWith(IMAGE);
  });

  it("refuses a file over the limit without sending it", async () => {
    render(<ImageField label="Görsel" value={null} onChange={vi.fn()} />);

    await userEvent.upload(screen.getByLabelText("chooseImage"), pngFile(MAX_UPLOAD_BYTES + 1));

    expect(uploadMock).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("errors.tooLarge");
  });

  it("says why an upload failed and keeps the current picture", async () => {
    uploadMock.mockRejectedValue(
      new ApiError({ status: 400, code: "VALIDATION_ERROR", message: "Unreadable" }),
    );
    const onChange = vi.fn();
    render(<ImageField label="Görsel" value={IMAGE} onChange={onChange} />);

    await userEvent.upload(screen.getByLabelText("replaceImage"), pngFile());

    expect(screen.getByRole("alert")).toHaveTextContent("errors.unreadable");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("takes the picture out of the content", async () => {
    const onChange = vi.fn();
    render(<ImageField label="Görsel" value={IMAGE} onChange={onChange} />);

    await userEvent.click(screen.getByRole("button", { name: "removeImage" }));

    expect(onChange).toHaveBeenCalledWith(null);
  });
});
