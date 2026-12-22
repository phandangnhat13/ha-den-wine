/**
 * SVG art for the "Say Nho Em Winery" game.
 * Hand-drawn in the feature's palette (cream line, plum, amber, copper, teal)
 * so the game reads as part of the magazine rather than an emoji sticker sheet.
 */
import type { IngId } from "./data";

const CREAM = "#EFEAD9";
const AMBER = "#E6AC69";
const PLUM = "#8E3B55";

/* ———————————————————————— Small UI glyphs ———————————————————————— */

export function GrapeMark({ size = 22 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 26" width={size} height={size * 1.08} aria-hidden="true">
      <path d="M12 1 C11 4 13 5 12 8" stroke="#B79A7A" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M12 5 C8 2 5 5 9 7 Z" fill="#6E8F5C" />
      <circle cx="8.4" cy="11" r="3" fill={PLUM} />
      <circle cx="15.6" cy="11" r="3" fill="#6B2A43" />
      <circle cx="12" cy="10" r="3" fill="#A34445" />
      <circle cx="9.4" cy="16" r="3" fill="#51203A" />
      <circle cx="14.6" cy="16" r="3" fill="#7C3149" />
      <circle cx="12" cy="21" r="2.7" fill="#3E172C" />
    </svg>
  );
}

export function BookIcon() {
  return (
    <svg viewBox="0 0 18 18" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 4.2C7.4 3.1 5 3 3 3.4v10.2c2-.4 4.4-.3 6 .8 1.6-1.1 4-1.2 6-.8V3.4c-2-.4-4.4-.3-6 .8Z" />
      <path d="M9 4.2v10.2" />
    </svg>
  );
}

export function PauseIcon() {
  return (
    <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" fill="currentColor">
      <rect x="3.2" y="2.4" width="3.2" height="11.2" rx="0.8" />
      <rect x="9.6" y="2.4" width="3.2" height="11.2" rx="0.8" />
    </svg>
  );
}

export function FlameIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" fill="currentColor">
      <path d="M8.4 1.4c.4 2.2 2.3 3.2 3 5.1.8 2.2-.2 5-3.2 6.4-3 1.4-6.1-.2-6.1-3.4 0-1.9 1.3-3 2.2-4.2.2 1 .7 1.6 1.3 1.9C5.2 5 6.4 2.6 8.4 1.4Z" />
    </svg>
  );
}

/* ———————————————————————— Scene backgrounds ———————————————————————— */

export function VineyardBg() {
  return (
    <svg className="hg-bg" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="hgSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#151f1d" />
          <stop offset="55%" stopColor="#26332d" />
          <stop offset="100%" stopColor="#4a4435" />
        </linearGradient>
        <linearGradient id="hgSoil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f261d" />
          <stop offset="100%" stopColor="#1a1511" />
        </linearGradient>
      </defs>
      <rect width="800" height="520" fill="url(#hgSky)" />
      <circle cx="640" cy="118" r="54" fill={AMBER} opacity="0.16" />
      <circle cx="640" cy="118" r="26" fill={AMBER} opacity="0.3" />
      <path d="M0 300 L0 230 Q120 190 250 232 Q400 180 560 236 Q690 200 800 228 L800 300 Z" fill="#1b2723" opacity="0.85" />
      <rect y="292" width="800" height="228" fill="url(#hgSoil)" />
      <rect x="36" y="312" width="728" height="180" rx="16" fill="#241c15" stroke="#3d2f21" strokeWidth="2" />
      <g stroke="#3d2f21" strokeWidth="2" opacity="0.7">
        <line x1="70" y1="352" x2="730" y2="352" />
        <line x1="70" y1="398" x2="730" y2="398" />
        <line x1="70" y1="444" x2="730" y2="444" />
      </g>
      {/* trellis posts */}
      <g fill="#6a6155" stroke="#2c2620" strokeWidth="2">
        <rect x="78" y="66" width="12" height="300" />
        <rect x="394" y="66" width="12" height="300" />
        <rect x="710" y="66" width="12" height="300" />
      </g>
      <g stroke={CREAM} strokeWidth="1.6" opacity="0.22">
        <line x1="0" y1="92" x2="800" y2="92" />
        <line x1="0" y1="126" x2="800" y2="126" />
        <line x1="0" y1="166" x2="800" y2="166" />
      </g>
      {/* canopy */}
      <g fill="#2c4632">
        <ellipse cx="140" cy="70" rx="88" ry="34" />
        <ellipse cx="286" cy="64" rx="96" ry="36" />
        <ellipse cx="430" cy="72" rx="92" ry="34" />
        <ellipse cx="566" cy="64" rx="98" ry="36" />
        <ellipse cx="690" cy="70" rx="88" ry="34" />
      </g>
      <g fill="#3a5a3f" opacity="0.9">
        <ellipse cx="180" cy="80" rx="62" ry="24" />
        <ellipse cx="340" cy="78" rx="66" ry="26" />
        <ellipse cx="490" cy="82" rx="62" ry="24" />
        <ellipse cx="632" cy="78" rx="66" ry="25" />
      </g>
    </svg>
  );
}

