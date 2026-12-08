type SectionHeadingProps = {
  /** Heading id, referenced by the section's `aria-labelledby`. */
  id: string;
  /** Rendered with a trailing accent-colored period. */
  title: string;
  description?: string;
  level?: 'h1' | 'h2';
};

export function SectionHeading({ id, title, description, level = 'h2' }: SectionHeadingProps) {
  const Heading = level;

  return (
    <>
      <Heading
        id={id}
        className={`break-words font-black tracking-tight text-slate-950 dark:text-slate-50 ${
          level === 'h1'
            ? 'text-balance text-[2rem] leading-[1.2] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]'
            : 'text-3xl sm:text-4xl lg:text-[2.75rem]'
        }`}
      >
        {title}
        <span className="text-violet-600 dark:text-violet-400">.</span>
      </Heading>
      {description && <p className="mt-4 max-w-3xl leading-7 text-slate-600 dark:text-slate-400">{description}</p>}
    </>
  );
}
