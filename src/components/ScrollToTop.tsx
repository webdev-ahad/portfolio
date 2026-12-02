import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Scrolls to top when the route path changes unless navigating to a specific section. */
export function ScrollToTop() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    const scrollTo = (state as { scrollTo?: string } | null)?.scrollTo;
    if (!scrollTo) {
      window.scrollTo(0, 0);
    }
  }, [pathname, state]);

  return null;
}
