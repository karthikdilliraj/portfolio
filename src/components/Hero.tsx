import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, animate, useInView } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import { personal, stats } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './ui/icons';
import HeroVisual from './HeroVisual';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setRoleIndex((i) => (i + 1) % personal.roles.length), 2800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pt-32 pb-20 sm:pt-36"
    >
      <div className="relative mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-2xl">
          <motion.div variants={item} className="mb-6 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {personal.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-subtle)]">
              <MapPin size={11} />
              {personal.location}
            </span>
          </motion.div>

          <motion.p
            variants={item}
            className="mb-3 font-mono text-xs tracking-[0.24em] text-[var(--text-subtle)] uppercase"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={item}
            className="text-[2.85rem] leading-[0.98] font-semibold tracking-[-0.04em] text-balance text-[var(--text)] sm:text-7xl lg:text-[4.6rem]"
          >
            {personal.firstName}
            <br />
            <span className="text-gradient">{personal.lastName}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 flex min-h-[2rem] flex-wrap items-baseline gap-x-2 text-lg font-medium text-[var(--text-muted)] sm:text-xl"
          >
            <span>I build</span>
            <span className="relative inline-flex h-[1.6em] overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={personal.roles[roleIndex]}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[var(--accent)]"
                >
                  {personal.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-[15px] leading-relaxed text-[var(--text-subtle)] sm:text-base"
          >
            {personal.summary}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <motion.a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-[var(--text)] px-5 py-3 text-sm font-semibold text-[var(--bg)] shadow-[0_16px_45px_-22px_rgba(0,0,0,0.7)]"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore my work
              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.a>
            <motion.a
              href="/Karthik_Dilliraj_CV.pdf"
              download
              className="group inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text-muted)] backdrop-blur transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--text)]"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Download size={15} className="text-[var(--accent)]" />
              Résumé
            </motion.a>
            <motion.a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-[var(--text-subtle)] transition-colors hover:text-[var(--accent)]"
              whileHover={{ y: -2 }}
            >
              <Mail size={15} />
              Say hi
            </motion.a>
          </motion.div>

          <motion.div variants={item} className="mt-9 flex items-center gap-4">
            <span className="hidden font-mono text-[10px] tracking-[0.2em] text-[var(--text-faint)] uppercase sm:block">
              Find me
            </span>
            <span className="hidden h-px w-8 bg-[var(--border-strong)] sm:block" />
            {[
              { Icon: GithubIcon, href: personal.github, label: 'GitHub' },
              { Icon: LinkedinIcon, href: personal.linkedin, label: 'LinkedIn' },
              { Icon: Mail, href: `mailto:${personal.email}`, label: 'Email' },
            ].map(({ Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-subtle)] transition-all duration-200 hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                aria-label={label}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 grid max-w-md grid-cols-3 divide-x divide-[var(--border)] border-t border-[var(--border)] pt-6"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="px-4 first:pl-0 last:pr-0">
                <p className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[var(--text-subtle)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <HeroVisual />
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[var(--text-faint)] transition-colors hover:text-[var(--accent)] sm:flex"
        aria-label="Scroll to about"
      >
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
