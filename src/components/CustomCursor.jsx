import { useEffect, useRef } from "react";

/**
 * Mint dot that tracks the cursor and a ring that lags behind with easing.
 * The ring grows over any element carrying [data-hover]. Disabled on touch
 * devices / reduced-motion (also hidden via CSS media query).
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer:fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (!fine || reduce) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    let mx = 0, my = 0, rx = 0, ry = 0, raf;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    };
    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    loop();

    const big = () => ring.classList.add("big");
    const small = () => ring.classList.remove("big");
    const hoverEls = document.querySelectorAll("[data-hover]");
    hoverEls.forEach((el) => {
      el.addEventListener("mouseenter", big);
      el.addEventListener("mouseleave", small);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      hoverEls.forEach((el) => {
        el.removeEventListener("mouseenter", big);
        el.removeEventListener("mouseleave", small);
      });
    };
  }, []);

  return (
    <>
      <div className="cur-dot" ref={dotRef} />
      <div className="cur-ring" ref={ringRef} />
    </>
  );
}