export function WorkshopBg() {
  return (
    <svg className="hg-bg" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="hgWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d2622" />
          <stop offset="100%" stopColor="#2a322c" />
        </linearGradient>
        <linearGradient id="hgFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#232925" />
          <stop offset="100%" stopColor="#161b18" />
        </linearGradient>
        <radialGradient id="hgLamp" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={AMBER} stopOpacity="0.42" />
          <stop offset="100%" stopColor={AMBER} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="330" fill="url(#hgWall)" />
      <rect y="330" width="800" height="190" fill="url(#hgFloor)" />
      <line x1="0" y1="330" x2="800" y2="330" stroke="#101512" strokeWidth="3" />
      {/* roof trusses */}
      <rect width="800" height="46" fill="#131916" />
      <g stroke="#2c3530" strokeWidth="3">
        <line x1="0" y1="46" x2="800" y2="46" />
        <line x1="90" y1="0" x2="140" y2="46" /><line x1="140" y1="0" x2="90" y2="46" />
        <line x1="290" y1="0" x2="340" y2="46" /><line x1="340" y1="0" x2="290" y2="46" />
        <line x1="490" y1="0" x2="540" y2="46" /><line x1="540" y1="0" x2="490" y2="46" />
        <line x1="670" y1="0" x2="720" y2="46" /><line x1="720" y1="0" x2="670" y2="46" />
      </g>
      {/* hanging lamps */}
      <g>
        <circle cx="250" cy="120" r="92" fill="url(#hgLamp)" />
        <line x1="250" y1="46" x2="250" y2="92" stroke="#3a443e" strokeWidth="2" />
        <path d="M232 92 h36 l8 12 h-52 Z" fill={AMBER} opacity="0.9" />
        <circle cx="560" cy="118" r="86" fill="url(#hgLamp)" />
        <line x1="560" y1="46" x2="560" y2="92" stroke="#3a443e" strokeWidth="2" />
        <path d="M542 92 h36 l8 12 h-52 Z" fill={AMBER} opacity="0.9" />
      </g>
      {/* window + drums silhouettes */}
      <rect x="700" y="92" width="64" height="96" fill="#31443c" stroke="#0f1512" strokeWidth="3" opacity="0.8" />
      <line x1="732" y1="92" x2="732" y2="188" stroke="#0f1512" strokeWidth="2.5" opacity="0.8" />
      <g opacity="0.45">
        <rect x="10" y="356" width="46" height="74" rx="8" fill="#3b5c6c" stroke="#14262f" strokeWidth="2" />
        <ellipse cx="33" cy="357" rx="21" ry="5" fill="#0d1210" />
        <rect x="744" y="356" width="46" height="74" rx="8" fill="#3b5c6c" stroke="#14262f" strokeWidth="2" />
        <ellipse cx="767" cy="357" rx="21" ry="5" fill="#0d1210" />
      </g>
    </svg>
  );
}

export function BarBg() {
  return (
    <svg className="hg-bg" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="hgBarWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f1a16" />
          <stop offset="55%" stopColor="#1a2c24" />
          <stop offset="100%" stopColor="#0e1512" />
        </linearGradient>
        <radialGradient id="hgBarGlow" cx="50%" cy="34%" r="60%">
          <stop offset="0" stopColor={AMBER} stopOpacity="0.24" />
          <stop offset="100%" stopColor={AMBER} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hgNeon" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#5fae7c" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#5fae7c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="520" fill="url(#hgBarWall)" />
      <circle cx="160" cy="90" r="150" fill="url(#hgNeon)" />
      <circle cx="660" cy="110" r="140" fill="url(#hgNeon)" />
      <circle cx="410" cy="90" r="190" fill="url(#hgBarGlow)" />
      <g stroke="#31473d" strokeWidth="2" opacity="0.55" fill="none">
        <path d="M120 40 L160 40 L160 12 L200 12" />
        <path d="M620 30 L660 30 L660 10 L700 10" />
      </g>
      <rect y="372" width="800" height="148" fill="#0b110e" />
      <rect y="366" width="800" height="10" fill="#2a3a32" stroke="#0b110e" strokeWidth="1.5" />
    </svg>
  );
}

