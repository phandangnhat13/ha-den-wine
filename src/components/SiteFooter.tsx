import { Link } from "react-router-dom";
import { SITE } from "../data/site";
import { CATEGORIES } from "../data/categories";
import { prefersReducedMotion } from "../lib/scroll";
import Picture from "./Picture";

function backToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export default function SiteFooter() {
  return (
    <footer className="site-ft">
      <div className="wrap site-ft__top">
        <div className="site-ft__brand">
          <Link to="/" className="site-ft__logo">
            <Picture
              name="logo-bean"
              widths={[96, 192]}
              sizes="36px"
              alt=""
              width={192}
              height={257}
              loading="lazy"
              className="site-ft__logo-mark"
            />
            <span className="site-ft__logo-text">
              {SITE.wordmark.lead}
              <em>{SITE.wordmark.accent}</em>
            </span>
          </Link>
          <p className="site-ft__desc">{SITE.description}</p>
          <p className="site-ft__tiny">{SITE.demoNote}</p>
        </div>

        <nav className="site-ft__col" aria-label="Explore">
          <h3>Explore</h3>
          <ul>
            {SITE.nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="site-ft__col site-ft__col--cats" aria-label="Sections">
          <h3>Sections</h3>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link to={`/categories?cat=${encodeURIComponent(c.label)}`}>{c.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-ft__col">
          <h3>Contact</h3>
          <ul className="site-ft__contact">
            <li>{SITE.contact.email}</li>
            <li>{SITE.contact.address}</li>
          </ul>
          <p className="site-ft__tiny">{SITE.contact.note}</p>
          <p className="site-ft__social">
            <span className="site-ft__ph">Social — placeholders</span>
            {SITE.social.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </p>
        </div>
      </div>

      <div className="wrap site-ft__bottom">
        <span>© 2026 {SITE.name} · {SITE.issue}</span>
        <span>Sample editorial publication — frontend demonstration.</span>
        <button type="button" className="site-ft__top-btn" onClick={backToTop}>
          Back to top <span aria-hidden="true">↑</span>
        </button>
      </div>
    </footer>
  );
}
