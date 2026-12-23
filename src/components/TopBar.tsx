import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { NAV, PRIMARY_NAV } from "../data/content";
import { scrollToId } from "../lib/scroll";

const SECTION_IDS = ["place", "perspective", "craft", "after-dark", "serve", "road", "play", "final"];

type ChromeState = {
  scrolled: boolean;
  dark: boolean;
  activeId: string;
  progress: number;
};

/** Slim reading bar that appears once the hero has been passed. */
export default function TopBar() {
  const [chrome, setChrome] = useState<ChromeState>({ scrolled: false, dark: false, activeId: "", progress: 0 });
  const [open, setOpen] = useState(false);
  const indexBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // On the feature page chapter jumps must clear both the publication header
  // and this reading bar, so widen the scroll offset while the bar is mounted.
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.scrollPaddingTop;
    root.style.scrollPaddingTop = "calc(var(--hdr-h, 64px) + 68px)";
    return () => {
      root.style.scrollPaddingTop = prev;
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    const compute = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const doc = document.documentElement;
      const max = doc.scrollHeight - vh;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      const scrolled = y > vh * 0.58;

      // Which chapter sits under the reading bar (which itself sits below the
      // sticky publication header)? Drives the light/dark skin.
      const hdrH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hdr-h")) || 0;
      const probeY = hdrH + 70;
      let dark = false;
      // Which chapter is the reader currently in (drives the active link)?
      let activeId = "";

      for (const sid of SECTION_IDS) {
        const el = document.getElementById(sid);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= probeY && r.bottom > probeY) dark = el.dataset.theme === "dark";
        if (r.top <= vh * 0.45) activeId = sid;
      }
      if (activeId === "serve" || activeId === "road") activeId = "after-dark";

      setChrome((prev) =>
        prev.scrolled === scrolled &&
        prev.dark === dark &&
        prev.activeId === activeId &&
        Math.abs(prev.progress - progress) < 0.0008
          ? prev
          : { scrolled, dark, activeId, progress },
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Index overlay: lock scroll, focus management, Escape to close.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      indexBtnRef.current?.focus();
    };
  }, [open]);

  const go = useCallback((e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    // Wait for the overlay to release body scroll before scrolling.
    window.setTimeout(() => scrollToId(id), 30);
  }, []);

  const closeAndReturn = useCallback(() => setOpen(false), []);

  return (
    <>
      <header
        className={`topbar${chrome.scrolled ? " is-visible" : ""}${chrome.dark ? " is-dark" : ""}`}
        aria-label="Reading navigation"
      >
        <div className="topbar__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${chrome.progress})` }} />
        </div>
        <div className="topbar__inner wrap">
          <a className="topbar__brand" href="#top" onClick={(e) => go(e, "top")} tabIndex={chrome.scrolled ? 0 : -1}>
            More than <em>wine.</em>
          </a>
          <nav className="topbar__nav" aria-label="Chapters">
            {PRIMARY_NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => go(e, item.id)}
                className={chrome.activeId === item.id ? "is-active" : undefined}
                aria-current={chrome.activeId === item.id ? "location" : undefined}
                tabIndex={chrome.scrolled ? 0 : -1}
              >
                <span>{item.num}</span>
                {item.label}
              </a>
            ))}
          </nav>
          <button
            ref={indexBtnRef}
            type="button"
            className="topbar__index"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="site-index"
            tabIndex={chrome.scrolled ? 0 : -1}
          >
            Index
            <span className="topbar__index-lines" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <div
        id="site-index"
        className={`index${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Story index"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="index__inner wrap">
          <div className="index__top">
            <span className="index__kicker">Index — More than wine</span>
            <button ref={closeBtnRef} type="button" className="index__close" onClick={closeAndReturn}>
              Close
              <svg viewBox="0 0 16 16" aria-hidden="true" width="14" height="14">
                <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.4" fill="none" />
              </svg>
            </button>
          </div>
          <ol className="index__list">
            {NAV.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={(e) => go(e, item.id)}>
                  <span className="index__num">{item.num}</span>
                  <span className="index__title">{item.title}</span>
                  <span className="index__arrow" aria-hidden="true">
                    ↓
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <p className="index__foot">
            Northern Vietnam — Issue 01 · Ha Den Grape Liquor, Lam Thao Cooperative, Phu Tho
          </p>
        </div>
      </div>
    </>
  );
}
