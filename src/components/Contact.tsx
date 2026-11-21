import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { personal } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './ui/icons';
import Reveal from './ui/Reveal';

const contactItems = [
  { Icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
  { Icon: Phone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}` },
  { Icon: MapPin, label: 'Location', value: personal.location, href: null },
  { Icon: LinkedinIcon, label: 'LinkedIn', value: 'karthik-dilliraj', href: personal.linkedin },
  { Icon: GithubIcon, label: 'GitHub', value: 'karthikdilliraj', href: personal.github },
];

export default function Contact() {
  return (
    <section id="contact" className="relative px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 backdrop-blur-xl sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, var(--glow-1), var(--glow-3) 55%, transparent 70%)',
              }}
            />
            <div
              aria-hidden="true"
              className="bg-grid pointer-events-none absolute inset-0 opacity-40"
            />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                {personal.availability}
              </span>

              <h2 className="mt-5 max-w-xl text-3xl font-semibold tracking-tight text-balance text-[var(--text)] sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
                Let&apos;s build something <span className="text-gradient">intelligent</span>.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-subtle)] sm:text-base">
                I&apos;m open to senior full-stack and applied AI/ML roles in Ottawa or remote.
                Whether it&apos;s a hard backend problem, a model that needs to reach production, or
                just a good conversation — my inbox is open.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <motion.a
                  href={`mailto:${personal.email}`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center gap-2 rounded-xl bg-[var(--text)] px-5 py-3 text-sm font-semibold text-[var(--bg)] shadow-[0_18px_50px_-24px_rgba(0,0,0,0.8)]"
                >
                  <Mail size={15} />
                  Send an email
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </motion.a>
                <motion.a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text-muted)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--text)]"
                >
                  <LinkedinIcon size={15} />
                  Connect on LinkedIn
                </motion.a>
                <motion.a
                  href="/Karthik_Dilliraj_CV.pdf"
                  download
                  whileHover={{ y: -2 }}
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-[var(--text-subtle)] transition-colors hover:text-[var(--accent)]"
                >
                  Download résumé
                </motion.a>
              </div>

              <div className="mt-10 grid gap-x-8 gap-y-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2 lg:grid-cols-3">
                {contactItems.map(({ Icon, label, value, href }) => {
                  const content = (
                    <>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-hover)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent)]/40">
                        <Icon size={14} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[10px] tracking-wide text-[var(--text-faint)] uppercase">
                          {label}
                        </span>
                        <span className="block truncate text-sm font-medium text-[var(--text-muted)] transition-colors group-hover:text-[var(--text)]">
                          {value}
                        </span>
                      </span>
                    </>
                  );

                  return href ? (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl py-1 transition-colors"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={label} className="group flex items-center gap-3 py-1">
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
