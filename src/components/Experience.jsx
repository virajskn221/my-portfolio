import Reveal from "./Reveal.jsx";
import { EXPERIENCE } from "../data.js";

export default function Experience() {
  return (
    <section id="experience">
      <Reveal>
        <span className="eyebrow">Transaction history</span>
        <h2 className="sec">Where I&apos;ve shipped.</h2>
        <p className="sec-sub">A statement of roles — most recent on top.</p>
      </Reveal>
      <Reveal className="tx-list">
        <div className="tx-head">
          <span>Period</span>
          <span>Role &amp; scope</span>
          <span>Type</span>
        </div>
        {EXPERIENCE.map((x, i) => (
          <div className="tx" key={i}>
            <div className="date">
              {x.now ? <span className="now">{x.date[0]}</span> : x.date[0]}
              <br />
              {x.date[1]}
            </div>
            <div>
              <div className="role">{x.role}</div>
              <div className="co">{x.co}</div>
              <ul>
                {x.points.map((p, j) => (
                  <li key={j}>{p}</li>
                ))}
              </ul>
              <div className="stack">
                {x.stack.map((s) => (
                  <span className="chip" key={s}>{s}</span>
                ))}
              </div>
            </div>
            <div className="amt">{x.amt}</div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
