import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectCategories, projects } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

const techColors: Record<string, string> = {
  Python: 'border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  PyTorch: 'border-orange-500/25 bg-orange-500/10 text-orange-700 dark:text-orange-300',
  anomalib: 'border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300',
  'C#/.NET': 'border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  CUDA: 'border-lime-500/25 bg-lime-500/10 text-lime-700 dark:text-lime-300',
  React: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
  'Vue 3': 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  TypeScript: 'border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300',
  'Node.js': 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  GraphQL: 'border-pink-500/25 bg-pink-500/10 text-pink-700 dark:text-pink-300',
  PostgreSQL: 'border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  Redis: 'border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-300',
  Docker: 'border-blue-600/25 bg-blue-600/10 text-blue-700 dark:text-blue-300',
  'Tailwind CSS': 'border-teal-500/25 bg-teal-500/10 text-teal-700 dark:text-teal-300',
  'Framer Motion': 'border-purple-500/25 bg-purple-500/10 text-purple-700 dark:text-purple-300',
};

const getTechColor = (tech: string) =>
  techColors[tech] ?? 'border-[var(--border)] bg-[var(--surface-hover)] text-[var(--text-subtle)]';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Selected work"
            title={
              <>
                Things I&apos;ve <span className="text-gradient">built</span>.
              </>
            }
            description="Production platforms and side projects — from CNN-powered inspection to full-stack apps that handle real money and real users."
          />
          <Reveal delay={0.1}>
            <div className="no-scrollbar flex max-w-full gap-1.5 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 lg:flex-wrap">
              {projectCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`relative shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    activeCategory === category
                      ? 'text-[var(--bg)]'
                      : 'text-[var(--text-subtle)] hover:text-[var(--text)]'
                  }`}
                >
                  {activeCategory === category && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-lg bg-[var(--text)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5 }}
                className={`card card-glow group flex flex-col rounded-2xl p-6 ${
                  project.id === 'ai-validator'
                    ? 'lg:col-span-full lg:p-8'
                    : project.featured
                      ? 'lg:col-span-2'
                      : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-[var(--text-faint)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px w-4 bg-[var(--border-strong)]" />
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--accent)] uppercase">
                    {project.category}
                  </span>
                </div>

                {project.id === 'ai-validator' ? (
                  <div className="mt-4 grid flex-1 gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
                    <div className="flex flex-col">
                      <h3 className="text-2xl font-semibold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                        {project.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-subtle)]">
                        {project.description}
                      </p>
                      <p className="mt-auto pt-5 text-[11px] text-[var(--text-faint)]">
                        {project.role}
                      </p>
                    </div>
                    <div className="flex flex-col lg:border-l lg:border-[var(--border)] lg:pl-10">
                      <ul className="space-y-2">
                        {project.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-subtle)]"
                          >
                            <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${getTechColor(tech)}`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-subtle)]">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.slice(0, 3).map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-subtle)]"
                        >
                          <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${getTechColor(tech)}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <p className="mt-4 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--text-faint)]">
                      {project.role}
                    </p>
                  </>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
