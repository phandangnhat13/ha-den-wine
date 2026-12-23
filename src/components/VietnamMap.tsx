/**
 * Stylised map of Viet Nam, drawn from Natural Earth boundary data
 * (simplified) and marking the three places named in the report:
 * Phu Tho (highlighted, with Lam Thao Cooperative), Da Lat and Ninh Thuan.
 * The Hoang Sa and Truong Sa archipelagos are shown as illustrative islet
 * clusters east of the mainland. Purely illustrative — not a navigational map.
 */
const VN_OUTLINE =
  "M134.5,528.1 L137.7,530.0 L149.1,526.8 L154.1,522.7 L161.3,511.9 L181.9,504.4 L187.2,496.4 L192.3,497.6 L195.7,494.4 L199.7,485.2 L198.8,482.3 L202.9,478.1 L203.3,468.9 L209.1,467.6 L209.0,465.8 L211.7,467.3 L210.6,469.6 L212.1,470.7 L215.0,468.6 L217.2,469.2 L237.8,457.7 L242.0,457.7 L245.1,450.8 L248.7,449.8 L250.5,451.2 L259.4,442.6 L264.5,442.7 L266.8,438.2 L272.9,437.8 L275.2,435.5 L276.1,429.0 L278.6,428.9 L281.6,420.3 L283.7,418.7 L280.8,410.3 L285.3,407.1 L281.7,405.3 L281.9,402.1 L286.8,402.0 L284.2,398.2 L286.1,397.0 L281.3,393.2 L284.9,389.7 L283.1,393.7 L287.1,395.7 L289.7,391.5 L286.3,387.1 L289.6,383.3 L284.6,375.7 L285.1,362.9 L281.7,355.1 L284.2,354.8 L284.6,349.3 L282.7,348.5 L281.6,337.8 L277.0,328.0 L277.2,322.5 L271.8,311.9 L272.6,304.1 L268.2,297.6 L266.6,298.9 L263.8,295.0 L261.7,294.8 L251.4,279.6 L250.4,276.9 L253.1,275.3 L252.4,273.6 L249.0,273.2 L248.1,275.7 L246.2,274.5 L248.7,270.7 L245.4,271.1 L242.9,267.2 L241.4,267.7 L217.2,249.3 L213.3,241.9 L199.5,231.3 L191.6,217.2 L194.9,213.5 L191.2,209.3 L192.1,207.9 L188.5,207.6 L179.5,201.4 L172.6,193.2 L170.0,184.4 L168.9,184.9 L164.9,179.0 L171.5,167.9 L170.2,165.1 L171.6,157.1 L175.0,151.8 L175.5,147.5 L177.9,145.9 L180.3,148.3 L189.0,138.2 L196.3,137.2 L197.5,132.3 L196.6,131.4 L196.4,133.9 L195.9,132.2 L197.3,129.8 L196.0,125.6 L201.6,120.6 L203.6,122.0 L202.0,118.0 L203.6,116.5 L211.0,120.9 L212.6,118.7 L215.7,118.9 L215.9,116.9 L219.7,116.5 L222.0,119.3 L223.6,114.7 L224.6,117.7 L223.1,120.0 L224.4,120.1 L231.1,105.6 L232.0,102.6 L229.7,106.0 L227.9,105.2 L229.4,103.3 L242.2,97.0 L236.9,97.6 L226.9,103.4 L224.4,100.4 L229.5,101.2 L230.2,98.1 L233.9,97.0 L236.3,93.7 L239.1,94.6 L238.2,96.6 L245.0,94.7 L243.0,92.1 L238.1,90.7 L237.4,88.5 L226.6,90.7 L224.5,88.1 L220.9,90.2 L219.0,85.6 L215.7,86.3 L210.1,82.8 L211.0,79.2 L200.9,76.5 L199.2,78.2 L199.2,67.4 L195.1,65.1 L194.9,61.3 L196.6,56.6 L200.5,57.0 L203.9,49.7 L194.3,45.0 L186.2,47.6 L180.9,43.2 L172.9,45.8 L168.1,41.0 L163.1,40.6 L162.7,37.7 L155.0,30.0 L151.3,34.1 L147.4,34.3 L138.6,39.1 L140.1,44.7 L135.9,49.3 L130.9,48.0 L123.9,53.7 L120.4,50.8 L121.0,48.3 L116.2,49.6 L111.0,59.8 L100.6,50.2 L97.0,56.9 L93.0,50.6 L90.1,49.4 L88.9,54.1 L86.0,54.9 L85.6,58.1 L80.7,61.9 L77.4,60.6 L76.0,56.9 L63.7,50.7 L59.8,53.8 L60.8,55.2 L55.5,61.3 L55.9,62.9 L52.0,63.3 L55.1,68.9 L67.4,79.7 L69.3,88.5 L74.1,85.8 L74.3,82.0 L75.7,86.7 L79.5,86.5 L79.5,90.8 L75.7,96.2 L77.7,95.1 L76.4,100.3 L73.7,102.2 L76.8,102.8 L76.7,105.0 L83.5,113.9 L86.8,114.0 L87.1,115.9 L92.4,117.8 L94.6,116.5 L101.8,121.9 L103.9,121.5 L105.8,115.3 L113.5,113.7 L115.9,111.3 L120.3,113.9 L121.6,113.0 L128.2,120.1 L132.9,121.7 L124.3,128.4 L126.9,131.6 L133.6,128.3 L135.5,130.6 L132.0,132.1 L132.5,136.4 L144.2,140.9 L139.4,146.6 L139.1,151.2 L135.3,152.4 L132.9,156.9 L130.0,157.3 L125.7,154.3 L114.3,154.7 L116.0,161.0 L107.9,167.6 L117.9,171.3 L118.8,174.0 L129.5,178.5 L136.0,184.5 L148.8,187.5 L150.8,189.9 L148.7,191.7 L148.0,196.7 L150.6,200.6 L153.0,203.1 L155.2,202.8 L154.8,205.0 L156.8,206.0 L160.6,205.3 L163.3,211.2 L165.2,211.8 L164.1,215.4 L168.9,222.7 L184.7,236.8 L186.9,235.4 L191.0,245.4 L194.7,245.3 L194.7,255.7 L198.5,259.7 L199.2,264.2 L200.8,265.1 L205.0,261.0 L207.9,268.6 L213.8,269.7 L214.4,273.2 L220.0,277.1 L224.2,276.6 L222.5,282.2 L216.8,284.2 L216.2,287.8 L220.3,291.8 L221.7,296.1 L225.8,296.7 L227.6,299.4 L229.4,298.6 L229.2,311.0 L224.4,312.4 L228.2,316.4 L225.7,319.8 L227.4,325.4 L220.1,342.2 L220.9,345.8 L224.0,347.0 L223.9,353.2 L226.6,355.1 L229.2,362.2 L229.6,367.7 L225.0,381.9 L228.1,390.8 L226.9,401.8 L222.8,405.6 L220.4,402.5 L214.4,404.4 L209.2,410.9 L202.8,410.9 L199.7,414.9 L190.3,414.6 L192.0,418.1 L190.3,421.4 L191.5,424.8 L178.1,421.3 L175.3,425.8 L173.2,424.7 L170.7,426.6 L173.8,432.3 L172.5,437.7 L183.0,445.8 L183.6,448.3 L181.6,448.1 L181.5,450.2 L183.0,454.4 L175.1,450.2 L174.8,452.8 L172.0,452.0 L169.7,446.3 L158.4,448.4 L155.4,452.0 L147.8,450.1 L148.3,448.7 L145.4,451.0 L147.7,456.8 L140.3,463.4 L131.6,463.2 L128.2,467.4 L126.3,466.8 L125.7,468.5 L130.8,473.7 L128.8,474.2 L127.3,479.0 L136.8,474.5 L140.2,478.6 L143.7,478.4 L147.0,482.0 L140.5,485.3 L138.7,490.9 L136.7,521.2 L137.9,523.0 L136.5,525.9 L134.4,526.0 Z";

