// src/lib/formatters.ts

/**
 * Formats a number to Indonesian Rupiah currency style.
 * Example: 5000000 -> "5.000.000" or with prefix "Rp 5.000.000"
 */
export function fmtIDR(amount: number, includePrefix = false): string {
  if (isNaN(amount) || amount === null || amount === undefined) {
    amount = 0;
  }
  
  const formatted = new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
  
  return includePrefix ? `Rp ${formatted}` : formatted;
}

/**
 * Formats a number as a percentage.
 * Example: 25 -> "25%"
 */
export function fmtPercent(value: number): string {
  if (isNaN(value) || value === null || value === undefined) {
    value = 0;
  }
  return `${Math.round(value)}%`;
}
