import { afterEach, describe, expect, it, vi } from "vitest";

import { deliverContactMessage } from "./deliver";

vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-forwarded-for": "203.0.113.7" }),
}));

const MESSAGE = {
  name: "Ada",
  email: "ada@example.com",
  subject: "Merhaba",
  message: "Bir proje hakkında yazıyorum.",
};

function answerWith(status: number, body?: object) {
  const answer = new Response(body ? JSON.stringify(body) : null, { status });
  return vi.spyOn(globalThis, "fetch").mockResolvedValue(answer);
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("deliverContactMessage", () => {
  it("sends the message with its language and the visitor's address", async () => {
    const fetchMock = answerWith(204);

    expect(await deliverContactMessage(MESSAGE, "en")).toBe("sent");

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toMatch(/\/api\/v1\/contact$/);
    expect(JSON.parse(String(init?.body))).toEqual({ ...MESSAGE, locale: "en" });
    expect(new Headers(init?.headers).get("X-Forwarded-For")).toBe("203.0.113.7");
  });

  it("tells a visitor over the limit apart from a failure", async () => {
    answerWith(429, { error: { code: "TOO_MANY_REQUESTS", message: "Later" } });
    expect(await deliverContactMessage(MESSAGE, "tr")).toBe("tooMany");

    answerWith(500, { error: { code: "INTERNAL", message: "Oops" } });
    expect(await deliverContactMessage(MESSAGE, "tr")).toBe("failed");
  });
});
