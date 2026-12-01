export const VALID_TABLES = [1, 2, 3] as const;

export type ValidTableNumber = (typeof VALID_TABLES)[number];

/**
 * Parses and validates a table number for the 3-table MVP.
 * Invalid or missing values default gracefully to Table 1.
 */
export function parseTableNumber(
  value: string | number | null | undefined,
  fallback: ValidTableNumber = 1
): ValidTableNumber {
  if (value === null || value === undefined || value === "") {
    return fallback;
  }

  const parsed = typeof value === "number" ? value : Number(value);

  if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 3) {
    return parsed as ValidTableNumber;
  }

  return fallback;
}

/**
 * Formats a numeric amount in Pakistani Rupees.
 */
export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}
