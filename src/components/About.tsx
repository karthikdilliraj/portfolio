import {
  BrainCircuit,
  Layers,
  MapPin,
  Server,
  ShieldCheck,
  Sparkles,
  GraduationCap,
  Briefcase,
} from 'lucide-react';
import { education, focusAreas, personal } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

const iconMap = {
  brain: BrainCircuit,
  server: Server,
  layers: Layers,
} as const;

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="left"
          eyebrow="About"
          title={
            <>
              From resilient backends to <span className="text-gradient">applied AI</span>.
            </>
          }
          description="Seven years of shipping software that has to stay up — now pointed at making computer vision useful in the real world."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <Reveal delay={0.05}>
              <div className="space-y-5 text-[15px] leading-relaxed text-[var(--text-muted)] sm:text-base">
                <p>
                  I started in enterprise Java and identity systems, spent six years building
                  distributed APIs, search, and payments platforms, and now work on{' '}
                  <span className="font-medium text-[var(--text)]">AI Validator</span> at Averian —
                  an AI-powered visual inspection platform where I move between C#/.NET services,
                  Python ML workers, and a React interface.
                </p>
                <p>
                  Most of my work lives in the unglamorous middle of shipping: profiling training on
                  CUDA and Apple Silicon, getting CNN embeddings to route images correctly,
                  designing an event-driven pipeline that retries the way it should, or writing the
                  automated test suite that lets a team release on a Friday. I like systems that are
                  understandable, observable, and fast enough that nobody has to think about them.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <figure className="mt-8 border-l-2 border-[var(--accent)] pl-5">
                <blockquote className="text-lg font-medium tracking-tight text-[var(--text)] sm:text-xl">
                  “Take features from prototype to production — with performance, reliability, and
                  test coverage to back it up.”
                </blockquote>
                <figcaption className="mt-2 font-mono text-[10px] tracking-[0.2em] text-[var(--text-subtle)] uppercase">
                  How I like to work
                </figcaption>
              </figure>
            </Reveal>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {focusAreas.map((area, i) => {
                const Icon = iconMap[area.icon as keyof typeof iconMap];
                return (
                  <Reveal key={area.title} delay={0.1 + i * 0.06} className="h-full">
                    <div className="card card-glow h-full rounded-2xl p-4">
                      <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--accent)]/20 bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Icon size={15} />
                      </span>
                      <h3 className="text-sm font-semibold text-[var(--text)]">{area.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-subtle)]">
                        {area.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal delay={0.15}>
            <div className="space-y-4">
              <div className="card card-glow rounded-2xl p-6">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-sm font-semibold tracking-wide text-[var(--text)]">
                    At a glance
                  </h3>
                  <Sparkles size={15} className="text-[var(--accent)]" />
                </div>
                <dl className="space-y-4 text-sm">
                  {[
                    { Icon: MapPin, label: 'Based in', value: personal.location },
                    { Icon: BrainCircuit, label: 'Focus', value: 'Applied AI / ML · Full Stack' },
                    { Icon: Briefcase, label: 'Experience', value: '7+ years in production' },
                    { Icon: GraduationCap, label: 'Education', value: 'MEng, Carleton University' },
                  ].map(({ Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Icon size={13} />
                      </span>
                      <div>
                        <dt className="text-[11px] text-[var(--text-subtle)]">{label}</dt>
                        <dd className="font-medium text-[var(--text-muted)]">{value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 flex items-center gap-2 border-t border-[var(--border)] pt-4">
                  <ShieldCheck size={14} className="text-emerald-500" />
                  <span className="text-xs text-[var(--text-subtle)]">
                    Permanent Resident · available in Canada
                  </span>
                </div>
              </div>

              {education.map((edu) => (
                <div key={edu.institution} className="card rounded-2xl p-6">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--text)]">
                        {edu.institution}
                      </h3>
                      <p className="mt-0.5 text-xs text-[var(--accent)]">
                        {edu.degree} · {edu.field}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface-hover)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-subtle)]">
                      {edu.period}
                    </span>
                  </div>
                  <span className="inline-flex rounded-full border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)]">
                    GPA {edu.gpa}
                  </span>
                  <ul className="mt-4 space-y-2.5">
                    {edu.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-subtle)]"
                      >
                        <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
