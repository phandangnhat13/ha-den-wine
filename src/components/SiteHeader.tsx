import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { SITE } from "../data/site";
import { categoryLabel } from "../data/categories";
import { searchArticles, type Article } from "../data/articles";
import { articleImg } from "../lib/assets";
import Picture from "./Picture";

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="8.6" cy="8.6" r="5.6" />
      <path d="M13 13l4.4 4.4" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M2.5 2.5l11 11M13.5 2.5l-11 11" />
    </svg>
  );
}

function ResultThumb({ article }: { article: Article }) {
  if (article.isFeature || !article.coverPhoto) {
    return (
      <Picture
        name="hero-vine"
        widths={[800]}
        sizes="72px"
        alt=""
        width={2000}
        height={1126}
        loading="lazy"
      />
    );
  }
  const p = article.coverPhoto;
  return <img src={articleImg(p.file)} alt="" width={p.width} height={p.height} loading="lazy" decoding="async" />;
}

const SUGGESTIONS = ["Harvest", "Cellar", "Tasting", "Regions", "Cocktail"];

export default function SiteHeader() {
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const searchInputRef = useRef<HTMLInputElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const searchBtnRef = useRef<HTMLButtonElement>(null);

  const results = useMemo(() => searchArticles(query).slice(0, 6), [query]);
  const trimmed = query.trim();

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
  };

  // Close panels whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setQuery("");
  }, [location.pathname, location.search]);

  // Lock scroll while the mobile menu is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  // Focus the search field when the panel opens + Escape closes either panel.
  useEffect(() => {
    if (searchOpen) {
      const id = window.setTimeout(() => searchInputRef.current?.focus(), 30);
      return () => window.clearTimeout(id);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (searchOpen) {
        closeSearch();
        searchBtnRef.current?.focus();
      } else if (mobileOpen) {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen, mobileOpen]);

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!trimmed) return;
    setSearchOpen(false);
    navigate(`/categories?q=${encodeURIComponent(trimmed)}`);
  };

  const openSearch = () => {
    setMobileOpen(false);
    setSearchOpen(true);
  };

  return (
    <>
    <header className="site-hdr">
      <div className="site-hdr__strip">
        <div className="wrap site-hdr__strip-in">
          <span>{SITE.stripNote}</span>
          <span className="site-hdr__strip-mid">{SITE.issue} · {SITE.dateLine}</span>
          <span>{SITE.location}</span>
        </div>
      </div>

      <div className="wrap site-hdr__bar">
        <Link to="/" className="site-hdr__logo" aria-label={`${SITE.name} — home`}>
          <Picture
            name="logo-bean"
            widths={[96, 192]}
            sizes="34px"
            alt=""
            width={192}
            height={257}
            loading="eager"
            className="site-hdr__logo-mark"
          />
          <span className="site-hdr__logo-text">
            {SITE.wordmark.lead}
            <em>{SITE.wordmark.accent}</em>
          </span>
        </Link>

        <nav className="site-hdr__nav" aria-label="Main navigation">
          {SITE.nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `site-hdr__link${isActive ? " is-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-hdr__actions">
          <button
            ref={searchBtnRef}
            type="button"
            className="site-hdr__icon-btn"
            onClick={() => (searchOpen ? closeSearch() : openSearch())}
            aria-label="Search stories"
            aria-expanded={searchOpen}
          >
            <SearchIcon />
            <span className="site-hdr__icon-label">Search</span>
          </button>
          <button
            ref={menuBtnRef}
            type="button"
            className="site-hdr__burger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            <span className={`site-hdr__burger-icon${mobileOpen ? " is-open" : ""}`} aria-hidden="true">
              <i />
              <i />
            </span>
            <span>{mobileOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

    </header>

    {/* Overlays are portaled to <body>: the header's backdrop-filter would
        otherwise become their containing block for position: fixed. */}
    {createPortal(
      <>
          {/* Search panel */}
          {searchOpen && (
            <div className="search-wrap">
              <button
                type="button"
                className="search-wrap__scrim"
                aria-label="Close search"
                tabIndex={-1}
                onClick={closeSearch}
              />
              <div className="search-panel wrap" role="dialog" aria-modal="true" aria-label="Search stories">
                <form className="search-panel__form" onSubmit={submitSearch} role="search">
                  <SearchIcon />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search stories, topics or sections…"
                    aria-label="Search stories"
                    autoComplete="off"
                  />
                  <button type="button" className="search-panel__close" onClick={closeSearch} aria-label="Close search">
                    <CloseIcon />
                  </button>
                </form>

                {trimmed.length === 0 ? (
                  <div className="search-panel__hint">
                    <span>Try a search</span>
                    {SUGGESTIONS.map((s) => (
                      <button key={s} type="button" className="search-panel__chip" onClick={() => setQuery(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                ) : results.length > 0 ? (
                  <>
                    <ul className="search-results" aria-label="Search results">
                      {results.map((a) => (
                        <li key={a.slug}>
                          <Link to={`/articles/${a.slug}`} className="search-results__item" onClick={closeSearch}>
                            <span className="search-results__thumb">
                              <ResultThumb article={a} />
                            </span>
                            <span className="search-results__text">
                              <span className="search-results__cat">{categoryLabel(a.category)}</span>
                              <span className="search-results__title">{a.title}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <button type="button" className="search-panel__all" onClick={() => { closeSearch(); navigate(`/categories?q=${encodeURIComponent(trimmed)}`); }}>
                      See all results for “{trimmed}” →
                    </button>
                  </>
                ) : (
                  <p className="search-panel__empty">
                    No stories match “{trimmed}”. Try another word, or{" "}
                    <Link to="/categories" onClick={closeSearch}>
                      browse all stories
                    </Link>
                    .
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Mobile menu */}
          {mobileOpen && (
            <div className="mnav" id="mobile-nav">
              <div className="wrap mnav__inner">
                <nav className="mnav__links" aria-label="Mobile navigation">
                  {SITE.nav.map((item, i) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) => `mnav__link${isActive ? " is-active" : ""}`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="mnav__num">0{i + 1}</span>
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
                <div className="mnav__foot">
                  <button
                    type="button"
                    className="mnav__search"
                    onClick={() => {
                      setMobileOpen(false);
                      setSearchOpen(true);
                    }}
                  >
                    <SearchIcon /> Search stories
                  </button>
                  <p>{SITE.tagline}</p>
                </div>
              </div>
            </div>
          )}
      </>,
      document.body,
    )}
    </>
  );
}