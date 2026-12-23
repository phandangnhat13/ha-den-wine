import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { useReveal } from "../hooks/useReveal";
import { SITE } from "../data/site";
import { CATEGORIES } from "../data/categories";
import { ALL_ARTICLES } from "../data/articles";
import type { CSSVars } from "../lib/css";
import Picture from "../components/Picture";

export default function AboutPage() {
  useReveal();
  usePageMeta(
    `About Us — ${SITE.name}`,
    "Brewspaper is an independent digital editorial journal — and a frontend demonstration. Read about our mission, sections, values and sample team.",
  );

  return (
    <main id="main" className="about-page">
      <header className="page-head page-head--about">
        <div className="wrap">
          <p className="sec-kicker">About us</p>
          <h1 className="page-title">
            An independent journal of wine, vines and the people who make them.
          </h1>
          <p className="page-lead about-page__lead">
            {SITE.name} is an independent digital editorial publication — and a frontend demonstration
            project. It looks closely at wine and grape-based drinks: how grapes are grown, how wine is
            made, and how it is tasted, poured, labelled and sold — beginning with a feature on Ha Den
            grape liquor from Lam Thao Cooperative in Phu Tho.
          </p>
          <dl className="about-facts">
            <div>
              <dt>Sections</dt>
              <dd>{CATEGORIES.length}</dd>
            </div>
            <div>
              <dt>Stories in this issue</dt>
              <dd>{ALL_ARTICLES.length}</dd>
            </div>
            <div>
              <dt>Interactive games</dt>
              <dd>1</dd>
            </div>
            <div>
              <dt>Issue</dt>
              <dd>{SITE.issue.replace("Vol. 01 — ", "")}</dd>
            </div>
          </dl>
        </div>
      </header>

      {/* Mission */}
      <section className="about-sec" aria-labelledby="about-mission">
        <div className="wrap about-two">
          <div>
            <span className="sec-kicker">Our mission</span>
            <h2 id="about-mission" className="about-h2">
              Read slowly. Look closely.
            </h2>
          </div>
          <div className="about-prose" data-reveal>
            <p>
              Most of what we read online is built to be finished in seconds. {SITE.name} is built the other
              way round: fewer stories, longer reads, and room to notice how a wine was grown, made and
              brought to the glass.
            </p>
            <p>
              We cover seven wine-focused sections — viticulture, winemaking, wine culture, travel and
              regions, drinks and mixology, design and heritage, industry and sustainability — with a
              particular interest in small producers, local knowledge and the places behind familiar
              bottles. Our editorial voice is calm, plain and curious.
            </p>
            <p>
              This site is a demonstration: the Ha Den feature is built on supplied reporting, while the
              other stories are clearly labelled sample editorial writing. Their photographs are real,
              licensed images credited beneath each picture and documented in the project's image-sources
              file. We believe a publication should be honest about what it is.
            </p>
          </div>
        </div>
      </section>

      {/* What we cover */}
      <section className="about-sec about-sec--beige" aria-labelledby="about-cover">
        <div className="wrap">
          <header className="sec-head">
            <div>
              <span className="sec-kicker">What we cover</span>
              <h2 id="about-cover" className="sec-title">
                Seven sections, one point of view
              </h2>
            </div>
            <Link to="/categories" className="sec-more">
              Browse categories <span aria-hidden="true">→</span>
            </Link>
          </header>
          <ul className="about-cats">
            {CATEGORIES.map((c, i) => (
              <li key={c.id} data-reveal style={{ "--d": `${(i % 5) * 0.04}s` } as CSSVars}>
                <Link to={`/categories?cat=${encodeURIComponent(c.label)}`} className="about-cat">
                  <span className="about-cat__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <strong>{c.label}</strong>
                  <span className="about-cat__blurb">{c.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section className="about-sec" aria-labelledby="about-values">
        <div className="wrap">
          <header className="sec-head">
            <div>
              <span className="sec-kicker">Editorial values</span>
              <h2 id="about-values" className="sec-title">
                How we work
              </h2>
            </div>
          </header>
          <div className="about-values">
            {SITE.values.map((v, i) => (
              <article key={v.title} className="value-card" data-reveal style={{ "--d": `${i * 0.06}s` } as CSSVars}>
                <span className="value-card__num" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-sec about-sec--beige" aria-labelledby="about-team">
        <div className="wrap">
          <header className="sec-head">
            <div>
              <span className="sec-kicker">The desk</span>
              <h2 id="about-team" className="sec-title">
                Editorial team
              </h2>
            </div>
          </header>
          <ul className="about-team">
            {SITE.team.map((m, i) => (
              <li key={m.name} className="team-card" data-reveal style={{ "--d": `${i * 0.05}s` } as CSSVars}>
                <span className="team-card__photo">
                  <Picture
                    name={m.photo}
                    widths={[...m.widths]}
                    sizes="(max-width: 700px) 46vw, (max-width: 960px) 24vw, 290px"
                    alt={`Portrait of ${m.name}`}
                    width={900}
                    height={1125}
                    loading="lazy"
                  />
                </span>
                <strong>{m.name}</strong>
              </li>
            ))}
          </ul>
          <p className="about-note">{SITE.teamNote}</p>
        </div>
      </section>

      {/* Contact */}
      <section className="about-sec" aria-labelledby="about-contact">
        <div className="wrap about-contact">
          <div>
            <span className="sec-kicker">Contact</span>
            <h2 id="about-contact" className="about-h2">
              Say hello
            </h2>
            <p className="about-prose about-prose--tight">
              Story tips, corrections and letters to the desk are welcome. Reach us by email, or write
              to us in Hà Nội.
            </p>
          </div>
          <dl className="about-contact__list">
            <div>
              <dt>Email</dt>
              <dd>
                <a className="about-contact__link" href={`mailto:${SITE.contact.email}`}>
                  {SITE.contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>Desk</dt>
              <dd>{SITE.contact.address}</dd>
            </div>
            <div>
              <dt>Social</dt>
              <dd>
                {SITE.social.join(" · ")} <span className="site-ft__ph">placeholder</span>
              </dd>
            </div>
          </dl>
          <div className="about-contact__cta">
            <Link to="/articles/more-than-wine" className="btn btn--wine">
              Read the cover feature <span aria-hidden="true">→</span>
            </Link>
            <Link to="/categories" className="btn btn--line">
              Browse all stories
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
