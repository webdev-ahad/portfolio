import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Hero from "./Hero";
import About from "./About";
import Project from "./Project";
import Skills from "./Skills";
import Stats from "./Stats";
import Contact from "./Contact";

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    const sectionId = state?.scrollTo;
    if (!sectionId) return;

    const timer = window.requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      navigate(location.pathname, { replace: true, state: null });
    });

    return () => window.cancelAnimationFrame(timer);
  }, [location.pathname, location.state, navigate]);

  return (
    <>
      <Hero />
      <About />
      <Project />
      <Skills />
      <Stats />
      <Contact />
    </>
  );
}
