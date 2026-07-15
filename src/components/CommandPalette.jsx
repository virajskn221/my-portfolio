import { useEffect, useMemo, useRef, useState } from "react";
import { CMDK_ITEMS } from "../data.js";

/**
 * ⌘K / Ctrl+K command palette. `open` and `onClose` are controlled by App so
 * the header button and the global shortcut share one source of truth.
 */
export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return CMDK_ITEMS.filter(
      (it) => it.label.toLowerCase().includes(q) || it.hint.includes(q)
    );
  }, [query]);

  // Reset + focus when opened.
  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      const t = setTimeout(() => inputRef.current?.focus(), 30);
      return () => clearTimeout(t);
    }
  }, [open]);

  const go = (id) => {
    onClose();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Keyboard handling while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((a) => Math.min(a + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
      } else if (e.key === "Enter" && filtered[active]) {
        go(filtered[active].id);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, filtered, active]);

  return (
    <div
      className={`cmdk-overlay ${open ? "open" : ""}`.trim()}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmdk" role="dialog" aria-label="Command palette">
        <div className="cmdk-input-row">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4-4" />
          </svg>
          <input
            ref={inputRef}
            placeholder="Jump to a section…"
            autoComplete="off"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
          />
        </div>
        <div className="cmdk-list">
          {filtered.map((it, i) => (
            <div
              key={it.id}
              className={`cmdk-item ${i === active ? "active" : ""}`.trim()}
              onClick={() => go(it.id)}
              onMouseEnter={() => setActive(i)}
            >
              <span className="l">
                <span className="ic">{it.label[0]}</span>
                {it.label}
              </span>
              <span className="go">{it.hint}&nbsp;&nbsp;↵</span>
            </div>
          ))}
        </div>
        <div className="cmdk-foot">
          <span><kbd>↑↓</kbd> navigate</span>
          <span><kbd>↵</kbd> go</span>
          <span><kbd>esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}
