import axios from 'axios';

interface ApiErrorResponse {
  error?: string;
  errors?: Array<{ msg: string }>;
}

export function extractErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as ApiErrorResponse | undefined;

    if (data?.error) {
      return data.error;
    }

    if (data?.errors && data.errors.length > 0) {
      return data.errors[0].msg;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}
