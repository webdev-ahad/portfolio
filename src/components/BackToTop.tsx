import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const checkScroll = () => {
      rafId = 0;
      setVisible(window.scrollY > 600);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(checkScroll);
    };

    checkScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      style={{
        transform: visible ? "translate3d(0, 0, 0)" : "translate3d(0, 16px, 0)",
      }}
      className={[
        "gpu-card fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-emerald-300/30 bg-slate-900 text-emerald-200 shadow-lg shadow-black/40 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-emerald-300/60 hover:bg-slate-800",
        visible ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
      ].join(" ")}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
