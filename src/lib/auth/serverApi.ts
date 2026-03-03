import { auth } from "./auth";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface ApiOptions<T = unknown> {
  method?: HttpMethod;
  body?: T;
  headers?: HeadersInit;
  cache?: RequestCache;
  next?: NextFetchRequestConfig;
}

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  status: number;
}

/**
 * Get access token from NextAuth v5 session (SSR)
 */
async function getAccessToken(): Promise<string | undefined> {
  const session = await auth(); // ✅ correct for v5
  return session?.user?.accessKey;
}

/**
 * Generic API handler (SSR safe)
 */
async function apiRequest<TResponse, TBody = unknown>(
  url: string,
  options: ApiOptions<TBody> = {},
): Promise<ApiResponse<TResponse>> {
  try {
    const token = await getAccessToken();

    const response = await fetch(url, {
      method: options.method ?? "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...(options.body && { body: JSON.stringify(options.body) }),
      cache: options.cache ?? "no-store",
      next: options.next,
    });

    const contentType = response.headers.get("content-type");

    let data: any = null;
    if (contentType?.includes("application/json")) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    if (!response.ok) {
      return {
        success: false,
        error: data?.message || "API request failed",
        status: response.status,
      };
    }

    return {
      success: true,
      data,
      status: response.status,
    };
  } catch (error: any) {
    console.error("Unexpected API Error:", error);

    return {
      success: false,
      error: error?.message || "Internal server error",
      status: 500,
    };
  }
}

export const apiFetch = {
  get: <T>(url: string, options?: ApiOptions) =>
    apiRequest<T>(url, { ...options, method: "GET" }),

  post: <T, B>(url: string, body: B, options?: ApiOptions<B>) =>
    apiRequest<T, B>(url, { ...options, method: "POST", body }),

  put: <T, B>(url: string, body: B, options?: ApiOptions<B>) =>
    apiRequest<T, B>(url, { ...options, method: "PUT", body }),

  patch: <T, B>(url: string, body: B, options?: ApiOptions<B>) =>
    apiRequest<T, B>(url, { ...options, method: "PATCH", body }),

  delete: <T>(url: string, options?: ApiOptions) =>
    apiRequest<T>(url, { ...options, method: "DELETE" }),
};
