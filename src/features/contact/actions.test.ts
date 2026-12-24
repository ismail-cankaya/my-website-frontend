import { beforeEach, describe, expect, it, vi } from "vitest";

import { submitContactForm } from "./actions";
import { deliverContactMessage } from "./deliver";
import { INITIAL_CONTACT_STATE } from "./formState";

vi.mock("./deliver", () => ({ deliverContactMessage: vi.fn(async () => "sent") }));

function createFormData(fields: Record<string, string>): FormData {
  const formData = new FormData();
  for (const [name, value] of Object.entries(fields)) formData.set(name, value);
  return formData;
}

const validFields = {
  name: "Ada Yılmaz",
  email: "ada@example.com",
  subject: "Yeni proje",
  message: "Bir mobil uygulama için görüşmek istiyoruz.",
};

describe("submitContactForm", () => {
  beforeEach(() => {
    vi.mocked(deliverContactMessage).mockClear();
  });

  it("delivers a valid message and clears the form", async () => {
    const state = await submitContactForm(INITIAL_CONTACT_STATE, createFormData(validFields));

    expect(state.status).toBe("success");
    expect(state.values.name).toBe("");
    expect(deliverContactMessage).toHaveBeenCalledWith(validFields, "tr");
  });

  it("keeps what was typed and returns the errors", async () => {
    const fields = { ...validFields, email: "not-an-address" };
    const state = await submitContactForm(INITIAL_CONTACT_STATE, createFormData(fields));

    expect(state).toEqual({ status: "error", values: fields, errors: { email: "emailInvalid" } });
    expect(deliverContactMessage).not.toHaveBeenCalled();
  });

  it("keeps the message when it could not be delivered", async () => {
    vi.mocked(deliverContactMessage).mockResolvedValueOnce("failed");
    const state = await submitContactForm(INITIAL_CONTACT_STATE, createFormData(validFields));

    expect(state).toEqual({ status: "failed", values: validFields, errors: {} });
  });

  it("pretends success for bots but delivers nothing", async () => {
    const fields = { ...validFields, website: "https://spam.example" };
    const state = await submitContactForm(INITIAL_CONTACT_STATE, createFormData(fields));

    expect(state.status).toBe("success");
    expect(deliverContactMessage).not.toHaveBeenCalled();
  });
});
