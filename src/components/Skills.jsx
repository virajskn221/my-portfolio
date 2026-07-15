import Reveal from "./Reveal.jsx";
import useInView from "../hooks/useInView.js";
import { DONUT_SEGMENTS, SKILL_GROUPS } from "../data.js";

/** Donut whose arc segments animate their stroke-dasharray when scrolled into view. */
function Donut() {
  const [ref, inView] = useInView();
  return (
    <div className="donut-wrap" ref={ref}>
      <svg width="220" height="220" viewBox="0 0 42 42">
        <circle cx="21" cy="21" r="15.9" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="5" />
        {DONUT_SEGMENTS.map((s, i) => (
          <circle
            key={i}
            cx="21" cy="21" r="15.9" fill="none"
            stroke={s.color} strokeWidth="5" strokeLinecap="round"
            transform="rotate(-90 21 21)"
            style={{ transition: "stroke-dasharray 1s cubic-bezier(.22,1,.36,1)" }}
            strokeDasharray={inView ? `${s.val} ${100 - s.val}` : "0 100"}
            strokeDashoffset={inView ? -s.offset : 0}
          />
        ))}
      </svg>
      <div className="donut-center">
        <span className="big mint">12</span>
        <span className="sm">TECHNOLOGIES</span>
      </div>
    </div>
  );
}

/** A skill bar that fills to `pct`% once its group is visible. */
function Bar({ label, pct, run }) {
  return (
    <div className="bar">
      <div className="bar-top">
        <span>{label}</span>
        <span className="pct">{pct}%</span>
      </div>
      <div className="track">
        <div className="fill" style={{ width: run ? pct + "%" : 0 }} />
      </div>
    </div>
  );
}

function Bars() {
  const [ref, inView] = useInView();
  return (
    <div ref={ref}>
      {SKILL_GROUPS.map((g) => (
        <div className="bar-group" key={g.title}>
          <h4>{g.title}</h4>
          {g.bars.map((b) => (
            <Bar key={b.label} label={b.label} pct={b.pct} run={inView} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <Reveal>
        <span className="eyebrow">Skill allocation</span>
        <h2 className="sec">The stack I hold.</h2>
        <p className="sec-sub">
          My toolkit, weighted like a portfolio — heaviest where I work every day.
        </p>
      </Reveal>
      <div className="alloc-grid">
        <Reveal className="panel donut-card">
          <Donut />
          <div className="legend">
            {DONUT_SEGMENTS.map((s) => (
              <span key={s.label}>
                <i style={{ background: s.color }} />
                {s.label}
              </span>
            ))}
          </div>
        </Reveal>
        <Reveal className="panel bars-card">
          <Bars />
        </Reveal>
      </div>
    </section>
  );
}
