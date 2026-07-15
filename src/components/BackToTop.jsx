import { useEffect, useState } from "react";

/** Round button that appears after scrolling past 600px. */
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      id="toTop"
      className={show ? "show" : ""}
      aria-label="Back to top"
      data-hover
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  );
}
