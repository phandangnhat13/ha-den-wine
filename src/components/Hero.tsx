import { useEffect, useRef, type CSSProperties, type MouseEvent } from "react";
import { HERO } from "../data/content";
import Picture from "./Picture";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { scrollToId } from "../lib/scroll";

const pourStyle = (delay: string, dur: string) =>
  ({ "--pour-delay": delay, "--pour-dur": dur }) as CSSProperties;

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Parallax for the two grape "plates": they drift up and fade as the reader scrolls away.
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (reduce) {
      el.style.setProperty("--sy", "0px");
      el.style.setProperty("--fade", "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      el.style.setProperty("--sy", `${Math.min(y, vh * 1.4)}px`);
      const fade = Math.max(0, 1 - y / (vh * 0.62));
      el.style.setProperty("--fade", fade.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduce]);

  const onScrollLink = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToId("place");
  };

  return (
    <section id="top" className="hero" data-theme="light" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero__masthead wrap">
        <span>{HERO.eyebrowLeft}</span>
        <span>{HERO.eyebrowRight}</span>
      </div>

      <div className="hero__stage">
        <figure className="hero__plate hero__plate--left" aria-hidden="true">
          <Picture
            name="hero-grape-left"
            widths={[520, 820]}
            sizes="(max-width: 1400px) 12vw, 170px"
            alt=""
            width={820}
            height={1025}
            loading="eager"
          />
        </figure>
        <figure className="hero__plate hero__plate--right" aria-hidden="true">
          <Picture
            name="hero-grape-right"
            widths={[520, 820]}
            sizes="(max-width: 1400px) 12vw, 170px"
            alt=""
            width={820}
            height={1025}
            loading="eager"
          />
        </figure>

        <div className="hero__frame-wrap">
          <figure className="hero__frame">
            <Picture
              name="hero-bottle"
              widths={[760, 1400]}
              sizes="(max-width: 720px) 62vw, (max-width: 1400px) 25vw, 340px"
              alt="A bottle of Lâm Thao Hạ Đen grape liquor on a bar counter, beside a shot glass of amber spirit and a coral-red highball cocktail."
              width={760}
              height={1013}
              loading="eager"
              fetchPriority="high"
            />
            <span className="hero__corner hero__corner--tl" aria-hidden="true" />
            <span className="hero__corner hero__corner--tr" aria-hidden="true" />
            <span className="hero__corner hero__corner--bl" aria-hidden="true" />
            <span className="hero__corner hero__corner--br" aria-hidden="true" />
          </figure>

          <h1 id="hero-title" className="hero__title" aria-label="More than wine — Ha Den Grape Liquor">
            <span className="hero__line hero__line--1" aria-hidden="true">
              <span className="pour" style={pourStyle("0.2s", "1.35s")}>
                <span className="pour__ghost">{HERO.line1}</span>
                <span className="pour__liquid pour__liquid--ink">{HERO.line1}</span>
              </span>
            </span>
            <span className="hero__line hero__line--2" aria-hidden="true">
              <span className="pour" style={pourStyle("0.72s", "1.5s")}>
                <span className="pour__ghost">{HERO.line2}</span>
                <span className="pour__liquid pour__liquid--wine">{HERO.line2}</span>
              </span>
            </span>
            <span className="hero__line hero__line--3" aria-hidden="true">
              <span className="pour" style={pourStyle("1.2s", "1.35s")}>
                <span className="pour__ghost">{HERO.line3}</span>
                <span className="pour__liquid pour__liquid--ink">{HERO.line3}</span>
              </span>
            </span>
          </h1>
        </div>
      </div>

      <div className="hero__foot wrap">
        <p className="hero__subtitle">{HERO.subtitle}</p>
        <a className="hero__scroll" href="#place" onClick={onScrollLink}>
          {HERO.scroll}
          <span className="hero__scroll-arrow" aria-hidden="true">
            ↓
          </span>
        </a>
      </div>
    </section>
  );
}
