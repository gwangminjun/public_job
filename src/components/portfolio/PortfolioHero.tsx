import type { Highlight, PortfolioLinks, Profile } from '@/app/portfolio/portfolio-data';
import { SectionHeading } from './SectionHeading';

type PortfolioHeroProps = {
  profile: Profile;
  links: PortfolioLinks;
  highlights: Highlight[];
};

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-400 dark:focus-visible:ring-offset-slate-950';

const externalLink = `rounded-md transition-colors hover:text-violet-600 dark:hover:text-violet-400 motion-reduce:transition-none ${focusRing}`;

export function PortfolioHero({ profile, links, highlights }: PortfolioHeroProps) {
  const formattedRole = profile.role.replace(' · ', '\u00A0·\u00A0');

  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-violet-50/45 via-white to-white dark:from-violet-950/30 dark:via-slate-950 dark:to-slate-950">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pb-24 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-14">
          <div className="min-w-0">
            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-violet-200/80 bg-violet-50/70 px-3 py-1 text-xs font-semibold text-violet-800 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300">
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-violet-600 dark:bg-violet-400" />
              <span className="truncate">{profile.employer}</span>
            </div>
            <p className="mb-3 text-base font-semibold text-slate-600 sm:text-lg dark:text-slate-300">
              안녕하세요, {profile.name}입니다
            </p>
            <SectionHeading id="hero-heading" level="h1" title={formattedRole} />
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 dark:text-slate-300">
              {profile.headline}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#featured"
                className={`rounded-full bg-violet-600 px-6 py-3 text-sm font-bold text-white shadow-sm shadow-violet-600/20 transition hover:bg-violet-700 dark:hover:bg-violet-500 motion-reduce:transition-none ${focusRing}`}
              >
                대표 프로젝트 보기
              </a>
              <a
                href={`mailto:${links.email}`}
                className={`rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-900 transition hover:border-violet-600 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-violet-400 dark:hover:text-violet-300 motion-reduce:transition-none ${focusRing}`}
              >
                이메일 보내기
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-5 text-sm font-medium text-slate-500 dark:text-slate-400">
              <a href={links.github} target="_blank" rel="noopener noreferrer" className={externalLink}>
                GitHub ↗
              </a>
              <a href={links.blog} target="_blank" rel="noopener noreferrer" className={externalLink}>
                기술 블로그 ↗
              </a>
            </div>
          </div>

          {/* gap-px over a tinted background draws the inner grid lines */}
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-violet-100 shadow-sm shadow-violet-950/5 ring-1 ring-violet-100 dark:bg-slate-800 dark:shadow-none dark:ring-slate-800">
            {highlights.map((highlight) => (
              <div
                key={highlight.label}
                className="flex min-w-0 flex-col-reverse gap-1.5 bg-white p-5 sm:p-6 dark:bg-slate-900"
              >
                <dt className="break-words text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6 dark:text-slate-400">
                  {highlight.label}
                </dt>
                <dd className="text-2xl font-black tracking-tight text-violet-600 sm:text-3xl dark:text-violet-400">
                  {highlight.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </header>
  );
}
