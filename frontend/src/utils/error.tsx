import axios from "axios";
import type { ApiErrors } from "@/types/api";

export const getApiError = (error: unknown): ApiErrors => {
  if (!axios.isAxiosError(error)) {
    return { detail: ["Unexpected error"] };
  }

  const data = error.response?.data;

  if (!data) {
    return { detail: ["Unexpected error"] };
  }

  const normalized: ApiErrors = {};

  for (const key in data) {
    const value = (data as any)[key];

    if (typeof value === "string") {
      normalized[key] = [value]; // 🔥 clave
    } else if (Array.isArray(value)) {
      normalized[key] = value;
    }
  }

  return normalized;
};

export const renderFieldError = (
  errors: ApiErrors,
  field: string
) => {
  const error = errors?.[field]?.[0];

  if (!error) return null;

  return <p style={{ color: "red" }}>{error}</p>;
};