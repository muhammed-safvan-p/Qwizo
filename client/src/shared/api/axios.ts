import axios, { type InternalAxiosRequestConfig } from 'axios';
import { ApiClientError } from '@/shared/api/apiError';
import { getAccessToken, setAccessToken } from '@/shared/api/tokenStore';

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api';

const SKIP_REFRESH_PATHS = [
  '/auth/login',
  '/auth/register',
  '/auth/verify-otp',
  '/auth/refresh',
  '/auth/logout',
];

let refreshPromise: Promise<string | null> | null = null;

export async function refreshAccessToken(): Promise<string | null> {
  if (!refreshPromise) {
    refreshPromise = axios
      .post<{ data?: { accessToken?: string } }>(`${BASE_URL}/auth/refresh`, undefined, {
        withCredentials: true,
      })
      .then((res) => {
        const nextToken = res.data?.data?.accessToken ?? null;
        setAccessToken(nextToken);
        return nextToken;
      })
      .catch(() => {
        setAccessToken(null);
        return null;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (axios.isAxiosError(error)) {
      const originalRequest = error.config as RetryableRequestConfig | undefined;
      const requestUrl = originalRequest?.url ?? '';
      const shouldSkipRefresh = SKIP_REFRESH_PATHS.some((path) => requestUrl.includes(path));

      if (
        error.response?.status === 401 &&
        originalRequest &&
        !originalRequest._retry &&
        !shouldSkipRefresh
      ) {
        originalRequest._retry = true;
        const nextToken = await refreshAccessToken();
        if (nextToken) {
          originalRequest.headers.Authorization = `Bearer ${nextToken}`;
          return apiClient(originalRequest);
        }
      }

      if (error.response?.data?.error) {
        const serverError = error.response.data.error;
        return Promise.reject(
          new ApiClientError({
            message: serverError.message ?? 'Request failed.',
            statusCode: serverError.statusCode ?? error.response.status,
            code: serverError.code ?? 'API_ERROR',
            details: Array.isArray(serverError.details) ? serverError.details : undefined,
          }),
        );
      }
    }

    return Promise.reject(
      new ApiClientError({
        message: 'Unable to reach the server. Please check your connection.',
        statusCode: 0,
        code: 'NETWORK_ERROR',
      }),
    );
  },
);
