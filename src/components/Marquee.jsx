import { MARQUEE_ITEMS } from "../data.js";

/** Infinite horizontal ticker of tech keywords (duplicated for a seamless loop). */
export default function Marquee() {
  const strip = MARQUEE_ITEMS.map((t, i) => <span key={i}>{t}</span>);
  return (
    <div className="marquee">
      <div className="marquee-track">
        {strip}
        {strip}
      </div>
    </div>
  );
}
