import Reveal from "./Reveal.jsx";
import { AI_CARDS } from "../data.js";

export default function AIWorkflow() {
  return (
    <section id="ai">
      <Reveal>
        <span className="eyebrow">AI-augmented workflow</span>
        <h2 className="sec">Human craft, AI velocity.</h2>
        <p className="sec-sub">
          I pair modern AI tools with hands-on engineering — shipping the same
          quality UI in a fraction of the time. AI handles the grunt work; the
          architecture, polish and judgment stay human.
        </p>
        <div className="ai-banner reveal in">
          <b>~2–3× faster delivery</b>
          <span className="sep">/</span>
          <span>same clean-code standard</span>
          <span className="sep">/</span>
          <span>AI-assisted, human-refined</span>
        </div>
      </Reveal>
      <div className="ai-grid">
        {AI_CARDS.map((c) => (
          <Reveal className="ai-card" key={c.idx}>
            <span className="spark2">{c.spark}</span>
            <span className="idx">{c.idx}</span>
            <h4>{c.title}</h4>
            <p>{c.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
