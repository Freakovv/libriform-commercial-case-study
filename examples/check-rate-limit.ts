import { NextResponse, type NextRequest } from "next/server";

type RateLimitAction =
  | "contact-form"
  | "equipment-request"
  | "transport-order"
  | "auth-login"
  | "password-sms";

type RateLimitRule = {
  windowMs: number;
  maxRequests: number;
};

const FIFTEEN_MINUTES = 15 * 60 * 1_000;
const ONE_HOUR = 60 * 60 * 1_000;
const ONE_DAY = 24 * ONE_HOUR;

const RATE_LIMIT_RULES: Record<RateLimitAction, RateLimitRule[]> = {
  "contact-form": [{ windowMs: ONE_HOUR, maxRequests: 5 }],
  "equipment-request": [{ windowMs: ONE_HOUR, maxRequests: 5 }],
  "transport-order": [{ windowMs: ONE_HOUR, maxRequests: 5 }],
  "auth-login": [{ windowMs: FIFTEEN_MINUTES, maxRequests: 10 }],
  "password-sms": [{ windowMs: ONE_DAY, maxRequests: 5 }],
};

const DEFAULT_ERROR_MESSAGE =
  "Слишком много запросов. Пожалуйста, попробуйте позже.";

/**
 * В проекте это обычно запись/чтение из БД или Redis.
 * Здесь сигнатуры оставлены как контракт.
 */
async function countRateLimitEvents(
  _action: RateLimitAction,
  _key: string,
  _windowMs: number,
): Promise<number> {
  return 0;
}

async function logRateLimitEvent(
  _action: RateLimitAction,
  _key: string,
): Promise<void> {
  // no-op example
}

export function getClientIp(request: NextRequest): string {
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  const canTrustForwardedHeaders =
    process.env.NODE_ENV !== "production" ||
    process.env.TRUST_PROXY_HEADERS === "true";

  if (canTrustForwardedHeaders) {
    const forwarded = request.headers.get("x-forwarded-for");
    if (forwarded) return forwarded.split(",")[0].trim();
  }

  return (request as unknown as { ip?: string }).ip ?? "unknown";
}

export async function checkRateLimit(
  action: RateLimitAction,
  keys: string[],
): Promise<NextResponse | null> {
  if (process.env.NODE_ENV !== "production") return null;

  const rules = RATE_LIMIT_RULES[action];

  for (const key of keys) {
    for (const rule of rules) {
      const count = await countRateLimitEvents(action, key, rule.windowMs);
      if (count >= rule.maxRequests) {
        return NextResponse.json(
          { error: DEFAULT_ERROR_MESSAGE },
          { status: 429 },
        );
      }
    }
  }

  await Promise.all(keys.map((key) => logRateLimitEvent(action, key)));
  return null;
}