/* ———————————————————————— Draggable item art ———————————————————————— */

export function GrapeCluster({ size = 62 }: { size?: number }) {
  return (
    <svg viewBox="0 0 72 90" width={size} height={size * 1.25} aria-hidden="true">
      <path d="M36 3 C34 13 38 19 36 27" stroke="#9a7a58" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M36 15 C20 5 13 21 28 24 Z" fill="#5f8a55" />
      <path d="M36 15 C51 7 59 21 44 24 Z" fill="#4c7247" />
      <circle cx="25" cy="34" r="9" fill="#8e3b55" />
      <circle cx="40" cy="33" r="9" fill="#6b2a43" />
      <circle cx="32" cy="31" r="8.5" fill="#a34445" />
      <circle cx="24" cy="48" r="9" fill="#51203a" />
      <circle cx="40" cy="47" r="9" fill="#7c3149" />
      <circle cx="32" cy="60" r="9" fill="#5d2440" />
      <circle cx="32" cy="73" r="7" fill="#3a1529" />
      <g fill={CREAM} opacity="0.3">
        <circle cx="29" cy="28" r="2" /><circle cx="21" cy="45" r="1.8" /><circle cx="37" cy="44" r="1.8" /><circle cx="29" cy="57" r="1.6" />
      </g>
    </svg>
  );
}

export function BasketArt({ filled = false, size = 88 }: { filled?: boolean; size?: number }) {
  return (
    <svg viewBox="0 0 100 80" width={size} height={size * 0.8} aria-hidden="true">
      {filled && (
        <g>
          <circle cx="34" cy="28" r="9" fill="#8e3b55" />
          <circle cx="50" cy="24" r="9" fill="#5d2440" />
          <circle cx="66" cy="28" r="9" fill="#7c3149" />
          <circle cx="42" cy="17" r="8" fill="#a34445" />
          <circle cx="58" cy="16" r="8" fill="#6b2a43" />
        </g>
      )}
      <path d="M12 34 C20 10 80 10 88 34" fill="none" stroke="#c39a66" strokeWidth="4" strokeLinecap="round" />
      <path d="M10 34 H90 L80 72 H20 Z" fill="#7d5a38" stroke={CREAM} strokeWidth="1.6" strokeLinejoin="round" />
      <g stroke="#4d3420" strokeWidth="2">
        <line x1="14" y1="46" x2="86" y2="46" />
        <line x1="17" y1="58" x2="83" y2="58" />
      </g>
      <g stroke="#a67c4e" strokeWidth="1.4" opacity="0.7">
        <line x1="30" y1="35" x2="33" y2="71" /><line x1="50" y1="35" x2="50" y2="71" /><line x1="70" y1="35" x2="67" y2="71" />
      </g>
    </svg>
  );
}

export function DoorArt() {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true" fill="none" stroke={CREAM} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 42 V20 L24 8 L42 20 V42" />
      <path d="M16 42 V26 H32 V42" />
      <path d="M24 8 V16" />
      <circle cx="29" cy="34" r="1.2" fill={CREAM} stroke="none" />
      <path d="M4 42 H44" />
    </svg>
  );
}

export function BoilerArt({ fire }: { fire: "off" | "armed" | "burning" }) {
  return (
    <svg viewBox="0 0 92 100" width="84" height="92" aria-hidden="true">
      {fire === "burning" && <circle cx="46" cy="74" r="30" fill={AMBER} opacity="0.18" />}
      <rect x="14" y="18" width="64" height="68" rx="12" fill="#4a443c" stroke={CREAM} strokeWidth="1.6" />
      <line x1="18" y1="38" x2="74" y2="38" stroke={CREAM} strokeWidth="1" opacity="0.35" />
      <circle cx="46" cy="29" r="4.5" fill="none" stroke={CREAM} strokeWidth="1.2" opacity="0.7" />
      <path d="M30 86 C30 62 62 62 62 86 Z" fill="#17120e" />
      <g opacity={fire === "off" ? 0 : fire === "armed" ? 0.45 : 1}>
        <path d="M37 84 C38 68 50 70 48 60 C58 68 57 79 54 84 Z" fill={AMBER} />
        <path d="M42 84 C43 76 49 76 48 70 C53 75 53 81 51 84 Z" fill="#F2C078" />
      </g>
      <g fill="#2b2620" stroke={CREAM} strokeWidth="1" opacity="0.6">
        <rect x="12" y="86" width="10" height="7" rx="2" />
        <rect x="70" y="86" width="10" height="7" rx="2" />
      </g>
    </svg>
  );
}

