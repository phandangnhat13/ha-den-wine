import { ANATOMY } from "../data/content";
import type { CSSVars } from "../lib/css";
import KickerRow from "./KickerRow";
import Picture from "./Picture";

/** Tall highball glass with garnish, straw and pick — the line drawing the callouts point into. */
function GlassDiagram() {
  return (
    <svg
      className="glass"
      viewBox="0 0 140 420"
      role="img"
      aria-label="Line illustration of the finished highball: a tall glass filled with a coral-red drink, topped with dried citrus, two straws and a cocktail pick."
    >
      <defs>
        <linearGradient id="cocktailGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E79C7F" />
          <stop offset="0.45" stopColor="#C4584C" />
          <stop offset="1" stopColor="#933B44" />
        </linearGradient>
        <clipPath id="glassInner">
          <path d="M34 146 L34 374 Q34 391 51 391 L89 391 Q106 391 106 374 L106 146 Z" />
        </clipPath>
      </defs>

      {/* straws */}
      <g aria-hidden="true" strokeLinecap="round">
        <line x1="46" y1="6" x2="60" y2="62" stroke="#EDE6D4" strokeWidth="5" />
        <line x1="94" y1="2" x2="82" y2="58" stroke="#EDE6D4" strokeWidth="5" opacity="0.85" />
        <line x1="48.5" y1="20" x2="52" y2="32" stroke="rgba(120,60,72,0.8)" strokeWidth="5" />
        <line x1="90.5" y1="16" x2="88" y2="27" stroke="rgba(120,60,72,0.8)" strokeWidth="5" />
      </g>

      {/* liquid */}
      <g clipPath="url(#glassInner)" aria-hidden="true">
        <rect x="30" y="146" width="80" height="250" fill="url(#cocktailGrad)" />
        <rect x="30" y="140" width="80" height="20" fill="#EFB99F" opacity="0.9" />
        <path d="M30 148 Q 40 141 50 148 T 70 148 T 90 148 T 112 148" fill="none" stroke="rgba(255,240,225,0.55)" strokeWidth="1.6" />
        <circle cx="56" cy="304" r="2.2" fill="rgba(255,240,225,0.35)" />
        <circle cx="85" cy="266" r="1.6" fill="rgba(255,240,225,0.3)" />
        <circle cx="68" cy="338" r="2.6" fill="rgba(255,240,225,0.28)" />
        <circle cx="80" cy="212" r="1.8" fill="rgba(255,240,225,0.3)" />
        <circle cx="46" cy="236" r="1.4" fill="rgba(255,240,225,0.3)" />
        <rect x="35" y="56" width="3.2" height="316" rx="1.6" fill="rgba(255,255,255,0.22)" />
      </g>

      {/* garnish: dried citrus wheel */}
      <g aria-hidden="true">
        <circle cx="70" cy="52" r="33" fill="rgba(203,138,78,0.6)" stroke="#EDE6D4" strokeWidth="1.2" />
        <circle cx="70" cy="52" r="24" fill="none" stroke="rgba(237,230,212,0.55)" strokeWidth="1" />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <line
              key={i}
              x1={70 + Math.cos(a) * 6}
              y1={52 + Math.sin(a) * 6}
              x2={70 + Math.cos(a) * 23}
              y2={52 + Math.sin(a) * 23}
              stroke="rgba(237,230,212,0.5)"
              strokeWidth="1"
            />
          );
        })}
        <circle cx="70" cy="52" r="5" fill="rgba(237,230,212,0.75)" />
      </g>

      {/* pick + cherries */}
      <g aria-hidden="true">
        <line x1="12" y1="74" x2="128" y2="64" stroke="#EDE6D4" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="16" cy="73.5" r="3" fill="none" stroke="#EDE6D4" strokeWidth="1.2" />
        <circle cx="104" cy="67" r="6" fill="#A34445" />
        <circle cx="118" cy="66" r="5" fill="#8E3B44" />
      </g>

      {/* glass outline */}
      <g aria-hidden="true" fill="none" stroke="#EDE6D4" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
        <path d="M30 40 L30 372 Q30 394 52 394 L88 394 Q110 394 110 372 L110 40" />
        <line x1="30" y1="40" x2="110" y2="40" strokeWidth="1.4" />
        <line x1="30" y1="396" x2="110" y2="396" stroke="rgba(237,230,212,0.25)" strokeWidth="1" />
      </g>
    </svg>
  );
}

export default function AnatomySection() {
  const { ingredients } = ANATOMY;

  return (
    <section id="serve" className="anatomy" data-theme="dark" aria-labelledby="serve-title">
      <div className="wrap">
        <KickerRow left={ANATOMY.kicker.left} right={ANATOMY.kicker.right} dark />
        <h2 id="serve-title" className="display anatomy__title" data-reveal>
          {ANATOMY.title}
        </h2>
        <p className="anatomy__lead" data-reveal>
          {ANATOMY.lead}
        </p>

        <div className="anatomy__grid">
          <figure className="anatomy__photo" data-reveal="clip">
            <Picture
              name="anatomy-cocktail"
              widths={[700, 1200]}
              sizes="(max-width: 960px) 94vw, 640px"
              alt={ANATOMY.imageAlt}
              width={1200}
              height={899}
              loading="eager"
            />
            <figcaption>{ANATOMY.imageCaption}</figcaption>
          </figure>

          <div className="anatomy__diagram" data-reveal style={{ "--d": "0.1s" } as CSSVars}>
            <GlassDiagram />
            <ol className="ingredients">
              {ingredients.map((ing, i) => (
                <li key={ing.num} style={{ "--i": i } as CSSVars}>
                  <span className="ingredients__dot" aria-hidden="true" />
                  <div className="ingredients__head">
                    <span className="ingredients__num">{ing.num}</span>
                    <h3 className="ingredients__name">{ing.name}</h3>
                  </div>
                  <p className="ingredients__text">{ing.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="anatomy__foot">
          <p className="anatomy__note" data-reveal>
            {ANATOMY.note}
          </p>
          <p className="anatomy__fine">{ANATOMY.footnote}</p>
        </div>
      </div>
    </section>
  );
}
