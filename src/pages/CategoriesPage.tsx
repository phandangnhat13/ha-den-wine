import { useSearchParams } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { SITE } from "../data/site";
import { ALL_ARTICLES, searchArticles, sortByDateDesc } from "../data/articles";
import { CATEGORIES, categoryByLabel } from "../data/categories";
import ArticleCard from "../components/ArticleCard";

function SearchGlyph() {
  return (
    <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="8.6" cy="8.6" r="5.6" />
      <path d="M13 13l4.4 4.4" />
    </svg>
  );
}

/**
 * Categories page: every story in one editorial grid, filterable by section
 * and searchable. Both filters live in the URL (?cat=…&q=…) so they can be
 * linked to and survive a refresh.
 */
export default function CategoriesPage() {
  usePageMeta(
    `Categories — ${SITE.name}`,
    "Browse every story in Vine & Paper by section, or search across the archive.",
  );

  const [params, setParams] = useSearchParams();
  const catParam = params.get("cat") ?? "";
  const qParam = params.get("q") ?? "";
  const activeCat = categoryByLabel(catParam) ?? null;
  const query = qParam.trim();

  const update = (next: { cat?: string | null; q?: string | null }) => {
    const p = new URLSearchParams(params);
    if (next.cat !== undefined) {
      if (next.cat) p.set("cat", next.cat);
      else p.delete("cat");
    }
    if (next.q !== undefined) {
      if (next.q) p.set("q", next.q);
      else p.delete("q");
    }
    setParams(p, { replace: true });
  };

  const base = activeCat ? ALL_ARTICLES.filter((a) => a.category === activeCat.id) : ALL_ARTICLES;
  const filtered = query ? searchArticles(query, base) : sortByDateDesc(base);
  const isFiltered = Boolean(activeCat) || query.length > 0;

  return (
    <main id="main" className="cats-page">
      <header className="page-head">
        <div className="wrap">
          <p className="sec-kicker">The index</p>
          <h1 className="page-title">Categories</h1>
          <p className="page-lead">
            Every story in this issue, sorted by section. Choose a category to narrow the list, or search
            across titles, topics and sections.
          </p>
        </div>
      </header>

      <div className="wrap cats-tools">
        <div className="cats-search">
          <SearchGlyph />
          <label htmlFor="cats-q" className="sr-only">
            Search stories
          </label>
          <input
            id="cats-q"
            type="search"
            value={qParam}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Search stories by title, topic or section…"
            autoComplete="off"
          />
          {qParam && (
            <button
              type="button"
              className="cats-search__clear"
              onClick={() => update({ q: null })}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <div className="cats-chips" role="group" aria-label="Filter by category">
          <button
            type="button"
            className={`cat-chip${!activeCat ? " is-active" : ""}`}
            aria-pressed={!activeCat}
            onClick={() => update({ cat: null })}
          >
            All <span>{ALL_ARTICLES.length}</span>
          </button>
          {CATEGORIES.map((c) => {
            const count = ALL_ARTICLES.filter((a) => a.category === c.id).length;
            const isActive = activeCat?.id === c.id;
            return (
              <button
                key={c.id}
                type="button"
                className={`cat-chip${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => update({ cat: isActive ? null : c.label })}
              >
                {c.label} <span>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="wrap cats-body">
        <div className="cats-meta" aria-live="polite">
          <p>
            <strong>{filtered.length}</strong> {filtered.length === 1 ? "story" : "stories"}
            {activeCat && (
              <>
                {" "}
                in <em>{activeCat.label}</em>
              </>
            )}
            {query && (
              <>
                {" "}
                matching <em>“{query}”</em>
              </>
            )}
          </p>
          {isFiltered && (
            <button type="button" className="cats-clear" onClick={() => update({ cat: null, q: null })}>
              Clear filters
            </button>
          )}
        </div>
        {activeCat && <p className="cats-blurb">{activeCat.blurb}</p>}

        {filtered.length > 0 ? (
          <div className="cats-grid">
            {filtered.map((a) => (
              <ArticleCard key={a.slug} article={a} reveal={false} />
            ))}
          </div>
        ) : (
          <div className="cats-empty" role="status">
            <span className="sec-kicker">Nothing here yet</span>
            <h2>No stories found</h2>
            <p>
              Nothing matches {query ? <>“{query}”</> : "these filters"}
              {activeCat ? <> in {activeCat.label}</> : null}. Try a different word, or clear the filters
              to see all {ALL_ARTICLES.length} stories.
            </p>
            <button type="button" className="btn btn--wine" onClick={() => update({ cat: null, q: null })}>
              Clear search and filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
