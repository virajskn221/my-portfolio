import { useEffect, useRef, useState } from "react";

/**
 * Counts up to 100 then fades out. Calls onDone() when finished so the hero
 * can kick off its scramble + typewriter animations.
 */
export default function Preloader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const firedRef = useRef(false);

  useEffect(() => {
    let value = 0;
    const finish = () => {
      if (firedRef.current) return;
      firedRef.current = true;
      setDone(true);
      onDone?.();
    };

    const t = setInterval(() => {
      value += Math.random() * 14 + 4;
      if (value >= 100) {
        value = 100;
        clearInterval(t);
        setTimeout(finish, 450);
      }
      setPct(Math.floor(value));
    }, 110);

    // Safety fallback: reveal after 3.4s even if the interval stalls.
    const fallback = setTimeout(finish, 3400);

    return () => {
      clearInterval(t);
      clearTimeout(fallback);
    };
  }, [onDone]);

  return (
    <div id="pre" className={done ? "done" : ""}>
      <div className="pre-num">
        <span>{pct}</span>
      </div>
      <div className="pre-bar">
        <i style={{ width: pct + "%" }} />
      </div>
      <div className="pre-label">Compiling interface</div>
    </div>
  );
}
