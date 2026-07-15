import { useEffect, useRef, useState } from "react";

/**
 * Observes an element and flips `inView` to true once it enters the viewport.
 * Fires only once (mirrors the original site's reveal-then-unobserve behaviour).
 */
export default function useInView(options = { threshold: 0.16 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect reduced-motion: reveal immediately.
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) {
      setInView(true);
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setInView(true);
          io.unobserve(e.target);
        }
      });
    }, options);

    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, inView];
}
