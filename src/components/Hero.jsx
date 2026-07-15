import { Fragment, useEffect, useRef, useState } from "react";
import { HERO_ROLES, HERO_STATS } from "../data.js";
import useMagnetic from "../hooks/useMagnetic.js";

const SCRAMBLE_CHARS = "!<>-_\\/[]{}—=+*^?#01";

/** One scrambling word — resolves to `text` character by character. */
function Scramble({ text, className = "", start }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!start) return;
    const node = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (reduce) {
      node.textContent = text;
      return;
    }

    let frame = 0, raf;
    const queue = [];
    for (let i = 0; i < text.length; i++) {
      queue.push({
        to: text[i],
        start: Math.floor(Math.random() * 18),
        end: Math.floor(Math.random() * 18) + 18,
        c: null,
      });
    }
    const run = () => {
      let out = "", done = 0;
      for (const q of queue) {
        if (frame >= q.end) { done++; out += q.to; }
        else if (frame >= q.start) {
          if (!q.c || Math.random() < 0.28) q.c = SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          out += `<span style="color:var(--mint)">${q.c}</span>`;
        }
      }
      node.innerHTML = out;
      frame++;
      if (done < queue.length) raf = requestAnimationFrame(run);
      else node.textContent = text;
    };
    run();
    return () => cancelAnimationFrame(raf);
  }, [start, text]);

  return <span className={`scramble ${className}`.trim()} ref={ref}>{text}</span>;
}

/** Rotating typewriter line under the headline. */
function useTypewriter(start) {
  const [html, setHtml] = useState('<span class="cursor">▌</span>');
  useEffect(() => {
    if (!start) return;
    let ri = 0, ci = 0, del = false, timer;
    const tick = () => {
      const t = HERO_ROLES[ri];
      setHtml(t.substring(0, ci) + '<span class="cursor">▌</span>');
      if (!del && ci < t.length) { ci++; timer = setTimeout(tick, 55); }
      else if (del && ci > 0) { ci--; timer = setTimeout(tick, 26); }
      else if (!del) { del = true; timer = setTimeout(tick, 1500); }
      else { del = false; ri = (ri + 1) % HERO_ROLES.length; timer = setTimeout(tick, 350); }
    };
    timer = setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, [start]);
  return html;
}

/** Eased count-up number. */
function Counter({ to, run }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf, st = null;
    const dur = 900;
    const step = (ts) => {
      if (!st) st = ts;
      const p = Math.min((ts - st) / dur, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{n}</>;
}

export default function Hero({ ready }) {
  const roleHtml = useTypewriter(ready);
  const workMag = useMagnetic();
  const resumeMag = useMagnetic();

  return (
    <div className="wrap" id="top">
      <section className="hero">
        <div className="hero-inner reveal in">
          <span className="status-pill">
            <span className="live" /> Currently training at Upmint Solutions
          </span>
          <h1>
            <Scramble text="I engineer" start={ready} />
            <br />
            <Scramble text="interfaces" className="g" start={ready} />{" "}
            <span className="out">for</span>
            <br />
            <Scramble text="fintech." start={ready} />
          </h1>
          <div className="role-line" dangerouslySetInnerHTML={{ __html: roleHtml }} />
          <p className="lede">
            React.js frontend engineer crafting clean, high-performance UI —
            currently building across RBI-compliant Account Aggregator, PFM &amp;
            FIU platforms.
          </p>
          <div className="cta-row">
            <a href="#projects" className="btn btn-primary" ref={workMag} data-hover
               onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}>
              See my work
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a href="/Viraj_Srivastav_Resume.pdf" className="btn btn-ghost" ref={resumeMag} data-hover download>
              Resume
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" />
              </svg>
            </a>
          </div>
          <div className="hero-meta">
            {HERO_STATS.map((s, i) => (
              <Fragment key={i}>
                <div className="m">
                  <div className="n">
                    <Counter to={s.to} run={ready} />
                    {s.plus && <span className="plus">+</span>}
                  </div>
                  <div className="c">{s.caption}</div>
                </div>
                {i < HERO_STATS.length - 1 && <div className="div" />}
              </Fragment>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
