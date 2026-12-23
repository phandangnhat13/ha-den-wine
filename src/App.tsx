import { useEffect } from "react";
import { Outlet, Route, Routes, useLocation, useParams } from "react-router-dom";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import BackToTop from "./components/BackToTop";
import HomePage from "./pages/HomePage";
import CategoriesPage from "./pages/CategoriesPage";
import AboutPage from "./pages/AboutPage";
import FeaturePage from "./pages/FeaturePage";
import ArticlePage from "./pages/ArticlePage";
import NotFoundPage from "./pages/NotFoundPage";
import { getArticle } from "./data/articles";

/** Jump to the top whenever the route changes (filters that only change the
 *  query string on the same path keep the reader's position). */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // "instant" overrides the page's smooth scroll-behavior so route changes
    // always start at the top.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

/** Shared chrome for every page of the publication. */
function SiteLayout() {
  return (
    <>
      <ScrollToTop />
      <SiteHeader />
      <Outlet />
      <SiteFooter />
      <BackToTop />
    </>
  );
}

/** /articles/:slug — the Ha Den feature has its own page; the rest use the
 *  generic article template, keyed so a new slug remounts the page. */
function ArticleRoute() {
  const { slug = "" } = useParams();
  if (slug === "more-than-wine") return <FeaturePage />;
  const article = getArticle(slug);
  if (!article) return <NotFoundPage />;
  return <ArticlePage key={slug} article={article} />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/articles/more-than-wine" element={<FeaturePage />} />
        <Route path="/articles/:slug" element={<ArticleRoute />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
