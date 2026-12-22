import { useReveal } from "./hooks/useReveal";
import TopBar from "./components/TopBar";
import Hero from "./components/Hero";
import StorySection from "./components/StorySection";
import PerspectiveSection from "./components/PerspectiveSection";
import CraftSection from "./components/CraftSection";
import AfterDarkSection from "./components/AfterDarkSection";
import AnatomySection from "./components/AnatomySection";
import RoadSection from "./components/RoadSection";
import { PlaySection } from "./components/PlaySection";
import ClosingSection from "./components/ClosingSection";
import BackToTop from "./components/BackToTop";

export default function App() {
  useReveal();

  return (
    <>
      <a className="skip-link" href="#place">
        Skip to the story
      </a>
      <TopBar />
      <main>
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
      <BackToTop />
    </>
  );
}
