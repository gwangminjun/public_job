'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import type { CaseStudyData } from '@/app/portfolio/portfolio-data';
import { CheckItem } from './CheckItem';

type CaseStudyTabsProps = {
  studies: CaseStudyData[];
};

const stages = [
  { key: 'problem', label: '문제' },
  { key: 'decision', label: '판단' },
  { key: 'implementation', label: '구현' },
  { key: 'result', label: '결과' },
] as const;

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-400 dark:focus-visible:ring-offset-slate-950';

/**
 * WAI-ARIA APG tabs with automatic activation (https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).
 * The list is horizontal below `lg` and vertical above, so both arrow axes move the selection.
 * Inactive panels stay in the HTML behind `hidden` so every case study is readable without JavaScript.
 */
export function CaseStudyTabs({ studies }: CaseStudyTabsProps) {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number, moveFocus = false) => {
    setSelected(index);
    const target = tabRefs.current[index];
    target?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (moveFocus) {
      target?.focus();
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = studies.length - 1;
    const next: Record<string, number> = {
      ArrowDown: selected === last ? 0 : selected + 1,
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowUp: selected === 0 ? last : selected - 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in next)) return;
    event.preventDefault();
    select(next[event.key], true);
  };

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[16.5rem_1fr] lg:gap-10">
      <div
        role="tablist"
        aria-label="대표 프로젝트"
        onKeyDown={onKeyDown}
        className="portfolio-tabs-scroll flex min-w-0 snap-x snap-proximity overflow-x-auto border-b border-slate-200 dark:border-slate-800 lg:flex-col lg:self-start lg:overflow-visible lg:border-b-0 lg:border-l lg:border-slate-200 dark:lg:border-slate-800"
      >
        {studies.map((study, index) => {
          const active = index === selected;
          return (
            <button
              key={study.slug}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`case-tab-${study.slug}`}
              aria-selected={active}
              aria-controls={`case-panel-${study.slug}`}
              tabIndex={active ? 0 : -1}
              onClick={() => select(index)}
              className={`relative shrink-0 snap-start whitespace-nowrap px-4 py-3 text-left text-sm font-semibold transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:content-[''] motion-reduce:transition-none sm:text-base lg:whitespace-normal lg:px-5 lg:py-3.5 lg:after:inset-y-0 lg:after:left-0 lg:after:right-auto lg:after:h-auto lg:after:w-0.5 ${focusRing} ${
                active
                  ? 'bg-violet-50/50 text-violet-700 after:bg-violet-600 dark:bg-violet-500/10 dark:text-violet-300 dark:after:bg-violet-400 lg:rounded-r-lg'
                  : 'text-slate-500 after:bg-transparent hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              {study.title}
            </button>
          );
        })}
      </div>

      {studies.map((study, index) => (
        <div
          key={study.slug}
          role="tabpanel"
          id={`case-panel-${study.slug}`}
          aria-labelledby={`case-tab-${study.slug}`}
          tabIndex={0}
          hidden={index !== selected}
          className={`min-w-0 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/60 ${focusRing}`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="break-words text-xl font-bold text-slate-950 dark:text-slate-50">
              {study.title} <span className="text-violet-600 dark:text-violet-400">@ {study.role}</span>
            </h3>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{study.period}</p>
          </div>

          <ul aria-label="사용 기술" className="mt-3 flex flex-wrap gap-1.5">
            {study.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-white px-2.5 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200/80 dark:bg-slate-800/80 dark:text-slate-200 dark:ring-slate-700"
              >
                {tech}
              </li>
            ))}
          </ul>

          <ul className="mt-7 space-y-4 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            {stages.map((stage) => {
              const isResult = stage.key === 'result';
              return (
                <CheckItem
                  key={stage.key}
                  className={
                    isResult
                      ? 'rounded-xl border border-violet-200/70 bg-violet-50/60 p-4 dark:border-violet-500/30 dark:bg-violet-500/10'
                      : 'px-1'
                  }
                >
                  <span className="mr-2 inline-block rounded bg-slate-200/70 px-1.5 py-0.5 text-xs font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                    {stage.label}
                  </span>
                  <span className={isResult ? 'font-semibold text-slate-900 dark:text-slate-100' : undefined}>
                    {study[stage.key]}
                  </span>
                </CheckItem>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