const VN_ISLANDS = [
  "M111.6,465.8 L109.5,468.8 L106.7,468.2 L106.5,468.9 L107.4,471.0 L109.2,471.5 L110.3,472.9 L112.4,481.5 L112.6,483.8 L111.3,483.7 L112.0,484.5 L113.0,484.3 L112.7,480.9 L114.0,480.9 L113.0,478.1 L114.9,472.7 L114.9,468.7 L114.0,467.3 Z",
  "M198.5,522.6 L196.0,523.4 L195.3,524.9 L194.0,524.5 L194.6,525.3 L194.1,526.2 L194.8,527.4 L197.6,527.3 L196.7,526.3 L197.5,525.3 L198.8,526.8 L201.2,525.6 L200.8,524.6 L200.0,525.7 L198.6,525.2 L197.8,524.2 L198.7,523.6 Z",
];

/* Archipelagos east of the mainland — illustrative islet clusters.
   Islet tuple: [cx, cy, rx, ry, rotation] */
type Islet = [number, number, number, number, number];

const HOANG_SA: Islet[] = [
  [346, 252, 3.2, 1.6, -25],
  [356, 246, 2.4, 1.2, -15],
  [360, 262, 3.6, 1.8, -30],
  [368, 250, 2.0, 1.0, -10],
  [372, 270, 3.0, 1.5, -20],
  [380, 258, 2.6, 1.2, -35],
  [384, 274, 2.2, 1.1, -15],
  [350, 272, 2.2, 1.1, -20],
  [344, 264, 1.8, 0.9, -10],
  [390, 267, 1.6, 0.9, -25],
];
const HOANG_SA_DOTS: [number, number][] = [
  [352, 258], [366, 280], [376, 244], [378, 284], [392, 281], [340, 256],
];

