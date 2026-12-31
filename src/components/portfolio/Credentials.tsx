import Link from 'next/link';
import type {
  CredentialGroup,
  EducationItem,
  SideProject,
  SkillGroup,
} from '@/app/portfolio/portfolio-data';
import { CheckItem } from './CheckItem';
import { SectionHeading } from './SectionHeading';

type CredentialsProps = {
  skillGroups: SkillGroup[];
  education: EducationItem[];
  credentialGroups: CredentialGroup[];
  sideProjects: SideProject[];
  activities: string[];
};

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-400 dark:focus-visible:ring-offset-slate-900';

const cardLink = `group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition-colors hover:border-violet-600 dark:border-slate-800 dark:bg-slate-950/70 dark:hover:border-violet-400 motion-reduce:transition-none ${focusRing}`;

export function Credentials({
  skillGroups,
  education,
  credentialGroups,
  sideProjects,
  activities,
}: CredentialsProps) {
  return (
    <>
      <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-20 bg-slate-50 py-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <SectionHeading id="skills-heading" title="Skills" description="업무에서 사용한 기술과 개인 프로젝트·학습에서 다룬 기술입니다." />

          <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-950/70"
              >
                <dt className="text-sm font-bold text-slate-950 dark:text-slate-50">{group.label}</dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="break-words rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="education-heading" className="bg-white py-20 lg:py-24 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <SectionHeading id="education-heading" title="Education" description="학력과 자격입니다." />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-6 dark:border-slate-800 dark:bg-slate-900/60">
              <h3 className="text-lg font-bold text-slate-950 dark:text-slate-50">학력</h3>
              <ul className="mt-5 space-y-5">
                {education.map((item) => (
                  <li key={item.school}>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.period}</p>
                    <p className="mt-1 break-words font-bold text-slate-900 dark:text-slate-100">{item.school}</p>
                    <p className="mt-0.5 break-words text-sm text-slate-600 dark:text-slate-300">
                      {item.program} · <span className="font-semibold text-violet-700 dark:text-violet-400">{item.status}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-6 dark:border-slate-800 dark:bg-slate-900/60">
              <h3 className="text-lg font-bold text-slate-950 dark:text-slate-50">자격</h3>
              <div className="mt-5 space-y-5">
                {credentialGroups.map((group) => (
                  <div key={group.label}>
                    <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">{group.label}</h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                      {group.items.map((item) => (
                        <li key={item} className="break-words">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="side-projects-heading" className="bg-slate-50 py-20 lg:py-24 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            id="side-projects-heading"
            title="Side Projects"
            description="개인 프로젝트와 활동입니다."
          />

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {sideProjects.map((project, index) => {
              const spanClass =
                sideProjects.length === 5
                  ? index < 3
                    ? 'lg:col-span-2'
                    : 'lg:col-span-3'
                  : 'lg:col-span-2';

              const body = (
                <>
                  <h3 className="text-lg font-bold text-slate-950 group-hover:text-violet-600 dark:text-slate-50 dark:group-hover:text-violet-400">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{project.summary}</p>
                  <span className="mt-5 text-sm font-bold text-violet-600 dark:text-violet-400">
                    {project.external ? '새 탭에서 보기 ↗' : '바로가기 →'}
                  </span>
                </>
              );

              return (
                <li key={project.href} className={spanClass}>
                  {project.external ? (
                    <a href={project.href} target="_blank" rel="noopener noreferrer" className={cardLink}>
                      {body}
                    </a>
                  ) : (
                    <Link href={project.href} className={cardLink}>
                      {body}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <ul className="mt-8 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {activities.map((activity) => (
              <CheckItem key={activity}>{activity}</CheckItem>
            ))}
          </ul>

          <Link
            href="/"
            className={`mt-8 inline-block rounded-md text-sm font-bold text-violet-600 hover:underline dark:text-violet-400 ${focusRing}`}
          >
            전체 프로젝트 보기 →
          </Link>
        </div>
      </section>
    </>
  );
}
