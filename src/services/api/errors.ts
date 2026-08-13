import {AxiosError} from 'axios';

export class ApiError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

type TmdbErrorBody = {status_message?: string};

/** Turns any axios failure into a predictable, user-presentable ApiError. */
export const normalizeError = (error: AxiosError): ApiError => {
  if (error.response) {
    const {status} = error.response;
    const data = error.response.data as TmdbErrorBody | undefined;
    if (status === 401) {
      return new ApiError(
        'Invalid TMDb API key. Add your own key in src/config/env.ts.',
        status,
      );
    }
    return new ApiError(
      data?.status_message ?? 'Something went wrong. Please try again.',
      status,
    );
  }

  if (error.code === 'ECONNABORTED') {
    return new ApiError('The request timed out. Please try again.');
  }

  return new ApiError('No internet connection. Check your network and retry.');
};
