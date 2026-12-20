import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectCategories, projects } from '../data/portfolio';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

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
                Things I&apos;ve <span className="text-accent">built</span>.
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
                whileHover={{ y: -2 }}
                className={`card group flex flex-col rounded-2xl p-6 ${
                  project.id === 'ai-validator'
                    ? 'lg:col-span-full lg:p-8'
                    : project.featured
                      ? 'lg:col-span-2'
                      : ''
                }`}
              >
                <div className="flex items-center gap-2">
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
                          <span key={tech} className="chip">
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
                        <span key={tech} className="chip">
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
