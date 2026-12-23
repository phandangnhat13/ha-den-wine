import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { SITE } from "../data/site";

export default function NotFoundPage() {
  usePageMeta(`Page not found — ${SITE.name}`, "The page you were looking for could not be found.");
  return (
    <main id="main" className="notfound">
      <div className="wrap notfound__inner">
        <span className="sec-kicker">Error 404</span>
        <h1 className="page-title">This page is not on the press.</h1>
        <p className="page-lead">
          The story or page you were looking for may have been moved, or the link may be mistyped.
        </p>
        <div className="notfound__actions">
          <Link to="/" className="btn btn--wine">
            Back to the homepage
          </Link>
          <Link to="/categories" className="btn btn--line">
            Browse categories
          </Link>
        </div>
      </div>
    </main>
  );
}
