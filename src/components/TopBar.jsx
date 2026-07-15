import { useEffect, useState } from "react";
import { NAV_LINKS } from "../data.js";

/** Sticky header with scroll-spy active link, theme toggle and ⌘K trigger. */
export default function TopBar({ theme, onToggleTheme, onOpenCmd }) {
  const [active, setActive] = useState("");

  // Scroll-spy: highlight the nav link for the section in view.
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-42% 0px -55% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));
    return () => spy.disconnect();
  }, []);

  const jump = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="topbar">
      <div className="topbar-in">
        <a href="#top" className="brand" onClick={(e) => jump(e, "top")}>
          <span className="logo">V</span> Viraj Srivastav
        </a>
        <nav className="nav">
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              data-hover
              className={active === l.id ? "active" : ""}
              onClick={(e) => jump(e, l.id)}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="tb-right">
          <button
            className="theme-btn"
            onClick={onToggleTheme}
            aria-label="Toggle light/dark theme"
            data-hover
          >
            <svg className="ic-moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
            </svg>
            <svg className="ic-sun" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </button>
          <button className="kbd-btn" onClick={onOpenCmd} data-hover>
            Search <kbd>⌘K</kbd>
          </button>
        </div>
      </div>
    </header>
  );
}
