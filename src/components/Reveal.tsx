import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import useInView from "../hooks/useInView";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
const MOBILE_QUERY = "(max-width: 768px)";

function getIsMobileViewport() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(MOBILE_QUERY).matches;
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger index (capped at 80ms increments) */
  index?: number;
  /** Animate immediately on mount (for above-the-fold hero content) */
  immediate?: boolean;
};

/**
 * 60fps reveal animation using only transform: translate3d + opacity,
 * IntersectionObserver (threshold 0.15, rootMargin 0px 0px -50px 0px, once: true),
 * temporary will-change released on animation end, and disabled on mobile (<= 768px).
 */
export function Reveal({ children, className, index = 0, immediate = false }: RevealProps) {
  const [isMobile, setIsMobile] = useState(getIsMobileViewport);
  const [ref, inView] = useInView<HTMLDivElement>({
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px",
    once: true,
  });
  const [isAnimating, setIsAnimating] = useState(() => !getIsMobileViewport() && immediate);

  useEffect(() => {
    const mql = window.matchMedia(MOBILE_QUERY);
    const onChange = () => setIsMobile(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  if (isMobile) {
    return <div className={className}>{children}</div>;
  }

  const visible = immediate || inView;
  const delay = Math.min(index, 6) * 0.08;

  return (
    <motion.div
      ref={immediate ? undefined : ref}
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.4, delay, ease: EASE_OUT_EXPO }}
      transformTemplate={({ y }) =>
        `translate3d(0, ${typeof y === "number" ? `${y}px` : (y ?? "0px")}, 0)`
      }
      onAnimationStart={() => setIsAnimating(true)}
      onAnimationComplete={() => setIsAnimating(false)}
      style={{
        willChange: isAnimating ? "transform, opacity" : "auto",
        backfaceVisibility: "hidden",
      }}
    >
      {children}
    </motion.div>
  );
}
