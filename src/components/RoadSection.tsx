import { ROAD } from "../data/content";
import type { CSSVars } from "../lib/css";
import KickerRow from "./KickerRow";

function HurdleIcon({ kind }: { kind: "circle" | "diamond" | "flower" }) {
  return (
    <span className="hurdle__icon" aria-hidden="true">
      <svg viewBox="0 0 40 40" width="44" height="44" fill="none">
        <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth="1" opacity="0.6" />
        {kind === "circle" && (
          <>
            <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="1" />
            <circle cx="20" cy="20" r="1.7" fill="currentColor" />
          </>
        )}
        {kind === "diamond" && (
          <>
            <rect x="14.2" y="14.2" width="11.6" height="11.6" transform="rotate(45 20 20)" stroke="currentColor" strokeWidth="1" />
            <circle cx="20" cy="20" r="1.6" fill="currentColor" />
          </>
        )}
        {kind === "flower" &&
          Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4;
            return (
              <line
                key={i}
                x1={20 + Math.cos(a) * 3.2}
                y1={20 + Math.sin(a) * 3.2}
                x2={20 + Math.cos(a) * 8}
                y2={20 + Math.sin(a) * 8}
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            );
          })}
      </svg>
    </span>
  );
}

export default function RoadSection() {
  return (
    <section id="road" className="road" data-theme="dark" aria-labelledby="road-title">
      <div className="wrap">
        <KickerRow left={ROAD.kicker.left} right={ROAD.kicker.right} dark />
        <div className="road__head">
          <h2 id="road-title" className="display road__title" data-reveal>
            {ROAD.title}
          </h2>
          <p className="road__lead" data-reveal style={{ "--d": "0.08s" } as CSSVars}>
            {ROAD.lead}
          </p>
        </div>

        <div className="road__grid">
          {ROAD.hurdles.map((h, i) => (
            <article key={h.num} className="hurdle" data-reveal style={{ "--d": `${i * 0.1}s` } as CSSVars}>
              <HurdleIcon kind={h.icon} />
              <div className="hurdle__head">
                <span className="hurdle__num">{h.num}</span>
                <h3 className="hurdle__title">{h.title}</h3>
              </div>
              <ul className="hurdle__points">
                {h.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