const TRUONG_SA: Islet[] = [
  [422, 448, 3.0, 1.5, -20],
  [432, 442, 2.2, 1.1, -30],
  [440, 454, 3.4, 1.6, -15],
  [450, 446, 2.4, 1.2, -25],
  [458, 460, 2.8, 1.3, -10],
  [430, 468, 3.2, 1.5, -25],
  [444, 474, 2.6, 1.3, -20],
  [416, 480, 2.2, 1.1, -15],
  [456, 484, 3.0, 1.4, -30],
  [434, 490, 2.2, 1.1, -10],
  [446, 496, 2.6, 1.2, -20],
  [464, 472, 1.8, 0.9, -15],
];
const TRUONG_SA_DOTS: [number, number][] = [
  [426, 438], [448, 436], [462, 446], [420, 462], [428, 498], [452, 466], [468, 494], [410, 470],
];

export default function VietnamMap() {
  return (
    <svg
      className="vnmap"
      viewBox="0 0 520 560"
      role="img"
      aria-label="Stylised map of Viet Nam marking three places named in the report: Phu Tho in the north, highlighted (Lam Thao Cooperative), Da Lat and Ninh Thuan, with the Hoang Sa and Truong Sa archipelagos shown east of the mainland."
    >
      {/* map body */}
      <g>
        <path d={VN_OUTLINE} fill="#EFEBE1" stroke="none" />
        <path d={VN_OUTLINE} fill="none" stroke="rgba(32,37,34,0.62)" strokeWidth="1.3" strokeLinejoin="round" />
        {VN_ISLANDS.map((d) => (
          <path key={d} d={d} fill="#EFEBE1" stroke="rgba(32,37,34,0.5)" strokeWidth="1" strokeLinejoin="round" />
        ))}
      </g>

      {/* country label */}
      <text x="238" y="226" className="vnmap__country" transform="rotate(72 238 226)">
        VIET NAM
      </text>

      {/* compass */}
      <g className="vnmap__compass" aria-hidden="true" transform="translate(474 44)">
        <path d="M0,18 L0,-10 M0,-10 L-4,-3 M0,-10 L4,-3" fill="none" stroke="rgba(32,37,34,0.55)" strokeWidth="1" />
        <text x="0" y="-16" textAnchor="middle">N</text>
      </g>

      {/* ——— Hoang Sa & Truong Sa archipelagos ——— */}
      <g className="vnmap__archipelago" aria-hidden="true">
        {HOANG_SA.map(([x, y, rx, ry, rot], i) => (
          <ellipse key={`hs-${i}`} cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${rot} ${x} ${y})`} fill="#EFEBE1" stroke="rgba(32,37,34,0.6)" strokeWidth="0.9" />
        ))}
        {HOANG_SA_DOTS.map(([x, y], i) => (
          <circle key={`hsd-${i}`} cx={x} cy={y} r="0.9" fill="rgba(32,37,34,0.55)" />
        ))}
        {TRUONG_SA.map(([x, y, rx, ry, rot], i) => (
          <ellipse key={`ts-${i}`} cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${rot} ${x} ${y})`} fill="#EFEBE1" stroke="rgba(32,37,34,0.6)" strokeWidth="0.9" />
        ))}
        {TRUONG_SA_DOTS.map(([x, y], i) => (
          <circle key={`tsd-${i}`} cx={x} cy={y} r="0.9" fill="rgba(32,37,34,0.55)" />
        ))}
      </g>
      <g aria-hidden="true">
        <path d="M390 262 L 399 260" fill="none" stroke="rgba(32,37,34,0.42)" strokeWidth="1" />
        <text x="404" y="258" className="vnmap__label">HOÀNG SA</text>
        <text x="404" y="274" className="vnmap__sub">Việt Nam</text>
        <text x="440" y="522" textAnchor="middle" className="vnmap__label">TRƯỜNG SA</text>
        <text x="440" y="537" textAnchor="middle" className="vnmap__sub">Việt Nam</text>
      </g>

      {/* ——— Da Lat ——— */}
      <g className="vnmap__marker vnmap__marker--minor">
        <g transform="translate(255.9 415.7)">
          <circle r="8" fill="none" stroke="rgba(32,37,34,0.38)" strokeWidth="1" />
          <circle r="3.2" fill="#202522" />
        </g>
        <path d="M263 412 L 296 394" fill="none" stroke="rgba(32,37,34,0.42)" strokeWidth="1" />
        <text x="308" y="390" className="vnmap__label">DA LAT</text>
      </g>

      {/* ——— Ninh Thuan ——— */}
      <g className="vnmap__marker vnmap__marker--minor">
        <g transform="translate(273.7 428.2)">
          <circle r="8" fill="none" stroke="rgba(32,37,34,0.38)" strokeWidth="1" />
          <circle r="3.2" fill="#202522" />
        </g>
        <path d="M280 431 L 296 458" fill="none" stroke="rgba(32,37,34,0.42)" strokeWidth="1" />
        <text x="308" y="457" className="vnmap__label">NINH THUAN</text>
      </g>

      {/* ——— Phu Tho (highlighted) ——— */}
      <g className="vnmap__marker vnmap__marker--major">
        <g transform="translate(152.6 98.7)">
          <circle className="vnmap__pulse vnmap__pulse--1" r="11" fill="none" stroke="rgba(163,68,69,0.55)" strokeWidth="1.2" />
          <circle className="vnmap__pulse vnmap__pulse--2" r="11" fill="none" stroke="rgba(163,68,69,0.45)" strokeWidth="1.2" />
          <circle r="10" fill="rgba(163,68,69,0.14)" />
          <circle r="4.4" fill="#A34445" />
        </g>
        <path d="M160 96 L 296 78" fill="none" stroke="rgba(120,60,72,0.6)" strokeWidth="1" />
        <text x="308" y="74" className="vnmap__label vnmap__label--major">PHU THO</text>
        <text x="308" y="92" className="vnmap__sub vnmap__sub--strong">Lam Thao Cooperative</text>
        <text x="308" y="109" className="vnmap__sub">Four hectares of Ha Den grapes</text>
      </g>

      {/* caption tick */}
      <g aria-hidden="true" transform="translate(52 548)">
        <path d="M0 0 H 30" stroke="rgba(32,37,34,0.4)" strokeWidth="1" />
        <text x="38" y="3.5" className="vnmap__scale">
          Illustrative — not to scale
        </text>
      </g>
    </svg>
  );
}
