import type { MouseEvent } from "react";
import { usePageMeta } from "../hooks/usePageMeta";
import { useReveal } from "../hooks/useReveal";
import { scrollToId } from "../lib/scroll";
import { SITE } from "../data/site";
import TopBar from "../components/TopBar";
import Hero from "../components/Hero";
import StorySection from "../components/StorySection";
import PerspectiveSection from "../components/PerspectiveSection";
import CraftSection from "../components/CraftSection";
import AfterDarkSection from "../components/AfterDarkSection";
import AnatomySection from "../components/AnatomySection";
import RoadSection from "../components/RoadSection";
import PlaySection from "../components/PlaySection";
import ClosingSection from "../components/ClosingSection";

/**
 * The Ha Den story keeps its own long-form experience (hero, chapters,
 * film, interactive game) as one independent story of the publication,
 * reached at /articles/more-than-wine.
 */
export default function FeaturePage() {
  useReveal();
  usePageMeta(
    `More than wine — Ha Den Grape Liquor | ${SITE.name}`,
    "An editorial feature on Lam Thao Cooperative, Phu Tho: four hectares of Ha Den grapes in northern Vietnam, a 25% ABV grape spirit, and a Hanoi bar test that changes how the bottle is seen.",
  );

  const skip = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToId("place");
  };

  return (
    <div className="feature-page">
      <a className="skip-link" href="#place" onClick={skip}>
        Skip to the story
      </a>
      <TopBar />
      <main id="main">
        <Hero />
        <StorySection />
        <PerspectiveSection />
        <CraftSection />
        <AfterDarkSection />
        <AnatomySection />
        <RoadSection />
        <PlaySection />
        <ClosingSection />
      </main>
    </div>
  );
}
