import { ArrowRight, Download, MapPin } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Container } from "../components/Container";
import { QuickStatRows } from "../components/QuickStatRows";
import { Reveal } from "../components/Reveal";
import { portfolio } from "../data/portfolio";
import { scrollToSection } from "../utils/scrollToSection";

export default function Hero() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <section id="home" className="relative overflow-hidden">
      {/* background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-28 left-1/2 h-72 w-[46rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-500/18 via-violet-500/10 to-fuchsia-500/8 blur-3xl" />
        <div className="absolute bottom-10 right-0 h-64 w-64 rounded-full bg-emerald-500/8 blur-3xl" />
      </div>

      <Container className="relative py-16 sm:py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-[1.12fr_0.88fr] lg:gap-16">
          <Reveal immediate index={0} className="min-w-0">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              <span className="truncate">{portfolio.heroBadge}</span>
            </div>

            <h1 className="mt-6 break-words text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              <span className="bg-gradient-to-r from-white via-emerald-100 to-violet-200 bg-clip-text text-transparent">
                {portfolio.name}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
              {portfolio.summary}
            </p>

            {/* Proof line in pills */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {portfolio.heroProofStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-200"
                >
                  {tech}
                </span>
              ))}
              <span className="text-xs text-slate-500" aria-hidden>
                |
              </span>
              <span className="rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                {portfolio.heroProofShipped}
              </span>
            </div>

            <div className="mt-5 inline-flex items-center gap-2 text-sm text-slate-400">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>{portfolio.location}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("projects", pathname, navigate)}
                className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-emerald-300 px-5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/15 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-emerald-200"
              >
                View projects <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("contact", pathname, navigate)}
                className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-transparent px-5 text-sm font-semibold text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-emerald-300/40 hover:bg-white/[0.06]"
              >
                Get in touch
              </button>
              <a
                href={portfolio.resumeUrl}
                download="ahad_suleman_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 bg-transparent px-5 text-sm font-semibold text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-emerald-300/40 hover:bg-white/[0.06]"
              >
                <Download className="h-4 w-4 text-emerald-200" />
                Download CV
              </a>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {portfolio.socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-xl border border-white/10 bg-slate-900/50 px-3 text-xs font-medium text-slate-200 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                  >
                    <Icon className="h-4 w-4 text-emerald-200" />
                    {s.label}
                  </a>
                );
              })}
            </div>
          </Reveal>

          <Reveal immediate index={1} className="min-w-0 md:w-full md:justify-self-end">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-emerald-500/18 to-violet-500/10 blur-2xl" />
              <div className="gpu-card relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/88 to-slate-950/65 p-5 shadow-2xl shadow-black/30 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-emerald-300/20">
                <div className="pointer-events-none absolute -right-12 top-0 h-32 w-32 rounded-full bg-emerald-400/10 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-violet-400/10 blur-2xl" />
                <div className="relative grid gap-4">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold tracking-tight text-white">
                      Quick highlights
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-slate-400">
                      2026
                    </div>
                  </div>
                  <QuickStatRows className="grid gap-2.5" variant="hero" />
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-slate-200">
                    Clean UI, smooth UX, and production-minded React builds.
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
