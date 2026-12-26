
import type {
  QueryValue,
} from "@/types/api";

// =====================================
// Query Parameter Serializer
// =====================================

export function serializeQueryParams<
  TQuery extends {
    [K in keyof TQuery]: QueryValue;
  }
>(
  query?: TQuery
): string {
  if (!query) {
    return "";
  }

  const params = new URLSearchParams();

  for (
    const [key, rawValue]
    of Object.entries(query)
  ) {
    const value = rawValue as QueryValue;

    if (
      value === undefined ||
      value === null ||
      value === ""
    ) {
      continue;
    }

    const values = Array.isArray(value)
      ? value
      : [value];

    for (const item of values) {
      if (item === "") {
        continue;
      }

      if (
        typeof item === "number" &&
        !Number.isFinite(item)
      ) {
        throw new Error(
          `Invalid numeric query parameter: ${key}`
        );
      }

      params.append(
        key,
        String(item)
      );
    }
  }

  const result = params.toString();

  return result
    ? `?${result}`
    : "";
}
