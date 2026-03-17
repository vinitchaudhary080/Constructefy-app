import { AxiosHeaders, type InternalAxiosRequestConfig } from 'axios';
import axios from 'axios';

import { env } from '@/config/env';
import { useAppStore } from '@/store/auth.store';

const attachAuthHeader = (config: InternalAxiosRequestConfig) => {
  const accessToken = useAppStore.getState().accessToken;
  const headers = AxiosHeaders.from(config.headers);

  headers.set('Accept', 'application/json');
  headers.set('Content-Type', 'application/json');

  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  config.headers = headers;
  return config;
};

export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.requestTimeout,
});

apiClient.interceptors.request.use(attachAuthHeader);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
);
