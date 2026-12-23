import { useRef, useState } from "react";
import { CRAFT } from "../data/content";
import { asset, imgSrc } from "../lib/assets";
import type { CSSVars } from "../lib/css";
import KickerRow from "./KickerRow";
import Picture from "./Picture";

/* ———————————————————————— Bar chart: cost of grapes ———————————————————————— */

function PriceChart() {
  const { chart } = CRAFT;
  return (
    <div
      className="chart"
      role="img"
      aria-label="Bar chart of grape prices per kilogram in Vietnamese dong. Ha Den fresh fruit: 150,000. Ha Den third-grade fruit for liquor: 60,000 to 70,000. Ninh Thuan and Da Lat processing grapes: 20,000 to 30,000."
    >
      <div className="chart__plot" aria-hidden="true">
        {chart.bars.map((b, i) => {
          const hiPct = (b.high / chart.max) * 100;
          const loPct = (b.low / chart.max) * 100;
          const baseWithin = (loPct / hiPct) * 100;
          const capWithin = 100 - baseWithin;
          return (
            <div className="chart__col" key={b.label} style={{ "--i": i } as CSSVars}>
              <span className="chart__value">{b.value}</span>
              <div className="chart__stack" style={{ height: `${hiPct}%` }}>
                {capWithin > 0.01 && (
                  <div className="chart__cap" style={{ height: `${capWithin}%` }} />
                )}
                <div
                  className={`chart__bar chart__bar--${b.tone}`}
                  style={{ height: `${capWithin > 0.01 ? baseWithin : 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <ul className="chart__labels" aria-hidden="true">
        {chart.bars.map((b) => (
          <li key={b.label}>{b.label}</li>
        ))}
      </ul>
    </div>
  );
}

/* ———————————————————————— Radial diagram: the harvest ———————————————————————— */

const R_CX = 170;
const R_CY = 170;

function polar(r: number, months: number) {
  const a = (months * 30 * Math.PI) / 180;
  return { x: R_CX + r * Math.sin(a), y: R_CY - r * Math.cos(a) };
}

function arcPath(r: number, from: number, to: number): string {
  const s = polar(r, from);
  const e = polar(r, to);
  const large = to - from > 6 ? 1 : 0;
  return `M ${s.x.toFixed(1)} ${s.y.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${e.x.toFixed(1)} ${e.y.toFixed(1)}`;
}

const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const SUMMER = { from: 4.5, to: 6.0 }; // mid-May → late June / early July (illustrative)
const WINTER = { from: 10.3, to: 11.6 }; // smaller winter crop (illustrative)

function HarvestDial() {
  const end = polar(66, SUMMER.to);
  return (
    <svg
      className="harvest"
      viewBox="0 0 340 340"
      role="img"
      aria-label="Harvest diagram: a typical year has two harvests, a larger summer crop and a smaller winter one. In 2026 there was only one harvest, ending between late June and early July."
    >
      {/* month ring */}
      <circle cx={R_CX} cy={R_CY} r={156} fill="none" stroke="rgba(32,37,34,0.16)" strokeWidth="1" />
      {MONTHS.map((m, i) => {
        const a = polar(148, i);
        const b = polar(156, i);
        const label = polar(136, i);
        return (
          <g key={i} aria-hidden="true">
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgba(32,37,34,0.4)" strokeWidth="1" />
            <text x={label.x} y={label.y + 3.2} textAnchor="middle" className="harvest__month">
              {m}
            </text>
          </g>
        );
      })}

      {/* typical year (outer ring) */}
      <g aria-hidden="true">
        <path d={arcPath(104, WINTER.from, WINTER.to)} fill="none" stroke="#AB9A92" strokeWidth="12" strokeLinecap="round" />
        <path d={arcPath(104, SUMMER.from, SUMMER.to)} fill="none" stroke="#783C48" strokeWidth="12" strokeLinecap="round" />
      </g>

      {/* 2026 (inner ring): winter crop missing */}
      <g aria-hidden="true">
        <path
          d={arcPath(66, WINTER.from, WINTER.to)}
          fill="none"
          stroke="rgba(32,37,34,0.28)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="1.5 7"
        />
        <path d={arcPath(66, SUMMER.from, SUMMER.to)} fill="none" stroke="#C58A4F" strokeWidth="10" strokeLinecap="round" />
        <circle cx={end.x} cy={end.y} r="4.5" fill="#F5F2E9" stroke="#202522" strokeWidth="1.2" />
      </g>

      {/* centre */}
      <text x={R_CX} y={R_CY + 2} textAnchor="middle" className="harvest__count">
        2 → 1
      </text>
      <text x={R_CX} y={R_CY + 22} textAnchor="middle" className="harvest__count-label">
        HARVESTS
      </text>
    </svg>
  );
}

/* ———————————————————————— In the making · workshop film ———————————————————————— */

function WorkshopFilm() {
  const { making } = CRAFT;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      const p = v.play();
      if (p) p.catch(() => undefined);
    } else {
      v.pause();
    }
  };

  return (
    <figure className="making__media" data-reveal="clip">
      <div className="making__frame">
        <video
          ref={videoRef}
          className="making__video"
          playsInline
          preload="metadata"
          poster={imgSrc(making.poster, [640, 1280])}
          width={1280}
          height={720}
          aria-label="Film inside the Lam Thao Cooperative workshop: workers steam glutinous rice, tend the still, stir steeping grapes and test the spirit, with narration."
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        >
          <source src={asset(making.videoSrc)} type="video/mp4" />
        </video>
        <span className="making__tag">{making.tag}</span>
        <span className="making__time" aria-hidden="true">
          {making.videoRuntime}
        </span>
        <button
          type="button"
          className="making__play"
          onClick={toggle}
          aria-label={playing ? "Pause the workshop film" : "Play the workshop film"}
        >
          <span className="making__play-icon" aria-hidden="true">
            {playing ? (
              <svg viewBox="0 0 16 16" width="12" height="12">
                <rect x="3" y="2" width="3.4" height="12" rx="0.8" fill="currentColor" />
                <rect x="9.6" y="2" width="3.4" height="12" rx="0.8" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" width="12" height="12">
                <path d="M4 2.2v11.6L13.4 8 4 2.2z" fill="currentColor" />
              </svg>
            )}
          </span>
          {playing ? "Pause" : "Play film"}
        </button>
      </div>
      <figcaption>{making.videoCaption}</figcaption>
    </figure>
  );
}

/* ———————————————————————— Section ———————————————————————— */

export default function CraftSection() {
  const { chart, harvest, stages, making } = CRAFT;

  return (
    <section id="craft" className="craft section-light" data-theme="light" aria-labelledby="craft-title">
      <div className="wrap">
        <KickerRow left={CRAFT.kicker.left} right={CRAFT.kicker.right} />

        <div className="craft__head">
          <h2 id="craft-title" className="display craft__title" data-reveal>
            {CRAFT.title}
          </h2>
          <p className="craft__lead" data-reveal style={{ "--d": "0.08s" } as CSSVars}>
            {CRAFT.lead}
          </p>
        </div>

        {/* ——— Visual data panels ——— */}
        <div className="craft__data">
          <article className="vpanel" data-reveal style={{ "--d": "0.05s" } as CSSVars}>
            <header className="vpanel__head">
              <span className="tag">{chart.tag}</span>
              <h3 className="vpanel__title">{chart.title}</h3>
            </header>
            <p className="vpanel__caption">{chart.caption}</p>
            <PriceChart />
            <p className="vpanel__note">{chart.note}</p>
          </article>

          <article className="vpanel" data-reveal style={{ "--d": "0.12s" } as CSSVars}>
            <header className="vpanel__head">
              <span className="tag">{harvest.tag}</span>
              <h3 className="vpanel__title">{harvest.title}</h3>
            </header>
            <div className="harvest-wrap">
              <HarvestDial />
              <ul className="harvest-legend">
                <li>
                  <span className="harvest-legend__swatches" aria-hidden="true">
                    <i style={{ background: "#783C48" }} />
                    <i style={{ background: "#AB9A92" }} />
                  </span>
                  {harvest.typical}
                </li>
                <li>
                  <span className="harvest-legend__swatches" aria-hidden="true">
                    <i style={{ background: "#C58A4F" }} />
                    <i className="is-ghost" />
                  </span>
                  {harvest.y2026}
                </li>
              </ul>
              <p className="harvest-illustrative">{harvest.illustrative}</p>
            </div>
            <p className="vpanel__note">{harvest.note}</p>
          </article>
        </div>

        {/* ——— Narrative bridge ——— */}
        <div className="craft__duo">
          {CRAFT.paragraphs.map((p, i) => (
            <p key={i} data-reveal style={{ "--d": `${i * 0.08}s` } as CSSVars}>
              {p}
            </p>
          ))}
        </div>

        {/* ——— Four stages ——— */}
        <div className="stages-head">
          <h3 className="display stages-head__title" data-reveal>
            {CRAFT.stagesTitle}
          </h3>
          <span className="stages-head__note tag">{CRAFT.stagesNote}</span>
        </div>

        <ol className="stages">
          {stages.map((s, i) => (
            <li key={s.num} className="stage" data-reveal style={{ "--d": `${i * 0.07}s` } as CSSVars}>
              <div className="stage__media">
                <Picture
                  name={s.src}
                  widths={s.widths}
                  sizes="(max-width: 640px) 92vw, (max-width: 1000px) 46vw, 290px"
                  alt={s.alt}
                  width={1100}
                  height={825}
                />
              </div>
              <div className="stage__body">
                <span className="stage__num">{s.num}</span>
                <h4 className="stage__title">{s.title}</h4>
                <p className="stage__text">{s.text}</p>
                <p className="stage__caption">{s.caption}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* ——— In the making ——— */}
        <div className="making">
          <WorkshopFilm />

          <div className="making__copy" data-reveal style={{ "--d": "0.1s" } as CSSVars}>
            <span className="tag">{making.label}</span>
            <span className="making__rule" aria-hidden="true" />
            <blockquote className="making__quote">
              &ldquo;{making.quote}&rdquo;
            </blockquote>
            <p className="making__attr">— {making.attribution}</p>
            <p className="making__support">{making.support}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
