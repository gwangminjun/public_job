'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { addDays, format, parse } from 'date-fns';
import { useTheme } from 'next-themes';
import { LockIcon } from './LockIcon';
import { SectionHeading } from './SectionHeading';

type Week = { week: string; postings: number };

/** Kept for the browser tab only, so the password is asked again in a new one. */
const SECRET_KEY = 'weekly-secret';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-400 dark:focus-visible:ring-offset-slate-950';

async function request(path: string, secret: string): Promise<Response> {
  const response = await fetch(`/api/portfolio/weekly${path}`, {
    headers: { 'x-weekly-secret': encodeURIComponent(secret) },
  }).catch(() => null);
  if (!response) throw new Error('연결하지 못했습니다. 다시 시도해 주세요.');
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error ?? '불러오지 못했습니다. 다시 시도해 주세요.');
  }
  return response;
}

const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error));

/** `2026-W53` → `12.28 – 01.03` (ISO week, Monday to Sunday). */
function weekRange(week: string): string {
  const monday = parse(week, "RRRR-'W'II", new Date());
  return `${format(monday, 'MM.dd')} – ${format(addDays(monday, 6), 'MM.dd')}`;
}

export function WeeklyReports() {
  const { resolvedTheme } = useTheme();
  const frame = useRef<HTMLIFrameElement>(null);
  const [secret, setSecret] = useState<string | null>(null);
  const [weeks, setWeeks] = useState<Week[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [reports, setReports] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');

  const select = async (week: string, key: string) => {
    setSelected(week);
    setError('');
    if (reports[week]) return;
    try {
      const html = await (await request(`/${week}`, key)).text();
      setReports((prev) => ({ ...prev, [week]: html }));
    } catch (e) {
      setError(messageOf(e));
    }
  };

  const unlock = async (key: string) => {
    try {
      const { weeks: list } = (await (await request('', key)).json()) as { weeks: Week[] };
      sessionStorage.setItem(SECRET_KEY, key);
      setError('');
      setWeeks(list);
      setSecret(key);
      if (list[0]) void select(list[0].week, key);
    } catch (e) {
      sessionStorage.removeItem(SECRET_KEY);
      setError(messageOf(e));
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    const saved = sessionStorage.getItem(SECRET_KEY);
    if (saved) void unlock(saved);
    else setBusy(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- restores the saved password once
  }, []);

  // The sandboxed frame has an opaque origin, so "*" is the only usable target. Only the theme name is sent.
  const sendTheme = () => frame.current?.contentWindow?.postMessage(resolvedTheme === 'light' ? 'light' : 'dark', '*');
  useEffect(sendTheme, [resolvedTheme]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const key = String(new FormData(event.currentTarget).get('password')).trim();
    if (!key) return;
    setBusy(true);
    void unlock(key);
  };

  if (!secret) {
    return (
      <>
        <SectionHeading id="weekly-heading" level="h1" title="Weekly" description="매주 수집하고 평가한 채용공고입니다." />
        <form
          onSubmit={onSubmit}
          className="mx-auto my-12 max-w-sm rounded-2xl border border-slate-200 bg-white px-5 py-8 text-center shadow-2xs sm:my-16 sm:px-8 dark:border-slate-800 dark:bg-slate-900"
        >
          <span className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300">
            <LockIcon className="size-5" />
          </span>
          <h2 className="text-xl font-extrabold text-slate-950 dark:text-slate-50">비밀번호가 필요합니다</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            비밀번호를 입력하면 최근 4주 공고를 볼 수 있습니다.
          </p>
          <div className="mt-6 flex gap-2">
            <input
              type="password"
              name="password"
              aria-label="비밀번호"
              aria-describedby="weekly-error"
              placeholder="비밀번호"
              autoComplete="off"
              required
              className={`min-w-0 flex-1 rounded-full border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50 dark:placeholder:text-slate-500 ${focusRing}`}
            />
            <button
              type="submit"
              disabled={busy}
              className={`shrink-0 rounded-full bg-violet-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-violet-700 disabled:opacity-60 motion-reduce:transition-none ${focusRing}`}
            >
              열기
            </button>
          </div>
          <p id="weekly-error" role="alert" className="mt-3 min-h-5 text-sm font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        </form>
      </>
    );
  }

  const html = selected ? reports[selected] : undefined;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <SectionHeading
            id="weekly-heading"
            level="h1"
            title="Weekly"
            description="최근 4주 동안 수집하고 평가한 채용공고입니다."
          />
        </div>
        <div role="group" aria-label="주차 선택" className="grid w-full grid-cols-4 gap-1.5 sm:w-auto sm:gap-2">
          {weeks.map(({ week, postings }) => {
            const active = week === selected;
            return (
              <button
                key={week}
                type="button"
                aria-pressed={active}
                aria-label={`${week} (${weekRange(week)}), 공고 ${postings}건`}
                onClick={() => void select(week, secret)}
                className={`rounded-xl border px-2.5 py-2 text-left transition-colors sm:min-w-30 sm:px-3.5 sm:py-2.5 motion-reduce:transition-none ${focusRing} ${
                  active
                    ? 'border-violet-600 bg-violet-600 text-violet-100'
                    : 'border-slate-200 bg-white text-slate-500 hover:border-violet-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-violet-500'
                }`}
              >
                <span className={`block text-sm font-extrabold sm:text-base ${active ? 'text-white' : 'text-slate-950 dark:text-slate-50'}`}>
                  {week.slice(5)}
                </span>
                <span className="hidden text-xs sm:block">{weekRange(week)}</span>
                <span className="block whitespace-nowrap text-[11px] sm:text-xs">공고 {postings}건</span>
              </button>
            );
          })}
        </div>
      </div>

      {html ? (
        // No allow-same-origin: the report embeds third-party text and must not reach this site's storage.
        <iframe
          key={selected}
          ref={frame}
          title={`${selected} 채용공고`}
          srcDoc={html}
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads"
          onLoad={sendTheme}
          className="mt-5 block h-[calc(100dvh-17rem)] min-h-[36rem] w-full rounded-2xl border border-slate-200 dark:border-slate-800"
        />
      ) : (
        <p role="status" className="mt-5 rounded-2xl border border-slate-200 p-10 text-center text-slate-600 dark:border-slate-800 dark:text-slate-300">
          {error || (weeks.length ? '공고를 불러오는 중입니다.' : '아직 올라온 공고가 없습니다.')}
        </p>
      )}
    </>
  );
}
