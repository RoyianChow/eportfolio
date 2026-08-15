import { navItems, profile } from "@/data/portfolio";
import { ArrowUp, Code2, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[var(--ink)] px-5 pb-8 pt-12 text-white md:px-8">
      <div className="shell">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-3" aria-label="Back to top">
              <span className="brand-mark" aria-hidden="true">RC</span>
              <span className="font-extrabold tracking-[-0.03em]">{profile.name}</span>
            </a>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              Frontend developer in Toronto building accessible, responsive, and thoughtfully engineered web experiences.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="eyebrow text-slate-500">Explore</p>
            <ul className="mt-5 grid gap-3 text-sm">
              {navItems.slice(0, -1).map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-slate-300 transition hover:text-white">{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-slate-500">Connect</p>
            <div className="mt-5 grid gap-3 text-sm">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-slate-300 transition hover:text-white">
                <Mail className="h-4 w-4" aria-hidden="true" /> Email
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-slate-300 transition hover:text-white">
                <Code2 className="h-4 w-4" aria-hidden="true" /> GitHub
              </a>
              <a href="#home" className="inline-flex items-center gap-2 text-slate-300 transition hover:text-white">
                <ArrowUp className="h-4 w-4" aria-hidden="true" /> Back to top
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Designed and built with Next.js, TypeScript, and care.</p>
        </div>
      </div>
    </footer>
  );
}
