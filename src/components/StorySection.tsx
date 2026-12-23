import type { CSSVars } from "../lib/css";
import { STORY } from "../data/content";
import KickerRow from "./KickerRow";
import Picture from "./Picture";
import VietnamMap from "./VietnamMap";

export default function StorySection() {
  return (
    <section id="place" className="story section-light" data-theme="light" aria-labelledby="place-title">
      <div className="wrap">
        <KickerRow left={STORY.kicker.left} right={STORY.kicker.right} />

        <div className="story__grid">
          <div className="story__text">
            <h2 id="place-title" className="display story__title" data-reveal>
              {STORY.title}
            </h2>
            <p className="story__lead" data-reveal style={{ "--d": "0.08s" } as CSSVars}>
              {STORY.lead}
            </p>
            {STORY.paragraphs.map((p, i) => (
              <p
                key={i}
                className="story__p"
                data-reveal
                style={{ "--d": `${0.12 + i * 0.06}s` } as CSSVars}
              >
                {p}
              </p>
            ))}

            {/* "04 ha" and its canopy photo kept together */}
            <div className="story__proof">
              <div className="story__stat" data-reveal style={{ "--d": "0.3s" } as CSSVars}>
                <span className="story__stat-num">{STORY.stat.value}</span>
                <span className="story__stat-unit">{STORY.stat.unit}</span>
                <span className="story__stat-label">{STORY.stat.label}</span>
              </div>
              <figure className="story__photo story__photo--canopy" data-reveal="clip" style={{ "--d": "0.12s" } as CSSVars}>
                <Picture
                  name="story-canopy"
                  widths={[800, 1600]}
                  sizes="(max-width: 900px) 54vw, 330px"
                  alt={STORY.photos.canopy.alt}
                  width={800}
                  height={450}
                  loading="eager"
                />
                <figcaption>{STORY.photos.canopy.caption}</figcaption>
              </figure>
            </div>
          </div>

          <div className="story__visual">
            <figure className="story__map" data-reveal style={{ "--d": "0.1s" } as CSSVars}>
              <VietnamMap />
              <figcaption className="story__map-caption">{STORY.mapCaption}</figcaption>
            </figure>
            <figure className="story__photo story__photo--basket story__basket-figure" data-reveal="clip" style={{ "--d": "0.12s" } as CSSVars}>
              <Picture
                name="story-basket"
                widths={[480, 760]}
                sizes="(max-width: 900px) 46vw, 220px"
                alt={STORY.photos.basket.alt}
                width={480}
                height={600}
                loading="eager"
              />
              <figcaption>{STORY.photos.basket.caption}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
