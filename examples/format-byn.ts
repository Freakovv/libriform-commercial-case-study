/**
 * Группирует целую часть числа по 3 разряда через неразрывный пробел.
 * Не используем toLocaleString, чтобы SSR и клиент рендерили одинаково.
 */
function formatIntegerPart(value: number): string {
  const absolute = Math.floor(Math.abs(value));
  const digits = String(absolute);
  const groups: string[] = [];

  for (let index = digits.length; index > 0; index -= 3) {
    groups.unshift(digits.slice(Math.max(0, index - 3), index));
  }

  const grouped = groups.join("\u00A0");
  return value < 0 ? `-${grouped}` : grouped;
}

export function formatNumber(
  value: number,
  options?: { minimumFractionDigits?: number; maximumFractionDigits?: number },
): string {
  const minimumFractionDigits = options?.minimumFractionDigits ?? 0;
  const maximumFractionDigits = options?.maximumFractionDigits ?? 2;
  const rounded = Number(value.toFixed(maximumFractionDigits));

  if (maximumFractionDigits === 0) {
    return formatIntegerPart(Math.trunc(rounded));
  }

  const absolute = Math.abs(rounded);
  const [whole, fraction = ""] = absolute.toFixed(maximumFractionDigits).split(".");
  const decimalPart = fraction
    .padEnd(minimumFractionDigits, "0")
    .slice(0, maximumFractionDigits);
  const sign = rounded < 0 ? "-" : "";

  return `${sign}${formatIntegerPart(Number.parseInt(whole, 10))},${decimalPart}`;
}

/**
 * Формат в белорусских рублях.
 * Пример: 2325 -> "2 325,00 Br" (с неразрывным пробелом между тысячами).
 */
export function formatBYN(amount: number): string {
  return `${formatNumber(amount, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} Br`;
}
