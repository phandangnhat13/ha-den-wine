import { useEffect, useState } from "react";
import { scrollToId } from "../lib/scroll";

/**
 * Floating return-to-top control, appears after the reader has gone one screen
 * deep. On phones it steps aside while the game chapter fills the screen so it
 * never covers the play area.
 */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      let overGame = false;
      if (window.innerWidth <= 760) {
        const play = document.getElementById("play");
        if (play) {
          const r = play.getBoundingClientRect();
          overGame = r.top < vh * 0.5 && r.bottom > vh * 0.5;
        }
      }
      setVisible(y > vh * 1.4 && !overGame);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <button
      type="button"
      className={`totop${visible ? " is-visible" : ""}`}
      onClick={() => scrollToId("top")}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
