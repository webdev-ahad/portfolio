import { useLocation, useNavigate } from "react-router-dom";
import { portfolio } from "../data/portfolio";
import { scrollToSection } from "../utils/scrollToSection";

const sectionLinks = [
  { sectionId: "home", label: "Home" },
  { sectionId: "about", label: "About" },
  { sectionId: "projects", label: "Projects" },
  { sectionId: "skills", label: "Skills" },
  { sectionId: "stats", label: "Highlights" },
  { sectionId: "contact", label: "Contact" },
] as const;

export default function Footer() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <footer className="relative border-t border-white/10 bg-slate-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/25 to-transparent" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <div className="text-sm font-semibold text-white">{portfolio.name}</div>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {portfolio.summary}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-300">
              Sections
            </div>
            <div className="mt-3 grid gap-2 text-sm">
              {sectionLinks.map(({ sectionId, label }) => (
                <button
                  key={sectionId}
                  type="button"
                  onClick={() => scrollToSection(sectionId, pathname, navigate)}
                  className="cursor-pointer text-left text-slate-400 transition-colors duration-200 hover:text-white"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-300">
              Links
            </div>
            <div className="mt-3 grid gap-2 text-sm">
              {portfolio.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 transition-colors duration-200 hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="md:text-right">
          <a
            href={portfolio.resumeUrl}
            download="ahad_suleman_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10"
          >
            Download CV
          </a>
          <div className="mt-4 text-xs text-slate-400">
            Built with React + Tailwind - Copyright 2026 Ahad Suleman
          </div>
        </div>
      </div>
    </footer>
  );
}
