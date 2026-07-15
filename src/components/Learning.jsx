import Reveal from "./Reveal.jsx";
import { LEARNING, EDUCATION } from "../data.js";

export default function Learning() {
  return (
    <section id="learning">
      <Reveal>
        <span className="eyebrow">Roadmap</span>
        <h2 className="sec">On my watchlist.</h2>
        <p className="sec-sub">
          What I&apos;m actively learning next — and the foundation behind it.
        </p>
      </Reveal>
      <div className="split">
        <Reveal className="panel mini-panel">
          <h3><span className="mint">◆</span> Currently learning</h3>
          <div className="watch">
            {LEARNING.map((l) => (
              <div className="watch-row" key={l.name}>
                <span className="n">{l.name}</span>
                <span className="s">{l.state}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="panel mini-panel">
          <h3><span className="mint">◆</span> Education</h3>
          {EDUCATION.map((e) => (
            <div className="edu-item" key={e.deg}>
              <div className="deg">{e.deg}</div>
              <div className="uni">{e.uni}</div>
              <div className="yr">{e.yr}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
