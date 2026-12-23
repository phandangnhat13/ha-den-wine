import { FINAL } from "../data/content";
import type { CSSVars } from "../lib/css";
import Picture from "./Picture";

/**
 * Closing chapter of the Ha Den feature ("The final note").
 * The publication-wide footer (SiteFooter) follows on the feature route.
 */
export default function ClosingSection() {
  return (
    <section id="final" className="final" data-theme="light" aria-labelledby="final-title">
      <figure className="final__banner" data-reveal="fade">
        <Picture
          name="closing-banner"
          widths={[1400, 2400]}
          sizes="(max-width: 1366px) 100vw, 1366px"
          alt={FINAL.bannerAlt}
          width={2400}
          height={837}
        />
        <figcaption className="wrap">
          <span>{FINAL.bannerCaption}</span>
        </figcaption>
      </figure>

      <div className="wrap final__inner">
        <p className="tag final__label" data-reveal="fade">
          {FINAL.label}
        </p>
        <h2 id="final-title" className="display final__title" data-reveal>
          {FINAL.title}
        </h2>

        <div className="final__body">
          {FINAL.paragraphs.map((p, i) => (
            <p
              key={i}
              className={i === 0 ? "final__lead" : "final__p"}
              data-reveal
              style={{ "--d": `${0.05 + i * 0.06}s` } as CSSVars}
            >
              {p}
            </p>
          ))}
        </div>

        <div className="final__statement" data-reveal>
          <span className="final__rule" aria-hidden="true" />
          <p>{FINAL.statement}</p>
        </div>
      </div>
    </section>
  );
}
