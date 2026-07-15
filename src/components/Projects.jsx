import { useRef } from "react";
import Reveal from "./Reveal.jsx";
import { PROJECTS } from "../data.js";

const ArrowIcon = () => (
  <svg className="arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
    <path d="M7 17L17 7M7 7h10v10" />
  </svg>
);

/** Card that tilts toward the cursor and moves a glow blob under the pointer. */
function TiltCard({ project }) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  const onMove = (e) => {
    const fine = window.matchMedia("(pointer:fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (!fine || reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    cardRef.current.style.transform =
      `rotateY(${(px - 0.5) * 9}deg) rotateX(${(0.5 - py) * 9}deg) translateZ(0)`;
    if (glowRef.current) {
      glowRef.current.style.left = px * r.width + "px";
      glowRef.current.style.top = py * r.height + "px";
    }
  };
  const onLeave = () => {
    cardRef.current.style.transform = "";
  };

  return (
    <Reveal className="tilt" onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="holding" ref={cardRef}>
        <div className="glow" ref={glowRef} />
        <div className="h-top">
          <span className="name">{project.name}</span>
          <span className={`tag ${project.live ? "live" : ""}`.trim()}>{project.tag}</span>
        </div>
        <p className="h-desc">{project.desc}</p>
        <div className="h-stack">
          {project.stack.map((s) => (
            <span className="chip" key={s}>{s}</span>
          ))}
        </div>
        {project.href ? (
          <a className="h-link" href={project.href} target="_blank" rel="noopener" data-hover>
            {project.linkText} <ArrowIcon />
          </a>
        ) : (
          <span className="h-link disabled">{project.linkText}</span>
        )}
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <Reveal>
        <span className="eyebrow">Holdings</span>
        <h2 className="sec">Things I&apos;ve built.</h2>
        <p className="sec-sub">Live products &amp; sites — hover to feel the depth.</p>
      </Reveal>
      <div className="holdings">
        {PROJECTS.map((p) => (
          <TiltCard project={p} key={p.name} />
        ))}
      </div>
    </section>
  );
}
