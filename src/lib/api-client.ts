// The single fetch wrapper (architecture.md): every request to our API goes
// through requestJson, so success and error answers are read in one place.
// API answers: success { "data": … }, error { "error": { "code", "message", "details"? } }.

export type ApiErrorDetail = {
  path: string;
  message: string;
};

type ApiErrorOptions = {
  status: number;
  code: string;
  message: string;
  details?: ApiErrorDetail[];
};

// An error answer of the API (or no answer at all: status 0, NETWORK_ERROR).
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: ApiErrorDetail[];

  constructor({ status, code, message, details = [] }: ApiErrorOptions) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

const LOCAL_API_URL = "http://localhost:4000";

// Where the Next.js server reaches the API (server side only; browsers use
// the site's own /api/v1, which next.config.ts forwards here).
export function getApiUrl(): string {
  const url = process.env.API_URL ?? LOCAL_API_URL;
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

type ErrorBody = {
  error: { code: string; message: string; details?: ApiErrorDetail[] };
};

function isErrorBody(value: unknown): value is ErrorBody {
  if (typeof value !== "object" || value === null || !("error" in value)) return false;
  const error: unknown = value.error;
  return typeof error === "object" && error !== null && "code" in error && "message" in error;
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return undefined;
  }
}

async function toApiError(response: Response): Promise<ApiError> {
  const body = await readJson(response);

  if (!isErrorBody(body)) {
    return new ApiError({ status: response.status, code: "UNKNOWN", message: response.statusText });
  }

  const { code, message, details } = body.error;
  return new ApiError({ status: response.status, code, message, details });
}

function buildInit(init: RequestInit): RequestInit {
  const headers = new Headers(init.headers);
  // An uploaded file names its own type; everything else is JSON.
  if (init.body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  return { ...init, headers, cache: "no-store" };
}

async function send(url: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(url, buildInit(init));
  } catch {
    throw new ApiError({
      status: 0,
      code: "NETWORK_ERROR",
      message: "The API could not be reached",
    });
  }
}

// A successful answer: { data } and, for lists that come in pages, { meta }.
type SuccessBody<T, Meta> = { data: T; meta: Meta };

async function requestBody<T, Meta>(
  url: string,
  init: RequestInit,
): Promise<SuccessBody<T, Meta> | undefined> {
  const response = await send(url, init);

  if (!response.ok) throw await toApiError(response);
  if (response.status === 204) return undefined;

  return (await readJson(response)) as SuccessBody<T, Meta>;
}

/** Sends a request and returns the "data" of the answer; throws ApiError otherwise. */
export async function requestJson<T>(url: string, init: RequestInit = {}): Promise<T> {
  const body = await requestBody<T, unknown>(url, init);
  return body?.data as T;
}

export type PageMeta = { page: number; pageSize: number; total: number };

/** Like requestJson, for a list that comes in pages: the items and where this page is. */
export async function requestPage<T, Meta extends PageMeta = PageMeta>(
  url: string,
  init: RequestInit = {},
): Promise<{ data: T[]; meta: Meta }> {
  const body = await requestBody<T[], Meta>(url, init);
  if (!body) throw new ApiError({ status: 204, code: "UNKNOWN", message: "No content" });
  return { data: body.data, meta: body.meta };
}
