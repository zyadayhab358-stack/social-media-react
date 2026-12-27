import axios from "axios";

// Turns any thrown value into a message that is safe to show in a toast.
export function getErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again."
): string {
  if (axios.isAxiosError(error)) {
    const apiMessage = (error.response?.data as { message?: string } | undefined)?.message;
    return apiMessage || error.message || fallback;
  }
  if (error instanceof Error) return error.message || fallback;
  return fallback;
}