import type { Strength } from '@/app/portfolio/portfolio-data';
import { SectionHeading } from './SectionHeading';

type ExperienceSummaryProps = {
  strengths: Strength[];
};

export function ExperienceSummary({ strengths }: ExperienceSummaryProps) {
  return (
    <section id="strengths" aria-labelledby="strengths-heading" className="scroll-mt-20 bg-slate-50 py-20 lg:py-24 dark:bg-slate-900">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          id="strengths-heading"
          title="Strengths"
          description="도·시·군 정보시스템의 요구사항 분석, 개발, 서버 설치, 사용자 교육, 유지보수와 장애 대응을 담당하며 반복해서 증명한 세 가지 역량입니다."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {strengths.map((strength, index) => (
            <article
              key={strength.title}
              className="flex min-w-0 flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-950/70"
            >
              <p className="text-sm font-black text-violet-600 dark:text-violet-400">0{index + 1}</p>
              <h3 className="mt-2.5 break-words text-xl font-bold text-slate-950 dark:text-slate-50">{strength.title}</h3>
              <p className="mt-3 flex-1 break-words text-sm leading-6 text-slate-600 sm:text-base sm:leading-7 dark:text-slate-300">
                {strength.summary}
              </p>
              <p className="mt-5 border-t border-slate-100 pt-3 break-words text-xs font-medium leading-5 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                {strength.evidence}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
