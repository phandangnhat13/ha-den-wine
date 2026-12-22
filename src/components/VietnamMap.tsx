/**
 * Stylised, hand-drawn map of Việt Nam marking the three places named in the
 * feature: Phú Thọ (highlighted, with Lâm Thao Cooperative), Đà Lạt (Lâm Đồng)
 * and Ninh Thuận. Purely illustrative — not a navigational map.
 */
const VN_OUTLINE =
  "M78,66 C84.3,60.0 89.7,49.3 100.0,44.0 C110.3,38.7 125.7,37.3 140.0,34.0 C154.3,30.7 170.7,24.7 186.0,24.0 C201.3,23.3 218.3,26.3 232.0,30.0 C245.7,33.7 259.0,40.0 268.0,46.0 C277.0,52.0 287.0,60.0 286.0,66.0 C285.0,72.0 269.2,76.7 262.0,82.0 C254.8,87.3 248.0,91.3 243.0,98.0 C238.0,104.7 236.5,114.0 232.0,122.0 C227.5,130.0 217.7,137.0 216.0,146.0 C214.3,155.0 217.0,167.3 222.0,176.0 C227.0,184.7 244.3,189.7 246.0,198.0 C247.7,206.3 237.3,217.0 232.0,226.0 C226.7,235.0 214.7,242.7 214.0,252.0 C213.3,261.3 221.7,271.7 228.0,282.0 C234.3,292.3 245.3,304.3 252.0,314.0 C258.7,323.7 266.3,332.0 268.0,340.0 C269.7,348.0 264.7,354.7 262.0,362.0 C259.3,369.3 252.7,377.0 252.0,384.0 C251.3,391.0 259.3,396.7 258.0,404.0 C256.7,411.3 249.3,420.3 244.0,428.0 C238.7,435.7 231.3,443.0 226.0,450.0 C220.7,457.0 218.3,462.7 212.0,470.0 C205.7,477.3 196.0,487.0 188.0,494.0 C180.0,501.0 172.3,511.3 164.0,512.0 C155.7,512.7 146.3,505.0 138.0,498.0 C129.7,491.0 117.3,479.7 114.0,470.0 C110.7,460.3 120.3,448.7 118.0,440.0 C115.7,431.3 105.0,427.0 100.0,418.0 C95.0,409.0 89.3,396.3 88.0,386.0 C86.7,375.7 87.0,363.3 92.0,356.0 C97.0,348.7 110.3,347.0 118.0,342.0 C125.7,337.0 134.0,333.0 138.0,326.0 C142.0,319.0 143.0,309.0 142.0,300.0 C141.0,291.0 134.7,281.3 132.0,272.0 C129.3,262.7 129.3,253.7 126.0,244.0 C122.7,234.3 115.7,223.7 112.0,214.0 C108.3,204.3 106.7,195.3 104.0,186.0 C101.3,176.7 101.7,167.7 96.0,158.0 C90.3,148.3 76.7,137.7 70.0,128.0 C63.3,118.3 57.3,108.0 56.0,100.0 C54.7,92.0 58.3,85.7 62.0,80.0 C65.7,74.3 71.7,72.0 78.0,66.0 Z";

export default function VietnamMap() {
  return (
    <svg
      className="vnmap"
      viewBox="0 0 520 540"
      role="img"
      aria-label="Stylised map of Việt Nam marking three grape-growing places: Phú Thọ in the north, highlighted, home of Lâm Thao Cooperative; Đà Lạt in Lâm Đồng; and Ninh Thuận on the south-central coast."
    >
      {/* map body */}
      <g>
        <path d={VN_OUTLINE} fill="#EFEBE1" stroke="none" />
        <path d={VN_OUTLINE} fill="none" stroke="rgba(32,37,34,0.62)" strokeWidth="1.3" strokeLinejoin="round" />
        <path
          d={VN_OUTLINE}
          fill="none"
          stroke="rgba(32,37,34,0.32)"
          strokeWidth="1"
          strokeDasharray="1.5 5"
          strokeLinecap="round"
          transform="translate(171 268) scale(0.86) translate(-171 -268)"
        />
        <path
          d={VN_OUTLINE}
          fill="none"
          stroke="rgba(32,37,34,0.18)"
          strokeWidth="1"
          strokeDasharray="1.5 6"
          strokeLinecap="round"
          transform="translate(171 268) scale(0.7) translate(-171 -268)"
        />
      </g>

      {/* country label */}
      <text
        x="139"
        y="205"
        className="vnmap__country"
        transform="rotate(71 139 205)"
      >
        VIỆT NAM
      </text>

      {/* compass */}
      <g className="vnmap__compass" aria-hidden="true" transform="translate(474 44)">
        <path d="M0,18 L0,-10 M0,-10 L-4,-3 M0,-10 L4,-3" fill="none" stroke="rgba(32,37,34,0.55)" strokeWidth="1" />
        <text x="0" y="-16" textAnchor="middle">N</text>
      </g>

      {/* ——— Đà Lạt ——— */}
      <g className="vnmap__marker vnmap__marker--minor">
        <g transform="translate(196 392)">
          <circle r="8" fill="none" stroke="rgba(32,37,34,0.38)" strokeWidth="1" />
          <circle r="3.2" fill="#202522" />
        </g>
        <path d="M204 392 L 288 372" fill="none" stroke="rgba(32,37,34,0.42)" strokeWidth="1" />
        <text x="300" y="368" className="vnmap__label">ĐÀ LẠT</text>
        <text x="300" y="385" className="vnmap__sub">Lâm Đồng</text>
      </g>

      {/* ——— Ninh Thuận ——— */}
      <g className="vnmap__marker vnmap__marker--minor">
        <g transform="translate(247 422)">
          <circle r="8" fill="none" stroke="rgba(32,37,34,0.38)" strokeWidth="1" />
          <circle r="3.2" fill="#202522" />
        </g>
        <path d="M255 422 L 288 446" fill="none" stroke="rgba(32,37,34,0.42)" strokeWidth="1" />
        <text x="300" y="443" className="vnmap__label">NINH THUẬN</text>
        <text x="300" y="460" className="vnmap__sub">South-central coast</text>
      </g>

      {/* ——— Phú Thọ (highlighted) ——— */}
      <g className="vnmap__marker vnmap__marker--major">
        <g transform="translate(168 112)">
          <circle className="vnmap__pulse vnmap__pulse--1" r="11" fill="none" stroke="rgba(163,68,69,0.55)" strokeWidth="1.2" />
          <circle className="vnmap__pulse vnmap__pulse--2" r="11" fill="none" stroke="rgba(163,68,69,0.45)" strokeWidth="1.2" />
          <circle r="10" fill="rgba(163,68,69,0.14)" />
          <circle r="4.4" fill="#A34445" />
        </g>
        <path d="M180 108 L 288 92" fill="none" stroke="rgba(120,60,72,0.6)" strokeWidth="1" />
        <text x="300" y="86" className="vnmap__label vnmap__label--major">PHÚ THỌ</text>
        <text x="300" y="104" className="vnmap__sub vnmap__sub--strong">Lâm Thao Cooperative</text>
        <text x="300" y="121" className="vnmap__sub">Four hectares of Hạ Đen grapes</text>
      </g>

      {/* caption tick */}
      <g aria-hidden="true" transform="translate(56 520)">
        <path d="M0 0 H 30" stroke="rgba(32,37,34,0.4)" strokeWidth="1" />
        <text x="38" y="3.5" className="vnmap__scale">
          Illustrative — not to scale
        </text>
      </g>
    </svg>
  );
}
