import { useEffect, useRef } from "react";

/**
 * Returns a ref to attach to an element to give it a magnetic pull toward
 * the cursor. No-op on touch devices or with reduced motion.
 */
export default function useMagnetic() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer:fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (!fine || reduce) return;

    const move = (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform =
        "translate(" +
        (e.clientX - r.left - r.width / 2) * 0.28 +
        "px," +
        (e.clientY - r.top - r.height / 2) * 0.4 +
        "px)";
    };
    const leave = () => {
      el.style.transform = "";
    };

    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, []);

  return ref;
}
