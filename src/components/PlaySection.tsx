import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { PLAY } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import type { CSSVars } from "../lib/css";
import KickerRow from "./KickerRow";

/* ———————————————————————— Pour micro-interaction ————————————————————————
   Hold to pour; release at the 25 mark. A small, brand-coloured nod to the
   25% ABV on the label. Nothing is stored or sent anywhere.               */

const MAX = 50;
const TARGET = 25;
const BAND = 1.5;
const SPEED = 13.5; // scale units per second

// Glass geometry (SVG user units, viewBox 900 × 420)
const IX0 = 468;
const IX1 = 572;
const ITOP = 76;
const IBOT = 360;
const GLASS_W = IX1 - IX0;
const GLASS_H = IBOT - ITOP;
const TARGET_Y = IBOT - (TARGET / MAX) * GLASS_H;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const fillTopFor = (level: number) => IBOT - (clamp(level, 0, MAX) / MAX) * GLASS_H;

type Result = "success" | "low" | "high" | null;

function surfacePath(level: number, phase: number, amp: number): string {
  if (level <= 0.05) return "";
  const top = fillTopFor(level);
  const steps = 14;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const x = IX0 + (GLASS_W * i) / steps;
    const y = top + Math.sin(phase + i * 0.62) * amp;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  d += `L${IX1} ${IBOT + 4} L${IX0} ${IBOT + 4} Z`;
  return d;
}

const TICKS = [10, 20, 30, 40, 50];

