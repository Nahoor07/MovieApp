import axios, { AxiosError, AxiosInstance } from 'axios';
import { ENV } from '@config/env';
import { normalizeError } from './errors';


export const httpClient: AxiosInstance = axios.create({
  baseURL: ENV.TMDB_BASE_URL,
  timeout: ENV.REQUEST_TIMEOUT_MS,
  headers: { Accept: 'application/json' },
});

httpClient.interceptors.request.use(config => {
  config.params = { api_key: ENV.TMDB_API_KEY, language: 'en-US', ...config.params };
  return config;
});

httpClient.interceptors.response.use(
  response => response,
  (error: AxiosError) => Promise.reject(normalizeError(error)),
);
