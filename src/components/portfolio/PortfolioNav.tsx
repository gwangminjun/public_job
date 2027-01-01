import Link from 'next/link';
import { LockIcon } from './LockIcon';
import { PortfolioThemeToggle } from './PortfolioThemeToggle';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-400 dark:focus-visible:ring-offset-slate-950';

const navLink = `rounded-md py-1 transition-colors hover:text-violet-600 aria-[current=page]:font-bold aria-[current=page]:text-violet-600 dark:hover:text-violet-400 dark:aria-[current=page]:text-violet-400 motion-reduce:transition-none ${focusRing}`;

const NAV_ITEMS = [
  { href: '/portfolio#featured', label: 'Cases' },
  { href: '/portfolio#projects', label: 'Projects' },
  { href: '/portfolio#career', label: 'Career' },
  { href: '/portfolio#skills', label: 'Skills' },
  { href: '/portfolio#contact', label: 'Contact' },
  { href: '/portfolio/weekly', label: 'Weekly', locked: true },
];

/** Below `sm` the links take a second row of their own, under the name and the theme toggle. */
export function PortfolioNav({ currentPath }: { currentPath?: string }) {
  return (
    <div className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90">
      <nav
        aria-label="포트폴리오 메뉴"
        className="mx-auto flex min-h-14 max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:px-8 md:gap-x-6 lg:px-10"
      >
        <Link
          href="/"
          aria-label="프로젝트 허브로 돌아가기"
          className={`shrink-0 text-sm font-black tracking-wide text-slate-950 dark:text-white ${navLink}`}
        >
          MINJUN.Y
        </Link>
        <div className="order-last flex w-full flex-wrap items-center justify-between text-xs font-medium text-slate-600 sm:order-none sm:ml-auto sm:w-auto sm:gap-x-4 sm:text-sm md:gap-x-6 dark:text-slate-300">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.href === currentPath ? 'page' : undefined}
              className={`whitespace-nowrap ${navLink}`}
            >
              {item.label}
              {item.locked && <LockIcon label="비밀번호 필요" className="ml-1 inline-block size-3 align-[-1px]" />}
            </Link>
          ))}
        </div>
        <PortfolioThemeToggle />
      </nav>
    </div>
  );
}
