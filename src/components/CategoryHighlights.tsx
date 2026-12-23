import { useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/categories";
import { articlesByCategoryId } from "../data/articles";
import ArticleCard from "./ArticleCard";

/**
 * Homepage "Category highlights": tabbed preview of each section.
 * Tabs are real filters — choosing one swaps the preview cards and the
 * "view all" link for that section.
 */
export default function CategoryHighlights() {
  const [activeId, setActiveId] = useState<string>("winemaking");
  const active = CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[0];
  const all = articlesByCategoryId(active.id);
  const shown = all.slice(0, 3);
  const fillers = Math.max(0, 3 - shown.length);

  return (
    <section className="home-cats" aria-labelledby="cats-title">
      <div className="wrap">
        <header className="sec-head">
          <div>
            <span className="sec-kicker">Browse by section</span>
            <h2 id="cats-title" className="sec-title">
              Category highlights
            </h2>
          </div>
          <Link to="/categories" className="sec-more">
            All categories <span aria-hidden="true">→</span>
          </Link>
        </header>

        <div className="cat-tabs" role="tablist" aria-label="Choose a section">
          {CATEGORIES.map((c) => {
            const isActive = c.id === active.id;
            return (
              <button
                key={c.id}
                id={`cat-tab-${c.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`cat-panel-${c.id}`}
                tabIndex={isActive ? 0 : -1}
                className={`cat-tab${isActive ? " is-active" : ""}`}
                onClick={() => setActiveId(c.id)}
                onKeyDown={(e) => {
                  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                  e.preventDefault();
                  const idx = CATEGORIES.findIndex((x) => x.id === active.id);
                  const next = (idx + (e.key === "ArrowRight" ? 1 : -1) + CATEGORIES.length) % CATEGORIES.length;
                  setActiveId(CATEGORIES[next].id);
                  document.getElementById(`cat-tab-${CATEGORIES[next].id}`)?.focus();
                }}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div
          className="cat-panel"
          role="tabpanel"
          id={`cat-panel-${active.id}`}
          aria-labelledby={`cat-tab-${active.id}`}
        >
          <div className="cat-panel__intro">
            <h3 className="cat-panel__name">{active.label}</h3>
            <p className="cat-panel__blurb">{active.blurb}</p>
            <p className="cat-panel__count">
              {all.length} {all.length === 1 ? "story" : "stories"} in this section
            </p>
            <Link to={`/categories?cat=${encodeURIComponent(active.label)}`} className="btn btn--line">
              View all {active.label} <span aria-hidden="true">→</span>
            </Link>
          </div>

          {shown.map((a) => (
            <ArticleCard key={a.slug} article={a} reveal={false} showExcerpt={false} />
          ))}
          {Array.from({ length: fillers }).map((_, i) => (
            <Link
              key={`more-${i}`}
              to={`/categories?cat=${encodeURIComponent(active.label)}`}
              className="cat-panel__slot"
            >
              <span className="sec-kicker">More in {active.label}</span>
              <strong>Browse every {active.label.toLowerCase()} story</strong>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
