import 'server-only';
import { createHash, timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';

const MAX_ATTEMPTS = 5;
const LOCK_MINUTES = 10;

// ponytail: counts live in one function instance, so a restart or a second instance starts from zero.
// Move them to a shared store if the limit has to be exact.
const failures = new Map<string, { count: number; lastAt: number }>();

const digest = (value: string) => createHash('sha256').update(value).digest();

/** Compares digests so that neither length nor content leaks through timing. */
const matches = (given: string, expected: string) => timingSafeEqual(digest(given), digest(expected));

const deny = (error: string, status: number, headers?: HeadersInit) =>
  NextResponse.json({ error }, { status, headers });

/** Returns the response to send when the viewer password is missing, wrong or locked, otherwise null. */
export function denyViewer(request: Request): NextResponse | null {
  const expected = process.env.WEEKLY_VIEW_SECRET?.trim();
  if (!expected) return deny('비밀번호가 설정되지 않았습니다.', 503);

  const given = request.headers.get('x-weekly-secret');
  if (!given) return deny('비밀번호를 입력해 주세요.', 401);

  const now = Date.now();
  for (const [key, { lastAt }] of failures) {
    if (now - lastAt >= LOCK_MINUTES * 60_000) failures.delete(key);
  }

  // Vercel sets x-forwarded-for itself, so clients cannot choose the value.
  const client = request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';
  const count = (failures.get(client)?.count ?? 0) + 1;
  if (count > MAX_ATTEMPTS) {
    return deny(`${MAX_ATTEMPTS}번 틀려 잠겼습니다. ${LOCK_MINUTES}분 뒤 다시 시도해 주세요.`, 429, {
      'Retry-After': String(LOCK_MINUTES * 60),
    });
  }

  // The client percent-encodes the password because header values are limited to Latin-1.
  if (!matches(given, encodeURIComponent(expected))) {
    failures.set(client, { count, lastAt: now });
    return deny(`비밀번호가 올바르지 않습니다. 남은 횟수 ${MAX_ATTEMPTS - count}번`, 401);
  }

  failures.delete(client);
  return null;
}
