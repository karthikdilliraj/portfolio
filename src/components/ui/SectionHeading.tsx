import Reveal from './Reveal';

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: 'center' | 'left';
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <Reveal className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div
        className={`mb-4 flex items-center gap-3 ${centered ? 'justify-center' : 'justify-start'}`}
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[var(--accent)]" />
        <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-[var(--accent)] uppercase">
          {eyebrow}
        </span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[var(--accent)]" />
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-balance text-[var(--text)] sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[var(--text-subtle)]">{description}</p>
      )}
    </Reveal>
  );
}
