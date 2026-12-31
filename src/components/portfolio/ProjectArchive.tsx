'use client';

import { useState } from 'react';
import type { ArchiveGroup } from '@/app/portfolio/portfolio-data';
import { CheckItem } from './CheckItem';
import { SectionHeading } from './SectionHeading';

type ProjectArchiveProps = {
  groups: ArchiveGroup[];
  others: string[];
};

const INITIAL_BUILD_COUNT = 6;

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-400 dark:focus-visible:ring-offset-slate-900';

/** Filtered-out and collapsed projects stay in the HTML, hidden by CSS, so crawlers and print include them. */
export function ProjectArchive({ groups, others }: ProjectArchiveProps) {
  const defaultGroup = groups[0]?.label ?? '전체';
  const [activeFilter, setActiveFilter] = useState<string>(defaultGroup);
  const [expandedBuild, setExpandedBuild] = useState(false);

  const totalCount = groups.reduce((sum, g) => sum + g.projects.length, 0);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-20 bg-slate-50 py-20 lg:py-24 dark:bg-slate-900">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          id="projects-heading"
          title="Projects"
          description="대표 사례 외에 신규 구축과 운영·유지보수로 참여한 프로젝트입니다."
        />

        <div
          role="group"
          aria-label="프로젝트 분류 필터"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {groups.map((group) => {
            const active = activeFilter === group.label;
            return (
              <button
                key={group.label}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(group.label)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors motion-reduce:transition-none ${focusRing} ${
                  active
                    ? 'bg-violet-600 text-white shadow-2xs'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:border-violet-500/60 dark:hover:text-white'
                }`}
              >
                {group.label}{' '}
                <span className={active ? 'text-violet-100' : 'text-slate-500 dark:text-slate-400'}>
                  ({group.projects.length})
                </span>
              </button>
            );
          })}
          <button
            type="button"
            aria-pressed={activeFilter === '전체'}
            onClick={() => setActiveFilter('전체')}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors motion-reduce:transition-none ${focusRing} ${
              activeFilter === '전체'
                ? 'bg-violet-600 text-white shadow-2xs'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:border-violet-500/60 dark:hover:text-white'
            }`}
          >
            전체{' '}
            <span className={activeFilter === '전체' ? 'text-violet-100' : 'text-slate-500 dark:text-slate-400'}>
              ({totalCount})
            </span>
          </button>
        </div>

        {groups.map((group) => {
          const visible = activeFilter === '전체' || activeFilter === group.label;
          const isBuildGroup = group.label === groups[0]?.label;
          const canCollapse = isBuildGroup && activeFilter !== '전체' && group.projects.length > INITIAL_BUILD_COUNT;
          const collapsed = canCollapse && !expandedBuild;
          const hiddenCount = group.projects.length - INITIAL_BUILD_COUNT;

          return (
            <div key={group.label} className={`mt-10${visible ? '' : ' hidden print:block'}`}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-bold text-slate-950 dark:text-slate-50">
                  {group.label}{' '}
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">· {group.projects.length}건</span>
                </h3>
              </div>

              <ul className="mt-5 grid gap-5 md:grid-cols-2">
                {group.projects.map((project, index) => (
                  <li
                    key={project.title}
                    className={`min-w-0${collapsed && index >= INITIAL_BUILD_COUNT ? ' hidden print:list-item' : ''}`}
                  >
                    <article className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-950/70">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <h4 className="break-words text-base font-bold text-slate-950 sm:text-lg dark:text-slate-50">
                          {project.title}
                        </h4>
                        <p className="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">{project.period}</p>
                      </div>

                      <ul aria-label="사용 기술" className="mt-3 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {project.points.map((point) => (
                          <CheckItem key={point}>{point}</CheckItem>
                        ))}
                      </ul>
                    </article>
                  </li>
                ))}
              </ul>

              {canCollapse && (
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    aria-expanded={expandedBuild}
                    onClick={() => setExpandedBuild((prev) => !prev)}
                    className={`rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-violet-600 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-violet-400 dark:hover:text-violet-300 motion-reduce:transition-none ${focusRing}`}
                  >
                    {expandedBuild ? '접기' : `${group.label} ${hiddenCount}건 더 보기`}
                  </button>
                </div>
              )}
            </div>
          );
        })}

        <div className="mt-10 rounded-2xl border border-slate-200/70 bg-white/70 p-5 dark:border-slate-800 dark:bg-slate-950/50">
          <h3 className="text-sm font-bold text-slate-950 dark:text-slate-100">기타 참여</h3>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
            {others.map((item) => (
              <CheckItem key={item}>{item}</CheckItem>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
