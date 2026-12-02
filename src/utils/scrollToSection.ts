import type { NavigateFunction } from "react-router-dom";
import { routes } from "../routes";

/**
 * Smoothly scrolls to a section on the home page, navigating to `/` first if on a sub-route.
 */
export function scrollToSection(
  sectionId: string,
  pathname: string,
  navigate: NavigateFunction,
) {
  if (pathname !== routes.home) {
    navigate(routes.home, { state: { scrollTo: sectionId } });
    return;
  }

  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

