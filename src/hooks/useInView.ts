import { useEffect, useRef, useState } from "react";

type UseInViewOptions = IntersectionObserverInit & {
  /** If true, stops observing after first time it becomes visible */
  once?: boolean;
};

export default function useInView<T extends Element>(options: UseInViewOptions = {}) {
  const {
    once = true,
    threshold = 0.15,
    root = null,
    rootMargin = "0px 0px -50px 0px",
  } = options;
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsInView(true);
          if (once) observer.unobserve(el);
        }
      },
      { threshold, root, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, root, rootMargin, threshold]);

  return [ref, isInView] as const;
}
