import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, Github, Monitor, Smartphone } from "lucide-react";
import { Container } from "../components/Container";
import { Reveal } from "../components/Reveal";
import { portfolio, type Project } from "../data/portfolio";

type Viewport = "desktop" | "mobile";

export default function Project() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [isLoading, setIsLoading] = useState(false);

  const openPreview = (project: Project) => {
    if (!project.liveUrl) return;
    setActiveProject(project);
    setViewport("desktop");
    setIsLoading(true);
  };

  const closePreview = () => {
    setActiveProject(null);
    setIsLoading(false);
  };

  useEffect(() => {
    if (!activeProject) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePreview();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  return (
    <section id="projects" className="below-fold-section relative overflow-hidden py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-violet-500/[0.06] blur-3xl" />
      </div>

      <Container className="relative">
        <Reveal index={0}>
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-emerald-200">
                Work
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-white md:text-4xl">
                Selected Projects
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
                Polished frontend builds with responsive UI, reusable components, and modern
                development practices.
              </p>
            </div>
            <a
              href="https://github.com/webdev-ahad"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm font-semibold text-white transition-colors duration-200 hover:border-emerald-300/30 hover:bg-white/[0.08]"
            >
              View all projects <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <div className="grid items-stretch gap-6 md:grid-cols-2">
          {portfolio.projects.map((p, i) => (
            <Reveal key={p.title} index={i} className="flex">
              <article className="gpu-card group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/90 to-slate-950/60 shadow-lg shadow-black/15 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-emerald-400/35">
                <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/[0.04] blur-2xl" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-emerald-500/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                {p.imageUrl ? (
                  p.liveUrl ? (
                    <button
                      type="button"
                      onClick={() => openPreview(p)}
                      className="relative flex aspect-[1.9/1] w-full cursor-pointer items-center justify-center overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.08),rgba(2,6,23,0.92)_55%)]"
                      aria-label={`Open live preview of ${p.title}`}
                    >
                      <img
                        src={p.imageUrl}
                        alt={`${p.title} preview`}
                        className={[
                          "h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]",
                          p.darkOverlay ? "brightness-[0.85]" : "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        loading="lazy"
                        decoding="async"
                      />
                      {p.darkOverlay ? (
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-slate-950/45"
                          aria-hidden
                        />
                      ) : null}
                    </button>
                  ) : (
                    <div className="relative flex aspect-[1.9/1] w-full items-center justify-center overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.08),rgba(2,6,23,0.92)_55%)]">
                      <img
                        src={p.imageUrl}
                        alt={`${p.title} preview`}
                        className={[
                          "h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]",
                          p.darkOverlay ? "brightness-[0.85]" : "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        loading="lazy"
                        decoding="async"
                      />
                      {p.darkOverlay ? (
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-slate-950/45"
                          aria-hidden
                        />
                      ) : null}
                    </div>
                  )
                ) : (
                  <div
                    className="relative flex aspect-[16/10] w-full items-center justify-center border-b border-white/10 bg-gradient-to-br from-slate-900 to-slate-950"
                    aria-hidden
                  >
                    <span className="text-4xl font-bold tracking-tight text-white/10">
                      {p.title.charAt(0)}
                    </span>
                  </div>
                )}

                <div className="relative flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold tracking-tight text-white">{p.title}</h3>
                    {i === 0 ? (
                      <span className="shrink-0 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-2.5 py-1 text-xs font-semibold text-emerald-100">
                        Featured
                      </span>
                    ) : null}
                  </div>
                  <p className="project-card-description mt-3 text-sm leading-relaxed text-slate-400">
                    {p.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-200 transition-colors duration-200 group-hover:border-emerald-300/20 group-hover:bg-emerald-300/[0.06]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {p.highlightsLine ? (
                    <div className="mt-4 space-y-1.5 rounded-2xl border border-white/10 bg-slate-950/45 px-3.5 py-3 text-xs leading-relaxed">
                      <p className="text-slate-300">
                        <span className="font-semibold text-emerald-200">Highlights:</span>{" "}
                        {p.highlightsLine}
                      </p>
                      {p.hardestPart ? (
                        <p className="text-slate-400">
                          <span className="font-semibold text-slate-200">Hardest part:</span>{" "}
                          {p.hardestPart}
                        </p>
                      ) : null}
                    </div>
                  ) : p.highlights?.length ? (
                    <ul className="mt-4 space-y-2 text-xs text-slate-300">
                      {p.highlights.slice(0, 3).map((h) => (
                        <li key={h} className="flex gap-2.5 leading-snug">
                          <span
                            className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${
                              i % 2 === 0 ? "bg-emerald-400" : "bg-violet-400"
                            }`}
                            aria-hidden
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div
                    className={[
                      "mt-auto grid gap-3 pt-5",
                      p.liveUrl && p.codeUrl ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1",
                    ].join(" ")}
                  >
                    {p.liveUrl ? (
                      <button
                        type="button"
                        onClick={() => openPreview(p)}
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-emerald-300 px-3 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-emerald-200"
                      >
                        Live Demo <ExternalLink className="h-4 w-4" />
                      </button>
                    ) : null}
                    {p.codeUrl ? (
                      <a
                        href={p.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-xs font-semibold text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-emerald-300/30 hover:bg-white/10"
                      >
                        Code <Github className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>

      {activeProject?.liveUrl
        ? createPortal(
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-5"
              onClick={closePreview}
              role="presentation"
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`${activeProject.title} live preview`}
                className="mx-auto flex h-full w-full max-w-[1400px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-2xl shadow-black/50"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="flex shrink-0 flex-wrap items-center gap-3 border-b border-white/10 bg-slate-900/90 px-3 py-2.5 sm:px-4">
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
                      aria-hidden
                    />
                    <span className="truncate font-mono text-xs text-slate-300 sm:text-sm">
                      {activeProject.liveUrl}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.04] p-0.5">
                      <button
                        type="button"
                        onClick={() => setViewport("desktop")}
                        className={[
                          "inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold transition-colors",
                          viewport === "desktop"
                            ? "bg-emerald-300 text-slate-950"
                            : "text-slate-300 hover:bg-white/10 hover:text-white",
                        ].join(" ")}
                        aria-pressed={viewport === "desktop"}
                      >
                        <Monitor className="h-3.5 w-3.5" />
                        Desktop
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewport("mobile")}
                        className={[
                          "inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold transition-colors",
                          viewport === "mobile"
                            ? "bg-emerald-300 text-slate-950"
                            : "text-slate-300 hover:bg-white/10 hover:text-white",
                        ].join(" ")}
                        aria-pressed={viewport === "mobile"}
                      >
                        <Smartphone className="h-3.5 w-3.5" />
                        Mobile
                      </button>
                    </div>

                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 text-xs font-semibold text-white transition-colors hover:border-emerald-300/30 hover:bg-white/10"
                    >
                      Open in new tab ↗
                    </a>

                    <button
                      type="button"
                      onClick={closePreview}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-sm text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                      aria-label="Close live preview"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                <div className="relative flex min-h-0 flex-1 items-stretch justify-center bg-slate-950 p-2 sm:p-4">
                  {isLoading ? (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-slate-950/80">
                      <div className="h-9 w-9 animate-spin rounded-full border-2 border-emerald-300/20 border-t-emerald-300" />
                      <p className="text-sm text-slate-300">Loading live preview…</p>
                    </div>
                  ) : null}

                  <div
                    className={[
                      "relative h-full overflow-hidden rounded-xl border border-white/10 bg-white shadow-lg shadow-black/30 transition-[width] duration-300",
                      viewport === "desktop" ? "w-full" : "w-[390px] max-w-full",
                    ].join(" ")}
                  >
                    <iframe
                      key={activeProject.liveUrl}
                      src={activeProject.liveUrl}
                      title={`${activeProject.title} live site`}
                      className="h-full w-full border-0 bg-white"
                      onLoad={() => setIsLoading(false)}
                    />
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
