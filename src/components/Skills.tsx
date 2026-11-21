import { motion } from 'framer-motion';
import {
  Boxes,
  BrainCircuit,
  Code2,
  Database,
  Server,
  TestTube2,
  type LucideIcon,
} from 'lucide-react';
import { skills } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

type SkillKey = keyof typeof skills;

const categories: { key: SkillKey; label: string; note: string; Icon: LucideIcon }[] = [
  { key: 'languages', label: 'Languages', note: 'Day-to-day', Icon: Code2 },
  { key: 'ml', label: 'ML & Data', note: 'Applied AI', Icon: BrainCircuit },
  { key: 'backend', label: 'Backend & APIs', note: 'Services at scale', Icon: Server },
  { key: 'database', label: 'Databases', note: 'SQL & NoSQL', Icon: Database },
  { key: 'devops', label: 'DevOps', note: 'Ship & operate', Icon: Boxes },
  { key: 'testing', label: 'Testing & Quality', note: 'Confidence to release', Icon: TestTube2 },
];

const marqueeItems = Array.from(new Set(Object.values(skills).flat()));

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Toolbox"
          title={
            <>
              The stack behind the <span className="text-gradient">work</span>.
            </>
          }
          description="A pragmatic mix of languages, ML tooling, and platform engineering — chosen for what a problem actually needs."
        />
      </div>

      <Reveal delay={0.1} className="mt-12">
        <div className="marquee-mask border-y border-[var(--border)] bg-[var(--surface)] py-4">
          <div className="marquee-track items-center gap-8">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center gap-8" aria-hidden={copy === 1}>
                {marqueeItems.map((tech) => (
                  <span key={tech} className="flex items-center gap-8 whitespace-nowrap">
                    <span className="font-mono text-xs tracking-wide text-[var(--text-subtle)]">
                      {tech}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-[var(--accent)]/50" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mx-auto mt-12 max-w-6xl px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ key, label, note, Icon }, index) => (
            <Reveal key={key} delay={index * 0.05} className="h-full">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="card card-glow h-full rounded-2xl p-5 sm:p-6"
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent)]/20 bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon size={16} />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--text)]">{label}</h3>
                      <p className="text-[11px] text-[var(--text-subtle)]">{note}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--text-faint)]">
                    {String(skills[key].length).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {skills[key].map((skill, si) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: si * 0.03, duration: 0.3 }}
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface-hover)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-4 grid gap-4 sm:grid-cols-[1.4fr_1fr]">
            <div className="card rounded-2xl p-6">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--text-subtle)] uppercase">
                Right now
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                Training and integrating CNN anomaly models, benchmarking across NVIDIA (CUDA) and
                Apple Silicon, and prototyping vision-language and segmentation models for
                inspection.
              </p>
            </div>
            <div className="card card-sheen relative overflow-hidden rounded-2xl p-6">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--text-subtle)] uppercase">
                Also comfortable with
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                Java · Spring Boot · Vue 3 · Oracle · IAM · Sentry · ApexCharts · Agile delivery
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