export function SteamerArt() {
  return (
    <svg viewBox="0 0 88 100" width="80" height="92" aria-hidden="true">
      <rect x="16" y="10" width="56" height="80" rx="9" fill="#cfc7b4" stroke={CREAM} strokeWidth="1.6" />
      <rect x="16" y="10" width="56" height="80" rx="9" fill="none" stroke="#2a2620" strokeWidth="0.8" opacity="0.35" />
      <g stroke="#8c8270" strokeWidth="2.2">
        <line x1="18" y1="36" x2="70" y2="36" />
        <line x1="18" y1="62" x2="70" y2="62" />
      </g>
      <rect x="8" y="42" width="8" height="14" rx="3" fill="#a89e89" />
      <rect x="72" y="42" width="8" height="14" rx="3" fill="#a89e89" />
      <circle cx="60" cy="52" r="3.4" fill="#2a2620" />
      <g fill="#8c8270">
        <circle cx="30" cy="23" r="1.6" /><circle cx="38" cy="23" r="1.6" /><circle cx="46" cy="23" r="1.6" />
      </g>
    </svg>
  );
}

export function StillArt() {
  return (
    <svg viewBox="0 0 124 110" width="112" height="100" aria-hidden="true">
      {/* pot */}
      <rect x="8" y="44" width="40" height="56" rx="7" fill="#9c5c34" stroke={CREAM} strokeWidth="1.6" />
      <path d="M15 44 Q28 22 41 44 Z" fill="#b5713c" stroke={CREAM} strokeWidth="1.4" />
      {/* swan neck + column */}
      <path d="M28 28 Q28 8 64 8" fill="none" stroke="#c27a45" strokeWidth="5" strokeLinecap="round" />
      <rect x="56" y="12" width="16" height="88" rx="4" fill="#b5713c" stroke={CREAM} strokeWidth="1.4" />
      <g fill="#2a1a10" opacity="0.8">
        <circle cx="64" cy="30" r="2.4" /><circle cx="64" cy="46" r="2.4" /><circle cx="64" cy="62" r="2.4" /><circle cx="64" cy="78" r="2.4" />
      </g>
      {/* condenser */}
      <rect x="84" y="24" width="28" height="80" rx="5" fill="#cfc7b4" stroke={CREAM} strokeWidth="1.4" />
      <g stroke="#8c8270" strokeWidth="1.6" fill="none">
        <path d="M88 38 Q108 44 88 52" /><path d="M88 60 Q108 66 88 74" /><path d="M88 82 Q108 88 88 96" />
      </g>
      <path d="M72 20 H84" stroke="#c27a45" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M92 104 H106" stroke="#cfc7b4" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function DrumArt({ hasGrapes = false, sealed = false }: { hasGrapes?: boolean; sealed?: boolean }) {
  return (
    <svg viewBox="0 0 112 128" width="92" height="106" aria-hidden="true">
      <path d="M22 28 L90 28 L95 110 C95 120 17 120 17 110 Z" fill="#3d5f70" stroke={CREAM} strokeWidth="1.6" strokeLinejoin="round" />
      <ellipse cx="56" cy="28" rx="34" ry="9" fill="#12212a" stroke={CREAM} strokeWidth="1.3" />
      <g stroke={CREAM} strokeWidth="1" opacity="0.22">
        <path d="M20 54 Q56 62 92 54" fill="none" />
        <path d="M18 98 Q56 106 94 98" fill="none" />
      </g>
      <rect x="34" y="66" width="36" height="26" rx="2" fill={CREAM} />
      <g stroke="#2a2c28" strokeWidth="1.4" opacity="0.7">
        <line x1="39" y1="74" x2="65" y2="74" /><line x1="39" y1="80" x2="59" y2="80" /><line x1="39" y1="86" x2="55" y2="86" />
      </g>
      {hasGrapes && (
        <g>
          <circle cx="42" cy="26" r="8" fill="#8e3b55" />
          <circle cx="55" cy="23" r="8" fill="#5d2440" />
          <circle cx="68" cy="26" r="8" fill="#7c3149" />
          <circle cx="48" cy="17" r="6.5" fill="#a34445" />
          <circle cx="61" cy="16" r="6.5" fill="#6b2a43" />
        </g>
      )}
      {sealed && (
        <g>
          <rect x="19" y="13" width="74" height="15" rx="6" fill="#232b27" stroke={CREAM} strokeWidth="1.4" />
          <line x1="30" y1="20.5" x2="82" y2="20.5" stroke={CREAM} strokeWidth="1" opacity="0.35" />
        </g>
      )}
    </svg>
  );
}

export function FirewoodArt() {
  return (
    <svg viewBox="0 0 56 44" width="46" height="36" aria-hidden="true">
      <rect x="4" y="22" width="42" height="15" rx="7.5" fill="#6b4a2c" stroke={CREAM} strokeWidth="1.4" />
      <ellipse cx="7" cy="29.5" rx="4" ry="7.5" fill="#a67c4e" stroke={CREAM} strokeWidth="1.2" />
      <circle cx="7" cy="29.5" r="2" fill="none" stroke="#5e3e22" strokeWidth="1" />
      <rect x="14" y="9" width="38" height="14" rx="7" fill="#7d5a38" stroke={CREAM} strokeWidth="1.4" />
      <ellipse cx="50" cy="16" rx="3.6" ry="7" fill="#b78b57" stroke={CREAM} strokeWidth="1.2" />
      <circle cx="50" cy="16" r="1.8" fill="none" stroke="#5e3e22" strokeWidth="1" />
    </svg>
  );
}

export function YeastArt() {
  return (
    <svg viewBox="0 0 56 48" width="46" height="40" aria-hidden="true">
      <path d="M8 22 H48 C46 36 38 42 28 42 C18 42 10 36 8 22 Z" fill="#cfc7b4" stroke={CREAM} strokeWidth="1.4" strokeLinejoin="round" />
      <ellipse cx="28" cy="22" rx="20" ry="5.5" fill="#e7d9b8" stroke={CREAM} strokeWidth="1.2" />
      <g fill={AMBER}>
        <circle cx="21" cy="21" r="2.4" /><circle cx="29" cy="19" r="2" /><circle cx="36" cy="22" r="1.8" />
      </g>
      <g fill="none" stroke={CREAM} strokeWidth="1.2" strokeLinecap="round" opacity="0.7">
        <path d="M20 12 q2 -5 0 -8" /><path d="M30 10 q2 -4 0 -7" /><path d="M39 12 q2 -4 0 -7" />
      </g>
    </svg>
  );
}

export function MashArt() {
  return (
    <svg viewBox="0 0 58 50" width="48" height="42" aria-hidden="true">
      <path d="M8 26 H50 C48 40 39 46 29 46 C19 46 10 40 8 26 Z" fill="#6f5a3e" stroke={CREAM} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M10 26 C14 14 44 14 48 26 Z" fill={CREAM} opacity="0.92" />
      <g fill="#b9ae95">
        <ellipse cx="21" cy="22" rx="4" ry="1.8" /><ellipse cx="30" cy="19" rx="4.4" ry="2" /><ellipse cx="38" cy="22" rx="4" ry="1.8" />
      </g>
      <g fill="none" stroke={CREAM} strokeWidth="1.2" strokeLinecap="round" opacity="0.65">
        <path d="M22 10 q2 -4 0 -7" /><path d="M33 8 q2 -4 0 -6" />
      </g>
    </svg>
  );
}

export function SpiritArt({ size = 44 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 64" width={size * 0.72} height={size} aria-hidden="true">
      <rect x="15" y="3" width="10" height="7" rx="2" fill="#8e3b55" stroke={CREAM} strokeWidth="1.2" />
      <rect x="16.5" y="10" width="7" height="9" fill="#cfd9d3" stroke={CREAM} strokeWidth="1.2" />
      <path d="M16.5 19 C10 23 8 27 8 33 V55 C8 58 10 60 13 60 H27 C30 60 32 58 32 55 V33 C32 27 30 23 23.5 19 Z" fill="#c9d6d0" fillOpacity="0.35" stroke={CREAM} strokeWidth="1.4" />
      <rect x="12" y="36" width="16" height="14" rx="1.5" fill={CREAM} opacity="0.92" />
      <line x1="15" y1="41" x2="25" y2="41" stroke="#2a2c28" strokeWidth="1.1" />
      <line x1="15" y1="45" x2="22" y2="45" stroke="#2a2c28" strokeWidth="1.1" />
      <line x1="12" y1="30" x2="12" y2="52" stroke={CREAM} strokeWidth="1.6" opacity="0.5" strokeLinecap="round" />
    </svg>
  );
}

export function WineBottleArt({ size = 46 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 64" width={size * 0.72} height={size} aria-hidden="true">
      <rect x="15" y="3" width="10" height="8" rx="2" fill="#a34445" stroke={CREAM} strokeWidth="1.2" />
      <rect x="16.5" y="11" width="7" height="8" fill="#8e3b55" />
      <path d="M16.5 19 C10 23 8 27 8 33 V55 C8 58 10 60 13 60 H27 C30 60 32 58 32 55 V33 C32 27 30 23 23.5 19 Z" fill="#242b27" stroke={CREAM} strokeWidth="1.4" />
      <rect x="12" y="34" width="16" height="18" rx="1.5" fill={CREAM} />
      <circle cx="20" cy="40" r="2.4" fill="none" stroke="#2a2c28" strokeWidth="0.9" />
      <line x1="15" y1="46" x2="25" y2="46" stroke="#2a2c28" strokeWidth="1" />
      <line x1="12" y1="28" x2="12" y2="54" stroke={CREAM} strokeWidth="1.6" opacity="0.4" strokeLinecap="round" />
    </svg>
  );
}

export function QuestionArt() {
  return (
    <span className="hg-qmark" aria-hidden="true">
      ?
    </span>
  );
}

/* ———————————————————————— Sorting modal art ———————————————————————— */

export function SortIcon({ kind }: { kind: "bad" | "stem" | "good" }) {
  if (kind === "stem") {
    return (
      <svg viewBox="0 0 36 36" width="30" height="30" aria-hidden="true" fill="none" strokeWidth="2.2" strokeLinecap="round">
        <path d="M10 30 C12 20 22 16 28 6" stroke="#6f9a5f" />
        <path d="M16 22 C20 24 24 22 27 18" stroke="#8ab578" />
        <path d="M18 15 C14 13 12 10 12 6" stroke="#8ab578" />
      </svg>
    );
  }
  const fill = kind === "good" ? "#8e3b55" : "#4b2b3a";
  return (
    <svg viewBox="0 0 36 36" width="30" height="30" aria-hidden="true">
      <circle cx="18" cy="20" r="10" fill={fill} />
      {kind === "good" ? (
        <>
          <path d="M18 10 C18 6 20 4 24 4" stroke="#8ab578" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M18 8 C21 4 26 5 26 8 C23 10 20 10 18 8 Z" fill="#6f9a5f" />
          <circle cx="14.5" cy="17" r="2" fill={CREAM} opacity="0.35" />
        </>
      ) : (
        <>
          <circle cx="14" cy="17" r="2.2" fill="#2a1620" opacity="0.8" />
          <circle cx="22" cy="22" r="2.6" fill="#2a1620" opacity="0.7" />
          <path d="M20 13 C22 15 21 17 19 17" stroke="#1f1018" strokeWidth="1.6" fill="none" />
        </>
      )}
    </svg>
  );
}

/* ———————————————————————— Bar shelf icons ———————————————————————— */

export function IngIcon({ id, size = 30 }: { id: IngId; size?: number }) {
  const s = size;
  const common = { width: s, height: s, viewBox: "0 0 32 32", "aria-hidden": true as const };
  switch (id) {
    case "wine":
      return (
        <svg {...common} fill="none" stroke={CREAM} strokeWidth="1.4" strokeLinejoin="round">
          <path d="M13 3h6v4c0 2 3.5 3.4 3.5 7.6V27a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2V14.6C9.5 10.4 13 9 13 7Z" fill="#2a3330" />
          <rect x="11" y="17" width="10" height="8" rx="1" fill={CREAM} stroke="none" />
          <rect x="13" y="3" width="6" height="3.4" rx="1" fill="#a34445" stroke="none" />
        </svg>
      );
    case "bitters":
      return (
        <svg {...common} fill="none" stroke={CREAM} strokeWidth="1.4" strokeLinejoin="round">
          <rect x="11" y="13" width="10" height="15" rx="2.4" fill="#3a2a22" />
          <rect x="14" y="7" width="4" height="6" />
          <rect x="13" y="4" width="6" height="3" rx="1" fill={AMBER} stroke="none" />
          <circle cx="16" cy="20" r="2.4" fill={AMBER} stroke="none" />
        </svg>
      );
    case "egg":
      return (
        <svg {...common} fill="none" stroke={CREAM} strokeWidth="1.4">
          <ellipse cx="16" cy="17" rx="7.5" ry="10" fill="#d8cfbc" />
          <path d="M12 13c1-2.5 2.6-4 4.4-4.6" stroke="#fff" strokeOpacity="0.5" />
        </svg>
      );
    case "ginger":
      return (
        <svg {...common} fill="none" stroke={CREAM} strokeWidth="1.4" strokeLinejoin="round">
          <rect x="7" y="12" width="14" height="16" rx="2.4" fill="#a9793f" />
          <path d="M21 15h2.4a2.6 2.6 0 0 1 0 5.4H21" />
          <path d="M8 12c1-3 4-4 6-2.6 2-1.6 5.4-.8 6 2.6" fill="#f1e5cb" stroke={CREAM} />
        </svg>
      );
    case "lime":
      return (
        <svg {...common} fill="none" stroke={CREAM} strokeWidth="1.4" strokeLinejoin="round">
          <path d="M4 21a12 12 0 0 1 24 0Z" fill="#93ad62" />
          <path d="M16 21 L7 15 M16 21 L11 11.4 M16 21 L16 9.6 M16 21 L21 11.4 M16 21 L25 15" stroke="#2e3623" strokeWidth="1.1" />
        </svg>
      );
    case "honey":
      return (
        <svg {...common} fill="none" stroke={CREAM} strokeWidth="1.4" strokeLinejoin="round">
          <rect x="8" y="11" width="15" height="16" rx="3" fill="#c98f3c" />
          <rect x="7" y="7" width="17" height="4.4" rx="1.6" fill="#4a3a26" />
          <path d="M12 11 V6.5 M20 8 V3.6" strokeLinecap="round" />
          <path d="M12 16c1.6 1.4 1.6 3.4 0 4.8" stroke="#fff" strokeOpacity="0.4" />
        </svg>
      );
    case "brown_sugar":
      return (
        <svg {...common} fill="none" stroke={CREAM} strokeWidth="1.4" strokeLinejoin="round">
          <rect x="5" y="16" width="12" height="11" rx="2" fill="#8a5226" />
          <rect x="14" y="7" width="12" height="11" rx="2" fill="#a6683a" />
          <path d="M9 19.5h4 M18 10.5h4" stroke={CREAM} strokeOpacity="0.35" />
        </svg>
      );
    case "soda":
      return (
        <svg {...common} fill="none" stroke={CREAM} strokeWidth="1.4" strokeLinejoin="round">
          <path d="M13 4h5v4l3 5v13a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V13l3-5Z" fill="#3a5459" />
          <rect x="13.4" y="4" width="4.2" height="3" rx="1" fill={AMBER} stroke="none" />
          <circle cx="14.6" cy="19" r="1.1" fill={CREAM} /><circle cx="18" cy="23" r="1.3" fill={CREAM} /><circle cx="16" cy="26" r="0.9" fill={CREAM} />
        </svg>
      );
    case "lemongrass":
      return (
        <svg {...common} fill="none" stroke={CREAM} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 28 C12 18 16 10 24 4" stroke="#6f9a5f" />
          <path d="M16 28 C17 20 21 14 28 10" stroke="#8ab578" />
          <path d="M9 28 C9 22 11 17 15 13" stroke="#5b8250" />
          <path d="M16 28h4" strokeLinecap="round" />
        </svg>
      );
    case "cinnamon":
      return (
        <svg {...common} fill="none" stroke={CREAM} strokeWidth="1.4" strokeLinejoin="round">
          <path d="M7 18 L22 11 L26 14 L12 22 Z" fill="#9c5a2a" />
          <ellipse cx="9.5" cy="20" rx="3" ry="3.6" fill="#c28350" />
          <circle cx="9.5" cy="20" r="1.3" />
        </svg>
      );
    case "fruit":
      return (
        <svg {...common} fill="none" stroke={CREAM} strokeWidth="1.4" strokeLinejoin="round">
          <circle cx="12" cy="19" r="7.5" fill="#b5574b" />
          <circle cx="21.5" cy="14.5" r="6" fill="#c98f3c" />
          <path d="M12 11.5 C12 8 14 6 17 5.6" strokeLinecap="round" />
          <path d="M13 9 C16 5.6 20 6 20 8.6 C17 10.4 14.6 10.6 13 9Z" fill="#6f9a5f" />
        </svg>
      );
    case "ice":
      return (
        <svg {...common} fill="none" stroke={CREAM} strokeWidth="1.4" strokeLinejoin="round">
          <rect x="7.5" y="8" width="17" height="17" rx="3.2" fill="#9fb9bd" fillOpacity="0.4" />
          <path d="M11 12.5h6 M12 16.5h5 M16 21h4.5" stroke={CREAM} strokeOpacity="0.6" />
        </svg>
      );
  }
}

/* ———————————————————————— Cocktail illustrations (recipe book) ———————————————————————— */

export function CocktailArt({ id }: { id: string }) {
  const common = { viewBox: "0 0 80 96", width: 76, height: 90, "aria-hidden": true as const };
  switch (id) {
    case "crimson_sour":
      return (
        <svg {...common}>
          <path d="M12 24 H68 L64 42 C60 54 20 54 16 42 Z" fill="#8b3040" stroke="#3b1018" strokeWidth="2.2" />
          <path d="M13 24 H67 V30 C52 33 28 33 13 30 Z" fill="#efe6d2" stroke="#cdbf9f" strokeWidth="1" />
          <path d="M50 18 Q62 12 66 22" stroke={AMBER} strokeWidth="4" fill="none" strokeLinecap="round" />
          <line x1="40" y1="51" x2="40" y2="82" stroke="#c9d3d0" strokeWidth="4" />
          <ellipse cx="40" cy="84" rx="20" ry="5" fill="#9fb0b6" stroke="#5c6a70" strokeWidth="1.5" />
        </svg>
      );
    case "grape_mule":
      return (
        <svg {...common}>
          <path d="M58 36 C72 36 72 68 58 68" stroke="#c27a45" strokeWidth="6" fill="none" />
          <rect x="18" y="28" width="42" height="54" rx="8" fill="#b8733a" stroke="#5a3416" strokeWidth="2.2" />
          <rect x="20" y="30" width="38" height="10" rx="3" fill="#8e3b55" />
          <rect x="25" y="22" width="10" height="10" rx="2" fill="#dbe8e8" stroke="#9cb5b5" strokeWidth="1" />
          <rect x="38" y="20" width="10" height="10" rx="2" fill="#dbe8e8" stroke="#9cb5b5" strokeWidth="1" />
          <path d="M44 26 Q56 12 52 28 Z" fill="#6f9a5f" />
          <circle cx="24" cy="24" r="8" fill="#b9cf9a" stroke="#6f8f55" strokeWidth="2" />
        </svg>
      );
    case "garden_highball":
      return (
        <svg {...common}>
          <line x1="50" y1="8" x2="42" y2="76" stroke="#8ab578" strokeWidth="4" strokeLinecap="round" />
          <path d="M22 22 Q10 10 28 32" stroke="#6f9a5f" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="22" y="22" width="36" height="64" rx="4" fill="#9c4457" stroke="#3b1018" strokeWidth="2.2" />
          <rect x="24" y="24" width="32" height="28" fill="#e9c2c4" opacity="0.5" />
          <rect x="28" y="32" width="10" height="10" rx="2" fill="#e3eeed" opacity="0.9" />
          <rect x="40" y="46" width="10" height="10" rx="2" fill="#e3eeed" opacity="0.9" />
          <circle cx="32" cy="66" r="2" fill="#fff" /><circle cx="48" cy="58" r="1.8" fill="#fff" />
        </svg>
      );
    case "sangria":
      return (
        <svg {...common}>
          <path d="M24 22 H54 L58 64 C59 78 21 78 22 64 Z" fill="#7b3040" stroke="#3b1018" strokeWidth="2.2" />
          <path d="M54 32 C68 32 68 58 56 60" stroke="#b9c5c6" strokeWidth="4" fill="none" />
          <circle cx="33" cy="48" r="7" fill="#d99a45" stroke="#a36c22" strokeWidth="1.5" />
          <circle cx="45" cy="58" r="6" fill="#b5574b" />
          <circle cx="36" cy="64" r="4" fill="#5d2440" />
          <line x1="30" y1="12" x2="42" y2="54" stroke="#a9793f" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );
    case "old_fashioned":
      return (
        <svg {...common}>
          <path d="M46 38 Q56 26 50 14" stroke="#c9c9c9" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.7" />
          <line x1="36" y1="42" x2="54" y2="18" stroke="#9c5a2a" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="16" y="34" width="48" height="48" rx="5" fill="#74362a" stroke="#33150f" strokeWidth="2.2" />
          <rect x="26" y="44" width="24" height="24" rx="4" fill="#dbe8e8" opacity="0.6" stroke="#fff" strokeWidth="1.4" />
          <path d="M22 40 Q32 32 42 40" stroke={AMBER} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <rect x="16" y="72" width="48" height="10" rx="3" fill="#3d1c15" opacity="0.55" />
        </svg>
      );
    default:
      return null;
  }
}
