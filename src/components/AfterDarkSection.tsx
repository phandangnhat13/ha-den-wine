import { useEffect, useRef, useState } from "react";
import { AFTER_DARK } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { asset, imgSrc } from "../lib/assets";
import type { CSSVars } from "../lib/css";
import KickerRow from "./KickerRow";
import Picture from "./Picture";

/**
 * Vertical bar film. Muted, no controls bar: it loops while in view (unless the
 * reader prefers reduced motion) and has an explicit play/pause button.
 */
function BarFilm() {
  const { behind } = AFTER_DARK;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduce || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const p = v.play();
            if (p) p.catch(() => undefined);
          } else {
            v.pause();
          }
        });
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => {
      io.disconnect();
      v.pause();
    };
  }, [reduce]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      const p = v.play();
      if (p) p.catch(() => undefined);
    } else {
      v.pause();
    }
  };

  return (
    <figure className="barfilm" data-reveal="clip">
      <div className="barfilm__frame">
        <video
          ref={videoRef}
          className="barfilm__video"
          muted
          loop
          playsInline
          preload="metadata"
          poster={imgSrc(behind.videoPoster, [540, 1080])}
          width={1080}
          height={1920}
          aria-label="Short looping film of the Lam Thao bottle, a shot glass of amber spirit and a coral-red highball cocktail on the bar at Bar Station, Hanoi."
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={asset(behind.videoSrc)} type="video/mp4" />
        </video>

        <span className="barfilm__corner barfilm__corner--tl">{behind.videoLabel}</span>
        <span className="barfilm__corner barfilm__corner--tr">{behind.videoNote}</span>

        <button
          type="button"
          className="barfilm__btn"
          onClick={toggle}
          aria-label={playing ? "Pause the bar film" : "Play the bar film"}
        >
          <span className="barfilm__btn-icon" aria-hidden="true">
            {playing ? (
              <svg viewBox="0 0 16 16" width="13" height="13">
                <rect x="3" y="2" width="3.4" height="12" rx="0.8" fill="currentColor" />
                <rect x="9.6" y="2" width="3.4" height="12" rx="0.8" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" width="13" height="13">
                <path d="M4 2.2v11.6L13.4 8 4 2.2z" fill="currentColor" />
              </svg>
            )}
          </span>
          <span>{playing ? "Pause" : "Play"}</span>
        </button>
      </div>
      <figcaption>{behind.videoCaption}</figcaption>
    </figure>
  );
}

export default function AfterDarkSection() {
  const { behind } = AFTER_DARK;

  return (
    <section id="after-dark" className="dusk" data-theme="dark" aria-labelledby="dusk-title">
      <div className="wrap">
        <KickerRow left={AFTER_DARK.kicker.left} right={AFTER_DARK.kicker.right} dark />
      </div>

      <div className="dusk__intro wrap">
        <h2 id="dusk-title" className="display dusk__title" data-reveal>
          {AFTER_DARK.title}
        </h2>
        <p className="dusk__sub" data-reveal style={{ "--d": "0.08s" } as CSSVars}>
          {AFTER_DARK.sub}
        </p>
      </div>

      <figure className="dusk__band" data-reveal="fade">
        <div className="dusk__band-media">
          <Picture
            name="afterdark-band"
            widths={[1200, 2000]}
            sizes="100vw"
            alt={AFTER_DARK.bandAlt}
            width={2000}
            height={944}
          />
        </div>
        <figcaption className="wrap">
          <span>{AFTER_DARK.bandCaption}</span>
        </figcaption>
      </figure>

      <div className="wrap">
        <div className="behind">
          <BarFilm />

          <div className="behind__copy">
            <span className="tag tag--dark">{behind.kicker}</span>
            <h2 className="display behind__title" data-reveal>
              {behind.title}
            </h2>
            {behind.paragraphs.map((p, i) => (
              <p
                key={i}
                className="behind__p"
                data-reveal
                style={{ "--d": `${0.06 + i * 0.05}s` } as CSSVars}
              >
                {p}
              </p>
            ))}

            <blockquote className="behind__quote" data-reveal>
              <p>{behind.quote}</p>
              <cite>{behind.attribution}</cite>
            </blockquote>

            <dl className="behind__facts">
              {behind.facts.map((f) => (
                <div key={f.label} data-reveal="fade">
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>

            <p className="behind__turn" data-reveal>
              Yet the very traits that disqualified the bottle as wine immediately pointed toward a different market.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
