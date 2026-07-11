import type { AxiosError } from "axios";
import type { ApiError } from "@/services/api";

export const getErrorMessage = (err: unknown, fallback: string) => {
  const axiosError = err as AxiosError<ApiError>;
  return axiosError.response?.data?.error ?? fallback;
};