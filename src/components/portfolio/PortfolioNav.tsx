import Link from 'next/link';
import { PortfolioThemeToggle } from './PortfolioThemeToggle';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-400 dark:focus-visible:ring-offset-slate-950';

const navLink = `rounded-md py-1 transition-colors hover:text-violet-600 dark:hover:text-violet-400 motion-reduce:transition-none ${focusRing}`;

const NAV_ITEMS = [
  { href: '#featured', label: 'Cases' },
  { href: '#projects', label: 'Projects' },
  { href: '#career', label: 'Career' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
] as const;

export function PortfolioNav() {
  return (
    <div className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90">
      <nav
        aria-label="포트폴리오 메뉴"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:px-8 lg:px-10"
      >
        <Link
          href="/"
          aria-label="프로젝트 허브로 돌아가기"
          className={`shrink-0 text-sm font-black tracking-wide text-slate-950 dark:text-white ${navLink}`}
        >
          MINJUN.Y
        </Link>
        <div className="flex items-center gap-x-2.5 text-xs font-medium text-slate-600 sm:gap-x-6 sm:text-sm dark:text-slate-300">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className={`whitespace-nowrap ${navLink}`}>
              {item.label}
            </a>
          ))}
          <PortfolioThemeToggle />
        </div>
      </nav>
    </div>
  );
}