export default function PourGame() {
  const [level, setLevel] = useState(0);
  const [pouring, setPouring] = useState(false);
  const [result, setResult] = useState<Result>(null);
  const [attempts, setAttempts] = useState(0);
  const [phase, setPhase] = useState(0);

  const levelRef = useRef(0);
  const pouringRef = useRef(false);
  const resultRef = useRef<Result>(null);
  const attemptsRef = useRef(0);
  const rafRef = useRef(0);
  const lastRef = useRef(0);
  const phaseRef = useRef(0);

  const reduce = useReducedMotion();
  const reduceRef = useRef(reduce);
  reduceRef.current = reduce;

  const stopLoop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const finish = useCallback(() => {
    if (!pouringRef.current) return;
    pouringRef.current = false;
    stopLoop();
    setPouring(false);

    const v = levelRef.current;
    if (v < 0.6) {
      // accidental tap: quietly reset, not counted as an attempt
      levelRef.current = 0;
      setLevel(0);
      return;
    }
    attemptsRef.current += 1;
    setAttempts(attemptsRef.current);

    let r: Result;
    if (Math.abs(v - TARGET) <= BAND) r = "success";
    else if (v < TARGET) r = "low";
    else r = "high";
    resultRef.current = r;
    setResult(r);
  }, [stopLoop]);

  const tick = useCallback(
    (ts: number) => {
      if (!pouringRef.current) return;
      const last = lastRef.current || ts;
      const dt = Math.min(0.05, Math.max(0, (ts - last) / 1000));
      lastRef.current = ts;
      const next = Math.min(MAX, levelRef.current + SPEED * dt);
      levelRef.current = next;
      setLevel(next);
      if (!reduceRef.current) {
        phaseRef.current += dt * 7.5;
        setPhase(phaseRef.current);
      }
      if (next >= MAX) {
        finish();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    },
    [finish],
  );

  const start = useCallback(() => {
    if (pouringRef.current) return;
    if (resultRef.current !== null || levelRef.current >= MAX - 0.01) {
      levelRef.current = 0;
      resultRef.current = null;
      setResult(null);
      setLevel(0);
      phaseRef.current = 0;
      setPhase(0);
    } else {
      // keep the liquid moving, not starting from a frozen wave
      phaseRef.current = 0;
    }
    pouringRef.current = true;
    setPouring(true);
    lastRef.current = 0;
    stopLoop();
    rafRef.current = requestAnimationFrame(tick);
  }, [stopLoop, tick]);

  // Safety net + cleanup
  useEffect(() => {
    const onUp = () => {
      if (pouringRef.current) finish();
    };
    const onBlur = () => {
      if (pouringRef.current) finish();
    };
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("blur", onBlur);
      pouringRef.current = false;
      stopLoop();
    };
  }, [finish, stopLoop]);

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    start();
  };
  const onPointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    finish();
  };
  const onPointerCancel = () => finish();
  const onLostCapture = () => {
    if (pouringRef.current) finish();
  };
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      start();
    }
  };
  const onKeyUp = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      finish();
    }
  };

  /* ——— derived visuals ——— */
  const fillTop = fillTopFor(level);
  const amp = pouring ? 3.2 : Math.min(1.1, 0.35 + level * 0.02);
  const liquid = surfacePath(level, phase, amp);
  const showStream = pouring && level < MAX - 0.2;
  const streamY = Math.max(ITOP - 1, fillTop + 3);
  const stream = `M483 82 Q 500 ${Math.min(104, streamY - 24)} 518 ${streamY}`;

  const bubbles =
    level > 1.5 && pouring
      ? Array.from({ length: 7 }).map((_, i) => {
          const h = Math.max((level / MAX) * GLASS_H - 10, 1);
          const travel = (phase * 26 + i * 47) % h;
          return {
            cx: IX0 + 16 + ((i * 31) % (GLASS_W - 32)),
            cy: IBOT - 6 - travel,
            r: 1.3 + (i % 3) * 0.8,
            o: 0.2 + (travel / h) * 0.35,
          };
        })
      : [];

  const message =
    result === "success"
      ? { main: PLAY.messages.success, sub: PLAY.messages.successSub }
      : result === "low"
        ? { main: PLAY.messages.low, sub: PLAY.messages.lowSub }
        : result === "high"
          ? { main: PLAY.messages.high, sub: PLAY.messages.highSub }
          : { main: PLAY.messages.idle, sub: "" };

  const buttonLabel = pouring ? PLAY.buttonPouring : result !== null ? PLAY.buttonAgain : PLAY.buttonIdle;

  return (
    <div className={`pourgame${pouring ? " is-pouring" : ""}${result ? ` is-${result}` : ""}`}>
      <div className="pour__frame">
        <div className="pour__stage">
          <svg
            className="pour__svg"
            viewBox="0 0 900 420"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="A bottle pouring amber spirit into a tall glass. Hold the button below to pour; release when the level reaches the 25 mark."
          >
            <defs>
              <linearGradient id="pourAmber" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#E6AC69" />
                <stop offset="0.5" stopColor="#C67E40" />
                <stop offset="1" stopColor="#8C4825" />
              </linearGradient>
              <linearGradient id="pourStream" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#EDBC7C" />
                <stop offset="1" stopColor="#C47C3E" />
              </linearGradient>
              <linearGradient id="pourFoil" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#8E3B44" />
                <stop offset="0.5" stopColor="#B2504F" />
                <stop offset="1" stopColor="#7A303C" />
              </linearGradient>
              <clipPath id="pourGlassInner">
                <path d="M468 76 L468 346 Q468 360 482 360 L558 360 Q572 360 572 346 L572 76 Z" />
              </clipPath>
            </defs>

            {/* table */}
            <line x1="120" y1="392" x2="780" y2="392" stroke="rgba(241,238,229,0.2)" strokeWidth="1" />
            <ellipse cx="520" cy="394" rx="96" ry="7" fill="rgba(0,0,0,0.28)" />

            {/* ——— liquid inside the glass ——— */}
            <g clipPath="url(#pourGlassInner)">
              {liquid && <path d={liquid} fill="url(#pourAmber)" />}
              {liquid && (
                <path
                  d={liquid}
                  fill="none"
                  stroke="rgba(255,236,205,0.65)"
                  strokeWidth="1.3"
                  transform="translate(0 1)"
                />
              )}
              {bubbles.map((b, i) => (
                <circle key={i} cx={b.cx} cy={b.cy} r={b.r} fill="#FFE9C9" opacity={b.o} />
              ))}
              <rect x="477" y="86" width="4" height="262" rx="2" fill="rgba(255,255,255,0.16)" />
            </g>

            {/* ——— target + scale ticks ——— */}
            <g aria-hidden="true">
              <line x1="448" y1={TARGET_Y} x2="592" y2={TARGET_Y} stroke="#E6AC69" strokeWidth="1.2" strokeDasharray="2 5" />
              <path d={`M592 ${TARGET_Y} l8 -4 v8 Z`} fill="#E6AC69" />
              <text x="606" y={TARGET_Y + 4} className="pour__svg-target">
                25
              </text>
              {TICKS.map((t) => {
                const y = IBOT - (t / MAX) * GLASS_H;
                return (
                  <g key={t}>
                    <line x1="580" y1={y} x2="587" y2={y} stroke="rgba(241,238,229,0.35)" strokeWidth="1" />
                    <text x="593" y={y + 3.4} className="pour__svg-tick">
                      {t}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* ——— glass ——— */}
            <g aria-hidden="true" fill="none" stroke="#EFEAD9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M462 64 L462 348 Q462 372 486 372 L554 372 Q578 372 578 348 L578 64" />
              <line x1="462" y1="64" x2="578" y2="64" strokeWidth="1.5" />
              <line x1="474" y1="384" x2="566" y2="384" stroke="rgba(239,234,217,0.28)" strokeWidth="1.2" />
            </g>

            {/* garnish at the rim */}
            <g aria-hidden="true" opacity="0.95">
              <line x1="498" y1="18" x2="514" y2="78" stroke="#EFEAD9" strokeWidth="5" strokeLinecap="round" />
              <line x1="556" y1="12" x2="544" y2="74" stroke="#EFEAD9" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
              <line x1="504" y1="18" x2="507" y2="31" stroke="rgba(120,60,72,0.85)" strokeWidth="5" />
              <circle cx="547" cy="62" r="27" fill="rgba(203,138,78,0.55)" stroke="#EFEAD9" strokeWidth="1.2" />
              <circle cx="547" cy="62" r="18" fill="none" stroke="rgba(239,234,217,0.5)" strokeWidth="1" />
              {Array.from({ length: 8 }).map((_, i) => {
                const a = (i * Math.PI) / 4;
                return (
                  <line
                    key={i}
                    x1={547 + Math.cos(a) * 5}
                    y1={62 + Math.sin(a) * 5}
                    x2={547 + Math.cos(a) * 17}
                    y2={62 + Math.sin(a) * 17}
                    stroke="rgba(239,234,217,0.45)"
                    strokeWidth="1"
                  />
                );
              })}
              <line x1="436" y1="86" x2="600" y2="78" stroke="#EFEAD9" strokeWidth="1.3" strokeLinecap="round" />
              <circle cx="571" cy="80" r="5.5" fill="#A34445" />
              <circle cx="585" cy="79" r="4.5" fill="#8E3B44" />
              <circle cx="440" cy="85.7" r="3" fill="none" stroke="#EFEAD9" strokeWidth="1.2" />
            </g>

            {/* ——— stream ——— */}
            {showStream && (
              <g aria-hidden="true">
                <path d={stream} fill="none" stroke="url(#pourStream)" strokeWidth="5.2" strokeLinecap="round" />
                <path d={stream} fill="none" stroke="rgba(255,240,215,0.55)" strokeWidth="1.2" strokeLinecap="round" />
              </g>
            )}

            {/* ——— bottle ——— */}
            <g
              className="pour__bottle"
              style={{
                transform: pouring
                  ? "translate(345px, 44px) rotate(104deg)"
                  : "translate(196px, 300px) rotate(0deg)",
              }}
              aria-hidden="true"
            >
              <path
                d="M-26 -58 L-26 56 Q-26 66 -16 66 L16 66 Q26 66 26 56 L26 -58 Q26 -78 12 -88 L8 -92 L8 -132 L-8 -132 L-8 -92 L-12 -88 Q-26 -78 -26 -58 Z"
                fill="#242A27"
                stroke="rgba(241,238,229,0.6)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* foil + lip */}
              <rect x="-9" y="-140" width="18" height="54" rx="2" fill="url(#pourFoil)" />
              <rect x="-11.5" y="-145" width="23" height="7" rx="2.5" fill="#8E3B44" />
              <line x1="-4" y1="-136" x2="-4" y2="-90" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeLinecap="round" />
              {/* label */}
              <rect x="-24" y="-34" width="48" height="78" rx="1.5" fill="#EFE9DA" />
              <circle cx="0" cy="-22" r="4" fill="none" stroke="#202522" strokeWidth="0.8" />
              <text x="0" y="-7" textAnchor="middle" className="pour__svg-bottle-label">
                RƯỢU NHO
              </text>
              <text x="0" y="5" textAnchor="middle" className="pour__svg-bottle-name">
                LÂM THAO
              </text>
              <line x1="-16" y1="16" x2="16" y2="16" stroke="rgba(32,37,34,0.35)" strokeWidth="0.8" />
              <line x1="-12" y1="24" x2="12" y2="24" stroke="rgba(32,37,34,0.3)" strokeWidth="0.8" />
              <line x1="-14" y1="31" x2="14" y2="31" stroke="rgba(32,37,34,0.3)" strokeWidth="0.8" />
              <line x1="-18" y1="-50" x2="-18" y2="46" stroke="rgba(255,255,255,0.16)" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </svg>

          <div className="pour__hud" aria-hidden="true">
            <span className="pour__hud-label">On the pour scale</span>
            <span className="pour__hud-num">{level.toFixed(1)}</span>
            <span className="pour__hud-target">Target 25.0 ± 1.5</span>
            <span className="pour__hud-attempt">
              Attempt {String(Math.max(1, attempts)).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="pour__controls">
          <div className="pour__msg" role="status" aria-live="polite">
            <span className={`pour__msg-main${result ? ` is-${result}` : ""}`}>{message.main}</span>
            {message.sub && <span className="pour__msg-sub">{message.sub}</span>}
          </div>
          <button
            type="button"
            className="pour__btn"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            onLostPointerCapture={onLostCapture}
            onKeyDown={onKeyDown}
            onKeyUp={onKeyUp}
            onContextMenu={(e) => e.preventDefault()}
            aria-describedby="pour-hint"
          >
            <span className="pour__btn-drop" aria-hidden="true" />
            {buttonLabel}
          </button>
          <p id="pour-hint" className="pour__hint">
            {PLAY.stageHint}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ———————————————————————— Section wrapper ———————————————————————— */

export function PlaySection() {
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
          <span>Interactive — {PLAY.stageLabel}</span>
          <span>No score saved · just for the pour</span>
        </div>

        <div data-reveal="fade">
          <PourGame />
        </div>
      </div>
    </section>
  );
}
