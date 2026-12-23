import { Link } from "react-router-dom";
import type { CSSVars } from "../lib/css";
import type { Article } from "../data/articles";
import { formatDate } from "../data/articles";
import { categoryLabel } from "../data/categories";
import { articleImg } from "../lib/assets";
import Picture from "./Picture";

/**
 * Cover image used by cards, search results and related lists.
 * The feature uses its archive photograph; sample stories use their real,
 * locally stored cover photograph.
 */
export function ArticleThumb({ article, sizes }: { article: Article; sizes: string }) {
  if (article.isFeature || !article.coverPhoto) {
    return (
      <Picture
        name="hero-vine"
        widths={[800, 1400]}
        sizes={sizes}
        alt=""
        width={2000}
        height={1126}
        loading="lazy"
      />
    );
  }
  const p = article.coverPhoto;
  return (
    <img
      src={articleImg(p.file)}
      alt=""
      width={p.width}
      height={p.height}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}

type ArticleCardProps = {
  article: Article;
  /** grid = standard card, lead = large card, row = compact horizontal card */
  variant?: "grid" | "lead" | "row";
  /** stagger delay in seconds for the scroll reveal */
  delay?: number;
  /** set false for lists that are re-rendered by filters (no scroll reveal) */
  reveal?: boolean;
  showExcerpt?: boolean;
  headingLevel?: "h2" | "h3";
};

export default function ArticleCard({
  article,
  variant = "grid",
  delay = 0,
  reveal = true,
  showExcerpt = true,
  headingLevel = "h3",
}: ArticleCardProps) {
  const to = `/articles/${article.slug}`;
  const cat = categoryLabel(article.category);
  const Heading = headingLevel;

  return (
    <article
      className={`card card--${variant}${article.isFeature ? " card--feature" : ""}`}
      style={reveal ? ({ "--d": `${delay}s` } as CSSVars) : undefined}
      {...(reveal ? { "data-reveal": "" } : {})}
    >
      <Link to={to} className="card__media" tabIndex={-1} aria-hidden="true">
        <ArticleThumb
          article={article}
          sizes={variant === "lead" ? "(max-width: 900px) 92vw, 620px" : "(max-width: 900px) 92vw, 400px"}
        />
        {article.isFeature && <span className="card__flag">Special feature</span>}
      </Link>

      <div className="card__body">
        <p className="card__kicker">
          <Link
            to={`/categories?cat=${encodeURIComponent(cat)}`}
            className="card__cat"
            onClick={(e) => e.stopPropagation()}
          >
            {cat}
          </Link>
          {article.sample && <span className="card__sample">Sample</span>}
        </p>
        <Heading className="card__title">
          <Link to={to}>{article.title}</Link>
        </Heading>
        {showExcerpt && variant !== "row" && <p className="card__excerpt">{article.excerpt}</p>}
        <p className="card__meta">
          <span>{formatDate(article.date)}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readMins} min read</span>
        </p>
      </div>
    </article>
  );
}
