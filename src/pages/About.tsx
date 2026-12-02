import { ArrowRight } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Container } from "../components/Container";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { portfolio } from "../data/portfolio";
import { scrollToSection } from "../utils/scrollToSection";

export default function About() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <section id="about" className="below-fold-section relative overflow-hidden py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-1/4 top-0 h-56 w-56 rounded-full bg-emerald-500/[0.06] blur-3xl" />
      </div>

      <Container className="relative">
        <div className="grid items-start gap-8 md:grid-cols-2 lg:gap-12">
          <Reveal index={0}>
            <div className="gpu-card rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/85 to-slate-950/50 p-7 shadow-lg shadow-black/15 transition-colors duration-300 hover:border-white/15">
              <SectionHeading
                eyebrow="About"
                title="Building modern interfaces with care."
                subtitle="I focus on clean code, thoughtful UX, and reliable UI patterns that scale."
              />

              <div className="grid gap-3 text-sm leading-relaxed text-slate-300">
                <p>
                  I am a Frontend Developer who enjoys turning ideas into fast, accessible, and
                  beautiful web experiences. My main tools are React, TypeScript, Tailwind, and
                  modern component patterns.
                </p>
                <p>
                  I like shipping small, polished iterations: clean layouts, consistent spacing,
                  readable typography, and performance-conscious decisions.
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Currently learning
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {portfolio.currentlyLearning.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal index={1}>
            <div className="grid gap-4">
              <div className="gpu-card rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/85 to-slate-950/55 p-6 shadow-lg shadow-black/15">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold tracking-tight text-white">
                    What I can do for you
                  </h3>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-slate-400">
                    Services
                  </span>
                </div>

                <div className="mt-4 grid gap-3">
                  {portfolio.services.map((service, i) => (
                    <button
                      key={service.title}
                      type="button"
                      onClick={() => scrollToSection("projects", pathname, navigate)}
                      className="gpu-card group flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3.5 text-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-emerald-300/30 hover:bg-white/[0.04]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-emerald-300/20 bg-emerald-400/10 text-[11px] font-semibold text-emerald-200">
                            {i + 1}
                          </span>
                          <span className="text-sm font-semibold tracking-tight text-white">
                            {service.title}
                          </span>
                        </div>
                        <div className="mt-1 pl-7 text-xs text-slate-300 sm:text-sm">
                          {service.description}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:text-emerald-200" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="gpu-card rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-emerald-500/12 via-slate-950/30 to-violet-500/12 p-6 shadow-lg shadow-black/10">
                <div className="text-sm font-semibold tracking-tight text-white">Reach me</div>
                <div className="mt-2 break-all text-sm text-slate-300">{portfolio.email}</div>
                <button
                  type="button"
                  onClick={() => scrollToSection("contact", pathname, navigate)}
                  className="mt-4 inline-flex cursor-pointer rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition-colors duration-200 hover:bg-slate-100"
                >
                  Contact
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
