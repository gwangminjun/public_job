import Link from 'next/link';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2';

const navLink = `rounded-md py-1 transition-colors hover:text-violet-600 motion-reduce:transition-none ${focusRing}`;

const NAV_ITEMS = [
  { href: '#featured', label: 'Cases' },
  { href: '#projects', label: 'Projects' },
  { href: '#career', label: 'Career' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
] as const;

export function PortfolioNav() {
  return (
    <div className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <nav
        aria-label="포트폴리오 메뉴"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-10"
      >
        <Link
          href="/"
          aria-label="프로젝트 허브로 돌아가기"
          className={`shrink-0 text-sm font-black tracking-wide text-slate-950 ${navLink}`}
        >
          MINJUN.Y
        </Link>
        <div className="flex items-center gap-x-3.5 text-xs font-medium text-slate-600 sm:gap-x-6 sm:text-sm">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className={`whitespace-nowrap ${navLink}`}>
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}
