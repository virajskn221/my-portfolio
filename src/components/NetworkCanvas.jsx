import { useEffect, useRef } from "react";

/**
 * Ambient particle network drawn on a full-screen canvas.
 * `accentRgb` and `nodeRgb` are read live via refs so recolouring the site
 * (accent swatches) and switching theme update the animation instantly.
 */
export default function NetworkCanvas({ accentRgb, nodeRgb }) {
  const canvasRef = useRef(null);
  const accentRef = useRef(accentRgb);
  const nodeRef = useRef(nodeRgb);

  // Keep the live colour values in sync without restarting the loop.
  useEffect(() => { accentRef.current = accentRgb; }, [accentRgb]);
  useEffect(() => { nodeRef.current = nodeRgb; }, [nodeRgb]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (reduce) return;

    const cv = canvasRef.current;
    const ctx = cv.getContext("2d");
    let W, H, pts = [], raf;
    const mouse = { x: -999, y: -999 };

    const resize = () => {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      const n = Math.min(70, Math.floor((W * H) / 22000));
      pts = [];
      for (let i = 0; i < n; i++) {
        pts.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
        });
      }
    };
    const onMouse = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };

    const draw = () => {
      const ACCENT = accentRef.current;
      const NODE = nodeRef.current;
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        const near = dm < 160;
        ctx.beginPath();
        ctx.arc(p.x, p.y, near ? 2.4 : 1.4, 0, 6.28);
        ctx.fillStyle = near ? `rgba(${ACCENT},.9)` : `rgba(${NODE},.4)`;
        ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 118) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${ACCENT},${0.1 * (1 - d / 118)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
        if (near) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${ACCENT},${0.28 * (1 - dm / 160)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse);
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return <canvas id="net" ref={canvasRef} />;
}
