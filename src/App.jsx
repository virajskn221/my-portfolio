import { useCallback, useEffect, useMemo, useState } from "react";

import Preloader from "./components/Preloader.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import NetworkCanvas from "./components/NetworkCanvas.jsx";
import TopBar from "./components/TopBar.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Skills from "./components/Skills.jsx";
import AIWorkflow from "./components/AIWorkflow.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import ComponentLab from "./components/ComponentLab.jsx";
import Learning from "./components/Learning.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import BackToTop from "./components/BackToTop.jsx";
import CommandPalette from "./components/CommandPalette.jsx";

import { ACCENTS } from "./data.js";

export default function App() {
  const [ready, setReady] = useState(false);       // preloader finished
  const [cmdOpen, setCmdOpen] = useState(false);    // command palette
  const [accent, setAccent] = useState(ACCENTS[0]); // mint by default
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("theme") || "dark"; } catch { return "dark"; }
  });

  // --- Theme: reflect on <html> + persist. Canvas node colour follows theme. ---
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    try { localStorage.setItem("theme", theme); } catch { /* ignore */ }
  }, [theme]);

  const nodeRgb = theme === "light" ? "70,92,120" : "120,150,170";

  // --- Accent: push the chosen colour into the CSS variables the whole UI uses. ---
  useEffect(() => {
    const root = document.documentElement;
    const rgb = accent.rgb;
    root.style.setProperty("--mint", `rgb(${rgb})`);
    root.style.setProperty("--mint-2", `rgb(${rgb})`);
    root.style.setProperty("--mint-dim", `rgba(${rgb},.75)`);
    root.style.setProperty("--mint-glow", `rgba(${rgb},.16)`);
    root.style.setProperty("--line-mint", `rgba(${rgb},.22)`);
  }, [accent]);

  // --- Global ⌘K / Ctrl+K shortcut. ---
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === "light" ? "dark" : "light")),
    []
  );

  const accentRgb = useMemo(() => accent.rgb, [accent]);

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <CustomCursor />
      <ScrollProgress />
      <NetworkCanvas accentRgb={accentRgb} nodeRgb={nodeRgb} />
      <div className="veil" />

      <TopBar theme={theme} onToggleTheme={toggleTheme} onOpenCmd={() => setCmdOpen(true)} />

      <Hero ready={ready} />
      <Marquee />

      <div className="wrap">
        <Skills />
        <AIWorkflow />
        <Experience />
        <Projects />
        <ComponentLab accent={accent} onAccent={setAccent} />
        <Learning />
        <Contact />
        <Footer />
      </div>

      <BackToTop />
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}
