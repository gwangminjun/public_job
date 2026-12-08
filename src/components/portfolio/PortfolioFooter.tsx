import { SectionHeading } from './SectionHeading';

type PortfolioFooterProps = {
  email: string;
  github: string;
  blog: string;
};

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-400 dark:focus-visible:ring-offset-slate-950';

const secondaryPill = `inline-flex items-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 transition-colors hover:border-violet-600 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-violet-400 dark:hover:text-violet-300 motion-reduce:transition-none ${focusRing}`;

export function PortfolioFooter({ email, github, blog }: PortfolioFooterProps) {
  return (
    <footer id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-10">
        <SectionHeading
          id="contact-heading"
          title="Contact"
          description="공공 정보시스템, 데이터 연계, GIS 관련 포지션에 대한 연락을 기다립니다."
        />

        <ul className="mt-9 flex flex-wrap items-center gap-3">
          <li>
            <a
              href={`mailto:${email}`}
              className={`inline-flex items-center break-all rounded-full bg-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-violet-600/20 transition-colors hover:bg-violet-700 dark:hover:bg-violet-500 motion-reduce:transition-none ${focusRing}`}
            >
              이메일 보내기: {email}
            </a>
          </li>
          <li>
            <a href={github} target="_blank" rel="noopener noreferrer" className={secondaryPill}>
              GitHub 프로필 ↗
            </a>
          </li>
          <li>
            <a href={blog} target="_blank" rel="noopener noreferrer" className={secondaryPill}>
              기술 블로그 ↗
            </a>
          </li>
        </ul>

        <p className="mt-16 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          © 양민준
        </p>
      </div>
    </footer>
  );
}
