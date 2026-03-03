import axios from "axios";
import { getSession, signOut } from "next-auth/react";
import { getAxiosErrorMessage } from "./getAxiosErrorMessage";

/* ───────────────── AXIOS INSTANCE ───────────────── */

const APIAxios = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api",
  withCredentials: true,
  timeout: 10000,
});

/* ───────────────── GLOBAL STATE ───────────────── */

let isRefreshing = false;

type FailedQueueItem = {
  resolve: (value?: unknown) => void;
  reject: (reason?: any) => void;
};

let failedQueue: FailedQueueItem[] = [];

const processQueue = (error: any = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(null);
  });
  failedQueue = [];
};

/* ───────────────── LOGOUT HANDLER ───────────────── */

const logoutAndRedirect = async () => {
  try {
    await APIAxios.post("/auth/logout");
  } catch {}
  // window.location.href = "/login";
  await signOut({ callbackUrl: "/login" });
};

/* ───────────────── REQUEST INTERCEPTOR ───────────────── */

APIAxios.interceptors.request.use(
  async (config) => {
    const session = await getSession();

    if (session?.user?.accessKey) {
      config.headers.Authorization = `Bearer ${session.user.accessKey}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

/* ───────────────── RESPONSE INTERCEPTOR ───────────────── */

APIAxios.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;
    const status = error?.response?.status;
    const backendCode = error?.response?.data?.code;
    const message = getAxiosErrorMessage(error);

    /* ───────── NETWORK ERROR ───────── */
    if (!error.response) {
      return Promise.reject({
        type: "NETWORK_ERROR",
        message: "Network error. Please check your internet connection.",
        retry: () => APIAxios(originalRequest),
      });
    }

    /* ───────── ACCESS TOKEN EXPIRED → TRY REFRESH ───────── */
    if (status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: () => resolve(APIAxios(originalRequest)),
            reject,
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        await APIAxios.post("/auth/refresh");
        processQueue();
        return APIAxios(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError);
        await logoutAndRedirect();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    /* ───────── INVALID ACCESS TOKEN → LOGOUT ───────── */
    if (status === 401 && backendCode === "INVALID_ACCESS_TOKEN") {
      await logoutAndRedirect();
      return Promise.reject({
        type: "AUTH_ERROR",
        code: backendCode,
        message: "Invalid session. Please login again.",
      });
    }

    /* ───────── REFRESH TOKEN EXPIRED → LOGOUT ───────── */
    if (status === 401 && backendCode === "REFRESH_TOKEN_EXPIRED") {
      await logoutAndRedirect();
      return Promise.reject({
        type: "AUTH_ERROR",
        code: backendCode,
        message: "Session expired. Please login again.",
      });
    }

    /* ───────── USER INACTIVE / TOKEN TAMPERED → LOGOUT ───────── */
    if (
      status === 403 &&
      ["USER_INACTIVE", "TOKEN_TAMPERED"].includes(backendCode)
    ) {
      await logoutAndRedirect();
      return Promise.reject({
        type: "AUTH_ERROR",
        code: backendCode,
        message,
      });
    }

    /* ───────── GENERIC AUTH ERROR ───────── */
    if (status === 401 || status === 403) {
      await logoutAndRedirect();
      return Promise.reject({
        type: "AUTH_ERROR",
        code: backendCode,
        message,
      });
    }

    /* ───────── DEFAULT API ERROR ───────── */
    return Promise.reject({
      type: "API_ERROR",
      status,
      code: backendCode,
      message,
      data: error?.response?.data,
    });
  },
);

export default APIAxios;
