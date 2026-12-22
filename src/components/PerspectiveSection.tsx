import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { PERSPECTIVE } from "../data/content";
import { imgSrc } from "../lib/assets";
import type { CSSVars } from "../lib/css";
import KickerRow from "./KickerRow";

const MIN = 8;
const MAX = 92;

/**
 * Draggable before/after comparator.
 * Left of the divider: the packaging promise ("what you might expect").
 * Right of the divider: the liquid's actual traits ("what you discover").
 */
function BeforeAfter() {
  const [split, setSplit] = useState(54);
  const [dragging, setDragging] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = panelRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pct = ((clientX - r.left) / r.width) * 100;
    setSplit(Math.min(MAX, Math.max(MIN, pct)));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    panelRef.current?.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    try {
      panelRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      /* pointer capture may already be released */
    }
  };

  const onKnobKey = (e: KeyboardEvent<HTMLDivElement>) => {
    let next: number | null = null;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = split - 4;
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") next = split + 4;
    else if (e.key === "PageDown") next = split - 10;
    else if (e.key === "PageUp") next = split + 10;
    else if (e.key === "Home") next = MIN;
    else if (e.key === "End") next = MAX;
    if (next !== null) {
      e.preventDefault();
      setSplit(Math.min(MAX, Math.max(MIN, next)));
    }
  };

  const { before, after } = PERSPECTIVE;

  return (
    <div
      ref={panelRef}
      className={`ba${dragging ? " is-dragging" : ""}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={() => setDragging(false)}
    >
      {/* Base layer: what you discover (right) */}
      <div className="ba__pane ba__pane--after">
        <div className="ba__side ba__side--after">
          <span className="ba__tag">{after.tag}</span>
          <h3 className="ba__title">{after.title}</h3>
          <p className="ba__sub">{after.sub}</p>
          <ul className="ba__traits">
            {after.traits.map((t) => (
              <li key={t.label}>
                <span className="ba__trait-label">{t.label}</span>
                <span className="ba__trait-text">{t.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Top layer, clipped from the left: what you might expect */}
      <div
        className="ba__pane ba__pane--before"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      >
        <div className="ba__side ba__side--before">
          <span className="ba__tag">{before.tag}</span>
          <h3 className="ba__title">{before.title}</h3>
          <p className="ba__sub">{before.sub}</p>
          <div className="ba__before-body">
            <figure className="ba__product">
              <img
                src={imgSrc("packaging", [590])}
                width={590}
                height={453}
                alt={before.imageAlt}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </figure>
            <ul className="ba__points">
              {before.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Divider + knob */}
      <div className="ba__handle" style={{ left: `${split}%` }} aria-hidden="true">
        <span className="ba__knob">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="ba__handle-label">Drag</span>
      </div>

      {/* Keyboard/AT control */}
      <div
        className="ba__slider"
        role="slider"
        tabIndex={0}
        aria-label="Compare what you might expect from the label with what you discover in the glass"
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        aria-valuenow={Math.round(split)}
        aria-valuetext={`${Math.round(split)}% packaging, ${Math.round(100 - split)}% actual traits`}
        onKeyDown={onKnobKey}
        style={{ left: `${split}%` }}
      />
    </div>
  );
}

export default function PerspectiveSection() {
  return (
    <section id="perspective" className="persp section-light" data-theme="light" aria-labelledby="persp-title">
      <div className="wrap">
        <KickerRow left={PERSPECTIVE.kicker.left} right={PERSPECTIVE.kicker.right} />
        <h2 id="persp-title" className="display persp__title" data-reveal>
          {PERSPECTIVE.title}
        </h2>

        <div className="persp__panel" data-reveal="fade">
          <BeforeAfter />
          <div className="persp__captions">
            <span>{PERSPECTIVE.captionLeft}</span>
            <span className="persp__captions-hint" aria-hidden="true">
              ← drag to compare →
            </span>
            <span>{PERSPECTIVE.captionRight}</span>
          </div>
        </div>

        <p className="persp__bridge" data-reveal>
          {PERSPECTIVE.bridge}
        </p>
      </div>

      <div className="pullquote">
        <div className="wrap">
          <blockquote className="pullquote__text" data-reveal>
            &ldquo;{PERSPECTIVE.quote}&rdquo;
          </blockquote>
          <p className="pullquote__label" data-reveal style={{ "--d": "0.1s" } as CSSVars}>
            {PERSPECTIVE.quoteLabel}
          </p>
          <p className="pullquote__note" data-reveal style={{ "--d": "0.16s" } as CSSVars}>
            {PERSPECTIVE.quoteNote}
          </p>
        </div>
      </div>
    </section>
  );
}
