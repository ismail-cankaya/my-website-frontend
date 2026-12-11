import { afterEach, describe, expect, it, vi } from "vitest";

import { ApiError, getApiUrl, requestJson, requestPage } from "./api-client";

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function stubFetch(response: Response | Error) {
  const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(async () => {
    if (response instanceof Error) throw response;
    return response;
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

async function catchError(promise: Promise<unknown>): Promise<ApiError> {
  try {
    await promise;
  } catch (error) {
    if (error instanceof ApiError) return error;
    throw error;
  }
  throw new Error("Expected the request to fail");
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("requestJson", () => {
  it("returns the data of a successful response", async () => {
    stubFetch(jsonResponse(200, { data: { id: "a" } }));

    await expect(requestJson("/api/v1/x")).resolves.toEqual({ id: "a" });
  });

  it("returns undefined for 204", async () => {
    stubFetch(new Response(null, { status: 204 }));

    await expect(requestJson("/api/v1/x", { method: "DELETE" })).resolves.toBeUndefined();
  });

  it("throws an ApiError with code and details", async () => {
    const details = [{ path: "translations.en.slug", message: "Taken" }];
    stubFetch(jsonResponse(409, { error: { code: "SLUG_TAKEN", message: "Taken", details } }));

    const error = await catchError(requestJson("/api/v1/x"));

    expect(error.status).toBe(409);
    expect(error.code).toBe("SLUG_TAKEN");
    expect(error.details).toEqual(details);
  });

  it("throws UNKNOWN for a body that is not JSON", async () => {
    stubFetch(new Response("Internal Server Error", { status: 500 }));

    const error = await catchError(requestJson("/api/v1/x"));

    expect(error.status).toBe(500);
    expect(error.code).toBe("UNKNOWN");
    expect(error.details).toEqual([]);
  });

  it("throws NETWORK_ERROR when fetch fails", async () => {
    stubFetch(new TypeError("Failed to fetch"));

    const error = await catchError(requestJson("/api/v1/x"));

    expect(error.status).toBe(0);
    expect(error.code).toBe("NETWORK_ERROR");
  });

  it("sends JSON with a content type when there is a body", async () => {
    const fetchMock = stubFetch(jsonResponse(200, { data: null }));

    await requestJson("/api/v1/x", { method: "POST", body: JSON.stringify({ a: 1 }) });

    const init = fetchMock.mock.calls[0][1] ?? {};
    expect(new Headers(init.headers).get("Content-Type")).toBe("application/json");
    expect(init.cache).toBe("no-store");
  });
});

describe("requestPage", () => {
  it("returns the items and the page details", async () => {
    const meta = { page: 2, pageSize: 20, total: 41 };
    stubFetch(jsonResponse(200, { data: [{ id: "a" }], meta }));

    await expect(requestPage("http://api.test/items?page=2")).resolves.toEqual({
      data: [{ id: "a" }],
      meta,
    });
  });

  it("throws the API's error like requestJson", async () => {
    stubFetch(jsonResponse(401, { error: { code: "UNAUTHORIZED", message: "Sign in" } }));

    const error = await catchError(requestPage("http://api.test/items"));

    expect(error.status).toBe(401);
  });
});

describe("getApiUrl", () => {
  it("uses API_URL without a trailing slash", () => {
    vi.stubEnv("API_URL", "http://api.internal:4000/");

    expect(getApiUrl()).toBe("http://api.internal:4000");
  });

  it("falls back to the local API", () => {
    vi.stubEnv("API_URL", undefined);

    expect(getApiUrl()).toBe("http://localhost:4000");
  });
});
