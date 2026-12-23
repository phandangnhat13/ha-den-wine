import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { useReveal } from "../hooks/useReveal";
import {
  formatDate,
  neighbours,
  relatedArticles,
  type Article,
  type ArticleBlock,
  type Photo,
} from "../data/articles";
import { categoryLabel } from "../data/categories";
import { SITE } from "../data/site";
import { articleImg } from "../lib/assets";
import ArticleCard from "../components/ArticleCard";

function useReadingProgress(): number {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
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
  return progress;
}

function PhotoCredit({ photo }: { photo: Photo }) {
  return (
    <>
      {photo.caption} <span className="photo-credit">{photo.credit}</span>
    </>
  );
}

function renderBlock(block: ArticleBlock, index: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2 key={index} className="art-h2">
          {block.text}
        </h2>
      );
    case "quote":
      return (
        <blockquote key={index} className="art-quote">
          <p>{block.text}</p>
        </blockquote>
      );
    case "figure": {
      const p = block.photo;
      return (
        <figure key={index} className="art-fig">
          <div className="art-fig__media">
            <img
              src={articleImg(p.file)}
              alt={p.alt}
              width={p.width}
              height={p.height}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>
            <PhotoCredit photo={p} />
          </figcaption>
        </figure>
      );
    }
    default:
      return <p key={index}>{block.text}</p>;
  }
}

/**
 * Generic article detail template for the sample editorial stories.
 * (The Ha Den feature has its own long-form page: FeaturePage.)
 */
export default function ArticlePage({ article }: { article: Article }) {
  useReveal();
  usePageMeta(`${article.title} — ${SITE.name}`, `${article.subtitle} ${article.excerpt}`);

  const progress = useReadingProgress();
  const cat = categoryLabel(article.category);
  const { prev, next } = neighbours(article.slug);
  const related = relatedArticles(article, 3);
  const cover = article.coverPhoto;

  return (
    <main id="main" className="article-page">
      <div className="read-bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <article className="article">
        <header className="article__head wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/categories">Categories</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/categories?cat=${encodeURIComponent(cat)}`}>{cat}</Link>
          </nav>

          <div className="article__tags">
            <Link to={`/categories?cat=${encodeURIComponent(cat)}`} className="pill pill--wine">
              {cat}
            </Link>
            {article.sample && <span className="pill pill--sample">Editorial sample</span>}
          </div>

          <h1 className="article__title">{article.title}</h1>
          <p className="article__sub">{article.subtitle}</p>

          <div className="article__meta">
            <span className="article__avatar" aria-hidden="true">
              {article.author.initials}
            </span>
            <div className="article__byline">
              <strong>{article.author.name}</strong>
              <span>{article.author.role}</span>
            </div>
            <span className="article__dot" aria-hidden="true" />
            <span>{formatDate(article.date)}</span>
            <span className="article__dot" aria-hidden="true" />
            <span>{article.readMins} min read</span>
          </div>
        </header>

        {cover && (
          <figure className="article__hero wrap" data-reveal="fade">
            <div className="article__hero-media">
              <img
                src={articleImg(cover.file)}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <figcaption>
              <PhotoCredit photo={cover} />
            </figcaption>
          </figure>
        )}

        <div className="article__layout wrap">
          <aside className="article__aside" aria-label="About this story">
            <div className="article__aside-block">
              <span className="sec-kicker">Section</span>
              <Link to={`/categories?cat=${encodeURIComponent(cat)}`} className="article__aside-link">
                {cat}
              </Link>
            </div>
            <div className="article__aside-block">
              <span className="sec-kicker">Filed</span>
              <span>{formatDate(article.date)}</span>
            </div>
            <div className="article__aside-block">
              <span className="sec-kicker">Reading time</span>
              <span>{article.readMins} minutes</span>
            </div>
            <Link to="/categories" className="article__back">
              ← Back to categories
            </Link>
          </aside>

          <div className="article__body">
            {article.blocks.map(renderBlock)}

            <ul className="article__taglist" aria-label="Topics">
              {article.tags.map((t) => (
                <li key={t}>
                  <Link to={`/categories?q=${encodeURIComponent(t)}`} className="tag-chip">
                    #{t}
                  </Link>
                </li>
              ))}
            </ul>

            {article.sources && article.sources.length > 0 && (
              <section className="article__sources" aria-labelledby="sources-title">
                <h2 id="sources-title" className="art-h2">
                  Sources &amp; further reading
                </h2>
                <ul>
                  {article.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        <nav className="wrap art-neighbours" aria-label="Previous and next story">
          {prev ? (
            <Link to={`/articles/${prev.slug}`} className="art-neighbour">
              <span className="sec-kicker">← Previous story</span>
              <strong>{prev.title}</strong>
              <span className="art-neighbour__meta">
                {categoryLabel(prev.category)} · {prev.readMins} min read
              </span>
            </Link>
          ) : (
            <Link to="/categories" className="art-neighbour">
              <span className="sec-kicker">← Back to</span>
              <strong>All categories</strong>
            </Link>
          )}
          {next ? (
            <Link to={`/articles/${next.slug}`} className="art-neighbour art-neighbour--next">
              <span className="sec-kicker">Next story →</span>
              <strong>{next.title}</strong>
              <span className="art-neighbour__meta">
                {categoryLabel(next.category)} · {next.readMins} min read
              </span>
            </Link>
          ) : (
            <Link to="/categories" className="art-neighbour art-neighbour--next">
              <span className="sec-kicker">Keep reading →</span>
              <strong>Browse all categories</strong>
            </Link>
          )}
        </nav>
      </article>

      <section className="related" aria-labelledby="related-title">
        <div className="wrap">
          <header className="sec-head">
            <div>
              <span className="sec-kicker">Keep reading</span>
              <h2 id="related-title" className="sec-title">
                Related stories
              </h2>
            </div>
            <Link to="/categories" className="sec-more">
              All stories <span aria-hidden="true">→</span>
            </Link>
          </header>
          <div className="cats-grid">
            {related.map((a, i) => (
              <ArticleCard key={a.slug} article={a} delay={i * 0.05} />
            ))}
          </div>
        </div>
      </section>

      <div className="wrap article__endnote">
        <p>
          <strong>Editorial sample.</strong> This story was written for the {SITE.name} frontend
          demonstration. It is general editorial discussion, not reporting — no real people are quoted and
          no statistics are claimed. Photographs are real and credited under their licences (see{" "}
          <Link to="/about">About Us</Link> and the image-sources documentation).{" "}
          <Link to="/articles/more-than-wine">Read the reporting-based cover feature →</Link>
        </p>
      </div>
    </main>
  );
}
