import { describe, expect, it } from "vitest";

import { validateContactForm } from "./schema";

const validValues = {
  name: "Ada Yılmaz",
  email: "ada@example.com",
  subject: "Yeni proje",
  message: "Bir mobil uygulama için görüşmek istiyoruz.",
};

describe("validateContactForm", () => {
  it("accepts a complete message and trims spaces", () => {
    const result = validateContactForm({ ...validValues, email: "  ada@example.com " });

    expect(result).toEqual({
      success: true,
      data: { ...validValues, email: "ada@example.com" },
    });
  });

  it("reports one translation key per wrong field", () => {
    const result = validateContactForm({ name: " ", email: "ada@", subject: "", message: "Kısa" });

    expect(result).toEqual({
      success: false,
      errors: {
        name: "nameRequired",
        email: "emailInvalid",
        subject: "subjectRequired",
        message: "messageTooShort",
      },
    });
  });

  it("rejects text that is too long", () => {
    const result = validateContactForm({ ...validValues, name: "a".repeat(101) });

    expect(result).toEqual({ success: false, errors: { name: "tooLong" } });
  });
});
