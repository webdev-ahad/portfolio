import { Container } from "../components/Container";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { portfolio } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="below-fold-section relative overflow-hidden py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 bottom-1/4 h-56 w-56 rounded-full bg-violet-500/[0.05] blur-3xl" />
      </div>

      <Container className="relative">
        <Reveal index={0}>
          <SectionHeading
            eyebrow="Skills"
            title="Skills"
            subtitle="A focused stack for clean interfaces, fast builds, and maintainable frontend work."
          />
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {portfolio.skills.map((skill, idx) => {
            const accentEmerald = idx % 2 === 0;
            const Icon = skill.icon;
            return (
              <Reveal key={skill.name} index={idx} className="flex">
                <div className="gpu-card group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/85 to-slate-950/60 p-4 shadow-lg shadow-black/20 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-emerald-400/25 sm:rounded-3xl sm:p-5">
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full blur-2xl ${
                      accentEmerald ? "bg-emerald-500/[0.12]" : "bg-violet-500/[0.12]"
                    }`}
                  />
                  <div className="relative flex flex-col items-start gap-3">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] sm:h-10 sm:w-10 sm:rounded-2xl ${
                        accentEmerald ? "text-emerald-200" : "text-violet-200"
                      }`}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold tracking-tight text-white">
                        {skill.name}
                      </div>
                      <div className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
                        {skill.useCase}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-slate-400 sm:text-left sm:text-sm">
          {portfolio.alsoFamiliar}
        </p>
      </Container>
    </section>
  );
}
