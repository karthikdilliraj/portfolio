import { ArrowUp } from 'lucide-react';
import { personal } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border)] px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs text-[var(--text-faint)]">
          © {new Date().getFullYear()} {personal.name} · Built with React, TypeScript & Framer
          Motion
        </p>
        <a
          href="#hero"
          className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[var(--text-subtle)] uppercase transition-colors hover:text-[var(--accent)]"
        >
          Back to top
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] transition-all group-hover:-translate-y-0.5 group-hover:border-[var(--accent)]/40">
            <ArrowUp size={12} />
          </span>
        </a>
      </div>
    </footer>
  );
}
