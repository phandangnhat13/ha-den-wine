import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { useReveal } from "../hooks/useReveal";
import type { CSSVars } from "../lib/css";
import { SITE } from "../data/site";
import { FEATURE, formatDate, getArticle, latestStories, type Article } from "../data/articles";
import { categoryLabel } from "../data/categories";
import ArticleCard from "../components/ArticleCard";
import CategoryHighlights from "../components/CategoryHighlights";
import NewsletterSection from "../components/NewsletterSection";
import Picture from "../components/Picture";
import HomeAdBanner from "../components/HomeAdBanner";

const PICK_SLUGS = ["the-art-of-the-grape-harvest", "inside-the-wine-cellar", "learning-to-taste-wine"];

export default function HomePage() {
  useReveal();
  usePageMeta(`${SITE.name} — Independent editorial journal`, SITE.description);

  const latest = latestStories(5);
  const [lead, ...rest] = latest;
  const picks = PICK_SLUGS.map((slug) => getArticle(slug)).filter((a): a is Article => Boolean(a));

  return (
    <main id="main" className="home">
      {/* ————————————————— Advertisement banner ————————————————— */}
      <HomeAdBanner />

      {/* ————————————————— Hero / featured story ————————————————— */}
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="wrap">
          <div className="home-hero__grid">
            <div className="home-hero__text" data-reveal>
              <p className="home-hero__kicker">
                <span className="pill pill--wine">Special feature</span>
                <Link to={`/categories?cat=${encodeURIComponent(categoryLabel(FEATURE.category))}`} className="home-hero__cat">
                  {categoryLabel(FEATURE.category)}
                </Link>
              </p>
              <h1 id="home-hero-title" className="home-hero__title">
                More than <em>wine</em>
              </h1>
              <p className="home-hero__sub">Ha Den Grape Liquor</p>
              <p className="home-hero__excerpt">{FEATURE.excerpt}</p>
              <p className="home-hero__meta">
                By {FEATURE.author.name} <span aria-hidden="true">·</span> {formatDate(FEATURE.date)}{" "}
                <span aria-hidden="true">·</span> {FEATURE.readMins} min read
              </p>
              <Link to="/articles/more-than-wine" className="btn btn--wine">
                Read the feature <span aria-hidden="true">→</span>
              </Link>
            </div>

            <Link
              to="/articles/more-than-wine"
              className="home-hero__media"
              aria-label="Read the special feature: More than wine — Ha Den Grape Liquor"
              data-reveal="fade"
            >
              <Picture
                name="hero-vine"
                widths={[800, 1400, 2000]}
                sizes="(max-width: 900px) 94vw, 740px"
                alt="Bunches of Ha Den grapes ripening on the vine in warm late-afternoon light."
                width={2000}
                height={1126}
                loading="eager"
                fetchPriority="high"
              />
              <span className="home-hero__cap">Ha Den grapes on the vine.</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ————————————————— Latest stories ————————————————— */}
      <section className="home-latest" aria-labelledby="latest-title">
        <div className="wrap">
          <header className="sec-head">
            <div>
              <span className="sec-kicker">Fresh from the desk</span>
              <h2 id="latest-title" className="sec-title">
                Latest stories
              </h2>
            </div>
            <Link to="/categories" className="sec-more">
              All stories <span aria-hidden="true">→</span>
            </Link>
          </header>

          <div className="latest-grid">
            <ArticleCard article={lead} variant="lead" headingLevel="h3" delay={0} />
            {rest.map((a, i) => (
              <ArticleCard key={a.slug} article={a} delay={0.06 + i * 0.05} />
            ))}
          </div>
        </div>
      </section>

      {/* ————————————————— Editor's picks ————————————————— */}
      <section className="home-picks" aria-labelledby="picks-title">
        <div className="wrap">
          <header className="sec-head">
            <div>
              <span className="sec-kicker">Editor's picks</span>
              <h2 id="picks-title" className="sec-title">
                The stories we keep returning to
              </h2>
            </div>
            <span className="sec-note">Selected by the editorial desk</span>
          </header>

          <div className="picks-grid">
            <article className="picks-feature" data-reveal>
              <Link to="/articles/more-than-wine" className="picks-feature__media" tabIndex={-1} aria-hidden="true">
                <Picture
                  name="afterdark-band"
                  widths={[1200, 2000]}
                  sizes="(max-width: 900px) 92vw, 600px"
                  alt=""
                  width={2000}
                  height={944}
                  loading="lazy"
                />
                <span className="card__flag">Special feature</span>
              </Link>
              <div className="picks-feature__body">
                <p className="card__kicker">
                  <Link to={`/categories?cat=${encodeURIComponent(categoryLabel(FEATURE.category))}`} className="card__cat">
                    {categoryLabel(FEATURE.category)}
                  </Link>
                  <span className="card__pick">Editor's pick</span>
                </p>
                <h3 className="picks-feature__title">
                  <Link to="/articles/more-than-wine">More than wine: Ha Den Grape Liquor</Link>
                </h3>
                <p className="picks-feature__excerpt">{FEATURE.excerpt}</p>
                <Link to="/articles/more-than-wine" className="btn btn--line">
                  Read the feature <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>

            <ol className="picks-list">
              {picks.map((a, i) => (
                <li key={a.slug} className="pick-row" data-reveal style={{ "--d": `${0.06 + i * 0.07}s` } as CSSVars}>
                  <span className="pick-row__num" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <div className="pick-row__body">
                    <p className="card__kicker">
                      <Link
                        to={`/categories?cat=${encodeURIComponent(categoryLabel(a.category))}`}
                        className="card__cat"
                      >
                        {categoryLabel(a.category)}
                      </Link>
                      <span className="card__sample">Sample</span>
                    </p>
                    <h3 className="pick-row__title">
                      <Link to={`/articles/${a.slug}`}>{a.title}</Link>
                    </h3>
                    <p className="pick-row__excerpt">{a.excerpt}</p>
                    <p className="card__meta">
                      <span>{formatDate(a.date)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{a.readMins} min read</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ————————————————— Category highlights ————————————————— */}
      <CategoryHighlights />

      {/* ————————————————— Newsletter ————————————————— */}
      <NewsletterSection />
    </main>
  );
}
