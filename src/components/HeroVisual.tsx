import Reveal from './ui/Reveal';

export default function HeroVisual() {
  return (
    <Reveal className="mx-auto w-full max-w-[420px]" delay={0.25}>
      <div className="border border-[var(--border-strong)] bg-[var(--bg-alt)] p-3 sm:p-4">
        <div className="relative grid aspect-[5/4] place-items-center overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
          <div
            aria-hidden="true"
            className="absolute aspect-square w-[66%] rounded-full border border-[var(--border)]"
          />
          <div
            aria-hidden="true"
            className="absolute aspect-square w-[56%] rounded-full border border-[var(--border-strong)]"
          />
          <span
            aria-hidden="true"
            className="display-serif relative pr-2 text-[clamp(4.5rem,12vw,8rem)] leading-none tracking-[-0.08em] text-[var(--accent)]"
          >
            KD
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 pt-3 text-xs text-[var(--text-muted)] sm:pt-4">
          <span>Currently at Averian</span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Visual inspection AI
          </span>
        </div>
      </div>
    </Reveal>
  );
}
