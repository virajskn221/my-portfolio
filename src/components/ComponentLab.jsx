import { useState } from "react";
import Reveal from "./Reveal.jsx";
import { ACCENTS, EMAIL } from "../data.js";

/**
 * A live playground. Accent selection lifts to App (recolours the whole site
 * + canvas); elevation and radius stay local to the preview card.
 */
export default function ComponentLab({ accent, onAccent }) {
  const [elev, setElev] = useState(false);
  const [radius, setRadius] = useState(16);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(EMAIL).then(done).catch(done);
    } else {
      done();
    }
  };

  return (
    <section id="lab">
      <Reveal>
        <span className="eyebrow">Component lab</span>
        <h2 className="sec">Live, not just claimed.</h2>
        <p className="sec-sub">
          Real interactive UI — go ahead, poke at it. Every control below is
          hand-built and changes this page in real time.
        </p>
      </Reveal>
      <div className="lab-grid">
        <Reveal className="panel lab-panel">
          <div className="lab-h">Controls</div>

          <div className="ctl">
            <div className="ctl-label">
              <span>Accent color — recolors the whole site</span>
              <span className="v">{accent.name}</span>
            </div>
            <div className="swatches">
              {ACCENTS.map((a) => (
                <div
                  key={a.hex}
                  className={`sw ${accent.hex === a.hex ? "on" : ""}`.trim()}
                  style={{ background: a.hex }}
                  data-hover
                  onClick={() => onAccent(a)}
                />
              ))}
            </div>
          </div>

          <div className="ctl">
            <div className="ctl-label">
              <span>Elevation</span>
              <span className="v">{elev ? "On" : "Off"}</span>
            </div>
            <div
              className={`switch ${elev ? "on" : ""}`.trim()}
              data-hover
              onClick={() => setElev((v) => !v)}
            >
              <div className="knob" />
            </div>
          </div>

          <div className="ctl">
            <div className="ctl-label">
              <span>Corner radius</span>
              <span className="v">{radius}px</span>
            </div>
            <input
              type="range"
              className="rng"
              min="0"
              max="40"
              value={radius}
              data-hover
              onChange={(e) => setRadius(+e.target.value)}
            />
          </div>
        </Reveal>

        <Reveal className="panel lab-panel lab-preview">
          <div
            className={`preview-card ${elev ? "elev" : ""}`.trim()}
            style={{ borderRadius: radius + "px" }}
          >
            <span className="pc-badge">LIVE PREVIEW</span>
            <div className="pc-title">Interactive card</div>
            <div className="pc-sub">Change the controls — I react instantly.</div>
            <button className="pc-btn" data-hover>Primary action</button>
          </div>
          <button
            className={`copy-btn ${copied ? "copied" : ""}`.trim()}
            data-hover
            onClick={copyEmail}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15V5a2 2 0 012-2h10" />
            </svg>
            {copied ? " Copied!" : " Copy my email"}
          </button>
        </Reveal>
      </div>
    </section>
  );
}
