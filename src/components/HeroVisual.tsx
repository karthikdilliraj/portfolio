import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const rings = [
  { inset: '0%', duration: 'animate-spin-slow', dot: 'top-0 left-1/2 bg-[var(--accent-2)]' },
  {
    inset: '13%',
    duration: 'animate-spin-slower',
    dot: 'top-1/2 left-0 bg-[var(--accent)]',
  },
  {
    inset: '26%',
    duration: 'animate-spin-reverse',
    dot: 'top-1/2 right-0 bg-[var(--accent-3)]',
  },
];

const chips = [
  { label: 'PyTorch', className: 'top-[2%] left-1/2 -translate-x-1/2', delay: '0s' },
  { label: 'React', className: 'top-[46%] -left-2 -translate-y-1/2 sm:-left-4', delay: '1.1s' },
  { label: 'C#/.NET', className: 'top-[46%] -right-2 -translate-y-1/2 sm:-right-4', delay: '2.2s' },
  { label: 'Python', className: 'bottom-[2%] left-1/2 -translate-x-1/2', delay: '0.6s' },
  { label: 'CUDA', className: 'top-[13%] right-[6%]', delay: '1.7s' },
];

export default function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-square w-full max-w-[400px] lg:max-w-[440px]"
    >
      <div
        className="absolute inset-[8%] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, var(--glow-1), var(--glow-3) 60%, transparent 72%)',
        }}
      />

      {rings.map((ring, i) => (
        <div
          key={ring.inset}
          className={`absolute rounded-full border border-dashed border-[var(--border-strong)] ${ring.duration}`}
          style={{ inset: ring.inset, animationDelay: `${i * -6}s` }}
        >
          <span className={`absolute h-2 w-2 rounded-full ${ring.dot}`} />
        </div>
      ))}

      <div className="absolute inset-[26%] rounded-full border border-[var(--border)]" />
      <div className="animate-spin-slow absolute inset-[13%] rounded-full">
        <span className="absolute top-1/2 left-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[var(--accent-3)]" />
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="pulse-ring relative flex h-[34%] w-[34%] items-center justify-center rounded-full">
          <div className="glass flex h-full w-full flex-col items-center justify-center rounded-full shadow-[0_20px_80px_-30px_var(--accent)]">
            <span className="text-gradient text-3xl font-bold tracking-tight sm:text-4xl">KD</span>
            <span className="mt-1 font-mono text-[9px] tracking-[0.28em] text-[var(--text-subtle)] uppercase">
              AI · ML
            </span>
          </div>
        </div>
      </div>

      {chips.map((chip) => (
        <div
          key={chip.label}
          className={`animate-float absolute ${chip.className}`}
          style={{ animationDelay: chip.delay }}
        >
          <span className="glass rounded-full px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--text-muted)] shadow-[0_8px_30px_-16px_rgba(0,0,0,0.6)]">
            {chip.label}
          </span>
        </div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1, duration: 0.6 }}
        className="glass absolute -bottom-1 -left-1 rounded-xl px-3.5 py-2.5 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.8)] sm:-left-3"
      >
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-[11px] font-medium text-[var(--text)]">Currently building</span>
        </div>
        <p className="mt-1 text-[10px] text-[var(--text-subtle)]">Visual inspection AI · Averian</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.15, duration: 0.6 }}
        className="glass absolute -top-1 -right-1 rounded-xl px-3.5 py-2.5 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.8)] sm:-right-3"
      >
        <p className="font-mono text-[10px] tracking-[0.16em] text-[var(--text-subtle)] uppercase">
          Focus
        </p>
        <p className="mt-0.5 text-[11px] font-medium text-[var(--text)]">Applied AI / ML</p>
      </motion.div>
    </motion.div>
  );
}
