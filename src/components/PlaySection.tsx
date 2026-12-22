import { PLAY } from "../data/content";
import type { CSSVars } from "../lib/css";
import KickerRow from "./KickerRow";
import BrewingGame from "./BrewingGame";

/* ———————————————————————— 05 · Explore / A moment to play ———————————————————————— */

export default function PlaySection() {
  return (
    <section id="play" className="play" data-theme="dark" aria-labelledby="play-title">
      <div className="wrap">
        <KickerRow left={PLAY.kicker.left} right={PLAY.kicker.right} dark />

        <div className="play__head">
          <h2 id="play-title" className="display play__title" data-reveal>
            {PLAY.title}
          </h2>
          <p className="play__lead" data-reveal style={{ "--d": "0.08s" } as CSSVars}>
            {PLAY.lead}
          </p>
        </div>

        <div className="play__labels" data-reveal="fade">
          <span>{PLAY.stageLabel}</span>
          <span>{PLAY.stageHint}</span>
        </div>

        <div data-reveal="fade">
          <BrewingGame />
        </div>

        <p className="play__note">{PLAY.disclaimer}</p>
      </div>
    </section>
  );
}
