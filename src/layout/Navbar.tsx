import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { portfolio } from "../data/portfolio";
import { routes } from "../routes";
import { scrollToSection } from "../utils/scrollToSection";

const navItems = [
  { to: routes.home, sectionId: "home", label: "Home" },
  { to: routes.about, sectionId: "about", label: "About" },
  { to: routes.projects, sectionId: "projects", label: "Projects" },
  { to: routes.skills, sectionId: "skills", label: "Skills" },
  { to: routes.highlights, sectionId: "stats", label: "Highlights" },
  { to: routes.contact, sectionId: "contact", label: "Contact" },
] as const;

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (pathname !== routes.home) return;

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const offset = 150;
      let current = "home";

      for (const item of navItems) {
        const el = document.getElementById(item.sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = item.sectionId;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = "contact";
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (pathname === routes.home) {
      setActiveSection(sectionId);
    }
    scrollToSection(sectionId, pathname, navigate);
  };

  const isItemActive = (item: (typeof navItems)[number]) => {
    if (pathname === routes.home) {
      return activeSection === item.sectionId;
    }
    return pathname === item.to;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="cursor-pointer bg-transparent p-0 text-xl font-bold tracking-tight text-white transition-colors duration-200 hover:text-emerald-300"
          aria-label="Ahad Suleman - Go to home"
        >
          <img src="favicon.png" alt="" height={70} width={70}/>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = isItemActive(item);
            return (
              <button
                key={item.to}
                type="button"
                onClick={() => handleNavClick(item.sectionId)}
                className={[
                  "cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200",
                  active
                    ? "bg-white/15 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white",
                ].join(" ")}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={portfolio.resumeUrl}
            download="ahad_suleman_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-xl border border-white/15 bg-transparent px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:border-emerald-300/40 hover:bg-white/[0.06] md:inline-flex"
          >
            <Download className="h-3.5 w-3.5 text-emerald-200" />
            CV
          </a>

          <button
            type="button"
            onClick={() => handleNavClick("contact")}
            className="hidden cursor-pointer rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition-colors duration-200 hover:bg-slate-100 md:inline-flex"
          >
            Let’s talk
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors duration-200 hover:bg-white/10 md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          className="border-t border-white/10 bg-slate-950/95 px-6 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="grid gap-1">
            {navItems.map((item) => {
              const active = isItemActive(item);
              return (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => handleNavClick(item.sectionId)}
                  className={[
                    "w-full cursor-pointer rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors duration-200",
                    active
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white",
                  ].join(" ")}
                >
                  {item.label}
                </button>
              );
            })}
            <a
              href={portfolio.resumeUrl}
              download="ahad_suleman_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-transparent px-3.5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-emerald-300/40 hover:bg-white/[0.06]"
            >
              <Download className="h-4 w-4 text-emerald-200" />
              Download CV
            </a>
            <button
              type="button"
              onClick={() => handleNavClick("contact")}
              className="mt-1 w-full cursor-pointer rounded-xl bg-emerald-300 px-3.5 py-2.5 text-center text-sm font-semibold text-slate-950 transition-colors duration-200 hover:bg-emerald-200"
            >
              Let’s talk
            </button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
