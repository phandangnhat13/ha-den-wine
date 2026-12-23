import { CRAFT } from "../data/content";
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
      aria-label="Bar chart of grape prices per kilogram in Vietnamese đồng. Hạ Đen fresh fruit: 150,000. Hạ Đen third-grade fruit for liquor: 60,000 to 70,000. Ninh Thuận and Đà Lạt processing grapes: 20,000 to 30,000."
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

/* ———————————————————————— Stage 01 line illustration ———————————————————————— */

function SteamerIllustration() {
  return (
    <svg
      className="steamer"
      viewBox="0 0 400 300"
      role="img"
      aria-label="Line illustration: tiers of a steamer and a covered pot over a firewood-heated stove, with steam rising."
    >
      {/* steam */}
      <g fill="none" stroke="rgba(32,37,34,0.42)" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
        <path d="M174 90 C164 77 184 69 174 55 C166 44 179 37 175 27" />
        <path d="M200 84 C190 69 212 61 201 47 C194 37 206 29 203 19" />
        <path d="M226 90 C218 79 236 71 227 59 C220 49 232 43 228 33" />
      </g>

      {/* lid + steamer tiers + pot */}
      <g fill="#F3EFE5" stroke="#2B2F2A" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <rect x="195" y="86" width="10" height="10" rx="4" />
        <path d="M134 120 Q200 88 266 120 Z" />
        <rect x="127" y="120" width="146" height="15" rx="2" />
        <rect x="125" y="135" width="150" height="15" rx="2" />
        <rect x="117" y="150" width="166" height="80" rx="14" />
        <line x1="117" y1="160" x2="283" y2="160" />
        <path d="M117 172 q-18 0 -18 12 q0 11 18 11" fill="none" />
        <path d="M283 172 q18 0 18 12 q0 11 -18 11" fill="none" />
      </g>
      {/* tier stitch lines */}
      <g stroke="rgba(32,37,34,0.28)" strokeWidth="1" aria-hidden="true">
        <line x1="140" y1="127.5" x2="260" y2="127.5" strokeDasharray="1 6" strokeLinecap="round" />
        <line x1="140" y1="142.5" x2="260" y2="142.5" strokeDasharray="1 6" strokeLinecap="round" />
      </g>

      {/* stove */}
      <g fill="none" stroke="#2B2F2A" strokeWidth="1.3" strokeLinejoin="round" aria-hidden="true">
        <path d="M128 230 H272 V254 H128 Z" fill="#EBE6DA" />
        <path d="M164 254 V238 H236 V254" />
      </g>
      {/* fire */}
      <g aria-hidden="true">
        <path d="M181 253 C176 244 185 242 182 233 C191 239 192 247 188 253 Z" fill="#A34445" />
        <path d="M200 253 C194 242 205 238 201 227 C212 235 213 246 208 253 Z" fill="#A34445" />
        <path d="M217 253 C214 246 220 243 218 237 C225 242 225 248 222 253 Z" fill="#C58A4F" />
      </g>

      {/* firewood */}
      <g fill="#EBE6DA" stroke="#2B2F2A" strokeWidth="1.3" aria-hidden="true">
        <rect x="62" y="240" width="56" height="11" rx="5.5" />
        <rect x="72" y="250" width="52" height="9" rx="4.5" />
        <circle cx="62" cy="245.5" r="5.5" />
        <circle cx="123" cy="250" r="5" />
      </g>

      {/* ground */}
      <line x1="40" y1="260" x2="362" y2="260" stroke="rgba(32,37,34,0.35)" strokeWidth="1" aria-hidden="true" />
      <line x1="40" y1="266" x2="362" y2="266" stroke="rgba(32,37,34,0.14)" strokeWidth="1" aria-hidden="true" />
    </svg>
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
                {s.media === "illustration" ? (
                  <>
                    <SteamerIllustration />
                    <span className="stage__media-tag">{s.caption}</span>
                  </>
                ) : (
                  <Picture
                    name={s.src}
                    widths={s.widths}
                    sizes="(max-width: 640px) 92vw, (max-width: 1000px) 46vw, 290px"
                    alt={s.alt}
                    width={1100}
                    height={825}
                  />
                )}
              </div>
              <div className="stage__body">
                <span className="stage__num">{s.num}</span>
                <h4 className="stage__title">{s.title}</h4>
                <p className="stage__text">{s.text}</p>
                {s.media === "photo" && <p className="stage__caption">{s.caption}</p>}
              </div>
            </li>
          ))}
        </ol>

        {/* ——— In the making ——— */}
        <div className="making">
          <figure className="making__media" data-reveal="clip">
            <div className="making__frame">
              <Picture
                name={making.imageSrc}
                widths={making.imageWidths}
                sizes="(max-width: 960px) 94vw, 780px"
                alt={making.imageAlt}
                width={1178}
                height={735}
              />
              <span className="making__tag">{making.tag}</span>
            </div>
            <figcaption>{making.imageCaption}</figcaption>
          </figure>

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
