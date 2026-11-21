import { useRef } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Building2, CalendarDays, MapPin } from 'lucide-react';
import { experience } from '../data/portfolio';
import type { Experience as ExperienceType } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

function ExperienceItem({ exp, index }: { exp: ExperienceType; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative pb-10 pl-10 last:pb-0 sm:pl-14"
    >
      <div className="absolute top-2 left-0 flex h-6 w-6 items-center justify-center">
        {exp.current && (
          <span className="absolute h-6 w-6 animate-ping rounded-full bg-[var(--accent)]/25" />
        )}
        <span
          className={`relative h-3 w-3 rounded-full border-2 border-[var(--bg)] ${
            exp.current
              ? 'bg-[var(--accent)] shadow-[0_0_18px_var(--accent)]'
              : 'bg-[var(--text-faint)]'
          }`}
        />
      </div>

      <div className="card card-glow rounded-2xl p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-hover)] text-[var(--accent)]">
              <Building2 size={18} />
            </span>
            <div>
              <h3 className="text-base font-semibold tracking-tight text-[var(--text)] sm:text-lg">
                {exp.role}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                <span className="font-medium text-[var(--accent)]">{exp.company}</span>
                <span className="text-[var(--text-faint)]">·</span>
                <span className="inline-flex items-center gap-1 text-[var(--text-subtle)]">
                  <MapPin size={10} />
                  {exp.location}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {exp.current && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Current
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-hover)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-subtle)]">
              <CalendarDays size={10} />
              {exp.period}
            </span>
          </div>
        </div>

        <p className="mt-4 text-sm text-[var(--text-muted)]">{exp.blurb}</p>

        <ul className="mt-4 space-y-2.5">
          {exp.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[var(--text-subtle)]"
            >
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
          {exp.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 70%', 'end 70%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 28, restDelta: 0.001 });

  return (
    <section id="experience" className="relative px-6 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent" />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Career"
            title={
              <>
                Seven years of <span className="text-gradient">shipping</span>.
              </>
            }
            description="Backend systems, distributed APIs, payments, and now computer vision — each role adding a layer to how I build software."
          />
          <Reveal delay={0.15}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--text)]"
            >
              Work with me
              <ArrowUpRight
                size={14}
                className="text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Reveal>
        </div>

        <div ref={timelineRef} className="relative mt-14">
          <div className="absolute top-0 bottom-0 left-3 w-px bg-[var(--border)] sm:left-[11px]" />
          <motion.div
            style={{ scaleY }}
            className="absolute top-0 bottom-0 left-3 w-px origin-top bg-gradient-to-b from-[var(--accent-2)] via-[var(--accent)] to-[var(--accent-3)] sm:left-[11px]"
          />
          <div className="space-y-0">
            {experience.map((exp, i) => (
              <ExperienceItem key={exp.company} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
