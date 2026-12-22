import { createPortal } from "react-dom";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as RKeyboardEvent,
  type MouseEvent as RMouseEvent,
  type PointerEvent as RPointerEvent,
  type ReactNode,
} from "react";
import {
  CHECK_ORDER,
  ING_COLORS,
  ING_HINTS,
  ING_NAMES,
  ING_SHELF,
  ING_SHORT,
  RECIPES,
  SORT_ITEMS,
  STEP_HINTS,
  type GameStep,
  type IngId,
  type Recipe,
} from "../game/data";
import {
  BarBg,
  BasketArt,
  BoilerArt,
  BookIcon,
  CocktailArt,
  DoorArt,
  DrumArt,
  FirewoodArt,
  FlameIcon,
  GrapeCluster,
  GrapeMark,
  IngIcon,
  MashArt,
  PauseIcon,
  QuestionArt,
  SortIcon,
  SpiritArt,
  SteamerArt,
  StillArt,
  VineyardBg,
  WineBottleArt,
  WorkshopBg,
  YeastArt,
} from "../game/art";

/* ———————————————————————— Types ———————————————————————— */

type SceneId = "garden" | "workshop" | "bar";
type DragKind = "grape" | "basket" | "ws-basket" | "wood" | "yeast" | "mash" | "spirit" | "bar-ing";
type DragInfo = { kind: DragKind; id?: string; name: string; ing?: IngId };
type PopupState = { art: ReactNode; title: string; desc: string; extra?: ReactNode; btn: string; onClose?: () => void };
type SortTone = "" | "good" | "bad";

const SCENES: { id: SceneId; label: string }[] = [
  { id: "garden", label: "1 · Vineyard" },
  { id: "workshop", label: "2 · Workshop" },
  { id: "bar", label: "3 · Cocktail bar" },
];

const ZONE_LABELS: Record<string, string> = {
  "basket-zone": "Grape basket — drop grape clusters here",
  "door-zone": "Workshop door — drop the full basket here",
  "stove-zone": "Boiler — drop firewood here",
  "rice-cabinet": "Rice steamer — drop yeast starter here",
  "still-zone": "Copper still — drop fermented rice mash here",
  "jar-zone": "Aging drum",
  "glass-zone": "Cocktail glass — drop ingredients here",
};

const TRAY_STEPS: GameStep[] = ["ws_drop_grapes", "wood", "yeast", "distill_mash", "pour_spirit"];

const sameInfo = (a: DragInfo | null, b: DragInfo | null): boolean =>
  !!a && !!b && a.kind === b.kind && a.id === b.id && a.ing === b.ing;

function artFor(info: DragInfo, small = false): ReactNode {
  switch (info.kind) {
    case "grape":
      return <GrapeCluster size={small ? 40 : 62} />;
    case "basket":
      return <BasketArt filled size={small ? 56 : 92} />;
    case "ws-basket":
      return <BasketArt filled size={small ? 56 : 62} />;
    case "wood":
      return <FirewoodArt />;
    case "yeast":
      return <YeastArt />;
    case "mash":
      return <MashArt />;
    case "spirit":
      return <SpiritArt size={small ? 44 : 52} />;
    case "bar-ing":
      return info.ing ? <IngIcon id={info.ing} size={small ? 36 : 30} /> : null;
  }
}

function Steam() {
  return (
    <span className="hg-steam" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

/* ———————————————————————— Game ———————————————————————— */

export default function BrewingGame() {
  /* ——— state ——— */
  const [scene, setScene] = useState<SceneId>("garden");
  const [step, setStep] = useState<GameStep>("harvest");
  const [guide, setGuide] = useState<string>(STEP_HINTS.harvest);

  const [harvested, setHarvested] = useState<string[]>([]);
  const [fire, setFire] = useState<"off" | "armed" | "burning">("off");
  const [stillFinished, setStillFinished] = useState(false);

  const [sortOpen, setSortOpen] = useState(false);
  const [sortRemoved, setSortRemoved] = useState<number[]>([]);
  const [sortFeedback, setSortFeedback] = useState("");
  const [sortTone, setSortTone] = useState<SortTone>("");

  const [tempOpen, setTempOpen] = useState(false);
  const [tempPos, setTempPos] = useState(0);
  const [tempMsg, setTempMsg] = useState("");

  const [agingMonth, setAgingMonth] = useState<number | null>(null);

  const [popup, setPopup] = useState<PopupState | null>(null);
  const [recipeOpen, setRecipeOpen] = useState(false);
  const [recipeIdx, setRecipeIdx] = useState(0);
  const [pauseOpen, setPauseOpen] = useState(false);

  const [barMix, setBarMix] = useState<IngId[]>([]);
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [discovered, setDiscovered] = useState<Record<string, IngId[]>>({});

  const [drag, setDrag] = useState<DragInfo | null>(null);
  const [hoverZone, setHoverZone] = useState<string | null>(null);
  const [selected, setSelected] = useState<DragInfo | null>(null);

  /* ——— refs (read from listeners & timers) ——— */
  const stepRef = useRef<GameStep>("harvest");
  const sceneRef = useRef<SceneId>("garden");
  const pausedRef = useRef(false);
  const harvestedRef = useRef<string[]>([]);
  const barMixRef = useRef<IngId[]>([]);
  const selectedRef = useRef<DragInfo | null>(null);
  const dragRef = useRef<{ info: DragInfo; x: number; y: number; moved: boolean } | null>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const hoverZoneRef = useRef<string | null>(null);
  const tempPosRef = useRef(0);
  const tempDirRef = useRef(1);
  const genRef = useRef(0);
  const agingIntervalRef = useRef(0);

  const select = useCallback((info: DragInfo | null) => {
    selectedRef.current = info;
    setSelected(info);
  }, []);

  /** Advance the craft step and its guide line. */
  const goStep = useCallback(
    (s: GameStep) => {
      stepRef.current = s;
      setStep(s);
      setGuide(STEP_HINTS[s]);
      select(null);
    },
    [select],
  );

  const changeScene = useCallback(
    (name: SceneId) => {
      sceneRef.current = name;
      setScene(name);
      select(null);
      const s = stepRef.current;
      if (name === "bar") setGuide(STEP_HINTS.bar);
      else if (name === "workshop" && (s === "harvest" || s === "move_basket"))
        setGuide("Harvest the grapes in 1 · Vineyard, then drag the basket through the Workshop Door.");
      else setGuide(STEP_HINTS[s]);
    },
    [select],
  );

  /** setTimeout that waits out a pause and is cancelled by a full reset. */
  const later = useCallback((ms: number, fn: () => void) => {
    const gen = genRef.current;
    const run = () => {
      if (gen !== genRef.current) return;
      if (pausedRef.current) {
        window.setTimeout(run, 160);
        return;
      }
      fn();
    };
    window.setTimeout(run, ms);
  }, []);

  /* ——— temperature mini-game: pointer sweeps while the modal is open ——— */
  useEffect(() => {
    if (!tempOpen) return;
    tempPosRef.current = 0;
    tempDirRef.current = 1;
    const start = window.setTimeout(() => {
      setTempPos(0);
      setTempMsg("");
    }, 0);
    const id = window.setInterval(() => {
      if (pausedRef.current) return;
      let p = tempPosRef.current + tempDirRef.current * 1.35;
      if (p >= 96 || p <= 0) {
        tempDirRef.current *= -1;
        p = Math.min(96, Math.max(0, p));
      }
      tempPosRef.current = p;
      setTempPos(p);
    }, 20);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, [tempOpen]);

  /* ——— cancel everything on unmount ——— */
  useEffect(
    () => () => {
      genRef.current += 1;
      window.clearInterval(agingIntervalRef.current);
    },
    [],
  );

  /* ——— bar helpers ——— */
  const addBarIngredient = useCallback((id: IngId) => {
    const cur = barMixRef.current;
    if (cur.includes(id)) {
      setGuide(`“${ING_NAMES[id]}” is already in the glass — try something else.`);
      return;
    }
    if (cur.length >= 6) {
      setGuide("The glass is full (6 items). Time to shake and serve.");
      return;
    }
    const next = [...cur, id];
    barMixRef.current = next;
    setBarMix(next);
    setGuide("Keep adding — or shake and serve when it tastes right.");
  }, []);

  const resetBar = useCallback(() => {
    barMixRef.current = [];
    setBarMix([]);
  }, []);

  /* ——— aging clock ——— */
  const startAging = useCallback(() => {
    setAgingMonth(1);
    window.clearInterval(agingIntervalRef.current);
    const gen = genRef.current;
    let m = 1;
    agingIntervalRef.current = window.setInterval(() => {
      if (gen !== genRef.current) {
        window.clearInterval(agingIntervalRef.current);
        return;
      }
      if (pausedRef.current) return;
      m += 1;
      if (m >= 6) {
        window.clearInterval(agingIntervalRef.current);
        setAgingMonth(6);
        later(420, () => {
          setAgingMonth(null);
          goStep("ready_jar");
        });
      } else {
        setAgingMonth(m);
      }
    }, 340);
  }, [goStep, later]);

  /* ——— drop logic ——— */
  const nudge = useCallback(() => {
    setGuide(`Not quite — ${STEP_HINTS[stepRef.current]}`);
  }, []);

  const handleDrop = useCallback(
    (info: DragInfo, zone: string) => {
      if (pausedRef.current) return;
      const s = stepRef.current;
      select(null);

      switch (info.kind) {
        case "grape": {
          if (zone !== "basket-zone" || s !== "harvest" || info.id == null) {
            nudge();
            return;
          }
          if (harvestedRef.current.includes(info.id)) return;
          const next = [...harvestedRef.current, info.id];
          harvestedRef.current = next;
          setHarvested(next);
          if (next.length >= 3) goStep("move_basket");
          else setGuide(`Basket: ${next.length}/3 clusters. ${STEP_HINTS.harvest}`);
          return;
        }
        case "basket": {
          if (zone !== "door-zone" || s !== "move_basket") {
            nudge();
            return;
          }
          setSortRemoved([]);
          setSortFeedback("");
          setSortTone("");
          setSortOpen(true);
          changeScene("workshop");
          goStep("ws_sort_grapes");
          return;
        }
        case "ws-basket": {
          if (zone !== "jar-zone" || s !== "ws_drop_grapes") {
            nudge();
            return;
          }
          goStep("wood");
          return;
        }
        case "wood": {
          if (zone !== "stove-zone" || s !== "wood") {
            nudge();
            return;
          }
          setFire("armed");
          goStep("blow");
          return;
        }
        case "yeast": {
          if (zone !== "rice-cabinet" || s !== "yeast") {
            nudge();
            return;
          }
          setTempOpen(true);
          return;
        }
        case "mash": {
          if (zone !== "still-zone" || s !== "distill_mash") {
            nudge();
            return;
          }
          goStep("distilling");
          later(1700, () => {
            setStillFinished(true);
            setPopup({
              art: <SpiritArt size={72} />,
              title: "Pure rice spirit!",
              desc: "The copper still distilled your fermented rice mash into a crisp, clear rice spirit — ready to steep with your sorted Hạ Đen grapes.",
              btn: "Take the rice spirit",
              onClose: () => goStep("pour_spirit"),
            });
          });
          return;
        }
        case "spirit": {
          if (zone !== "jar-zone" || s !== "pour_spirit") {
            nudge();
            return;
          }
          goStep("aging");
          startAging();
          return;
        }
        case "bar-ing": {
          if (zone !== "glass-zone" || sceneRef.current !== "bar" || !info.ing) {
            nudge();
            return;
          }
          addBarIngredient(info.ing);
          return;
        }
      }
    },
    [addBarIngredient, changeScene, goStep, later, nudge, select, startAging],
  );

  /* ——— selection (tap / keyboard path) ——— */
  const toggleSelect = useCallback(
    (info: DragInfo) => {
      if (pausedRef.current) return;
      if (info.kind === "basket" && harvestedRef.current.length < 3) {
        setGuide("Fill the basket with all three clusters first.");
        return;
      }
      if (sameInfo(selectedRef.current, info)) {
        select(null);
        setGuide(STEP_HINTS[stepRef.current]);
        return;
      }
      select(info);
      setGuide(`Selected: ${info.name}. Now tap where it should go.`);
    },
    [select],
  );

  /* ——— drag & drop (pointer path) ——— */
  const startDrag = (e: RPointerEvent<HTMLDivElement>, info: DragInfo) => {
    if (pausedRef.current) return;
    if (info.kind === "basket" && harvestedRef.current.length < 3) {
      setGuide("Fill the basket with all three clusters first.");
      return;
    }
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault();
    select(null);
    dragRef.current = { info, x: e.clientX, y: e.clientY, moved: false };
    hoverZoneRef.current = null;
    setDrag(info);
    setHoverZone(null);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* pointer capture is best-effort */
    }
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d) return;
      if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) d.moved = true;
      if (ghostRef.current) ghostRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      const under = document.elementFromPoint(e.clientX, e.clientY);
      const z = under instanceof Element ? ((under.closest("[data-zone]") as HTMLElement | null)?.dataset.zone ?? null) : null;
      if (z !== hoverZoneRef.current) {
        hoverZoneRef.current = z;
        setHoverZone(z);
      }
    };
    const onUp = () => {
      const d = dragRef.current;
      if (!d) return;
      dragRef.current = null;
      const zone = hoverZoneRef.current;
      hoverZoneRef.current = null;
      setDrag(null);
      setHoverZone(null);
      if (d.moved) {
        if (zone) handleDrop(d.info, zone);
      } else {
        toggleSelect(d.info);
      }
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [handleDrop, toggleSelect]);

  // place the ghost the moment it mounts
  useEffect(() => {
    if (drag && ghostRef.current && dragRef.current) {
      ghostRef.current.style.transform = `translate(${dragRef.current.x}px, ${dragRef.current.y}px)`;
    }
  }, [drag]);

  /* ——— workshop actions ——— */
  const stokeFire = () => {
    if (stepRef.current !== "blow" || pausedRef.current) return;
    setFire("burning");
    later(1600, () => goStep("yeast"));
  };

  const tapSortItem = (item: (typeof SORT_ITEMS)[number]) => {
    if (sortRemoved.includes(item.id)) return;
    if (item.kind === "good") {
      setSortTone("bad");
      setSortFeedback("Keep that one — it is fresh and ripe.");
      return;
    }
    const next = [...sortRemoved, item.id];
    setSortRemoved(next);
    setSortTone("good");
    setSortFeedback(item.kind === "stem" ? "Stem removed." : "Bruised grape discarded.");
    if (next.length >= 5) {
      setSortFeedback("All sorted — ready to transfer into the aging drum.");
      later(780, () => {
        setSortOpen(false);
        goStep("ws_drop_grapes");
      });
    }
  };

  const lockTemp = () => {
    const p = tempPosRef.current;
    if (p >= 34 && p <= 66) {
      setTempOpen(false);
      goStep("distill_mash");
    } else {
      setTempMsg(p < 34 ? "Too cold — let the marker reach the green band, then lock." : "Too hot — wait for the marker to swing back into the green band.");
    }
  };

  const clickFinalJar = () => {
    if (pausedRef.current || stepRef.current !== "ready_jar") return;
    setPopup({
      art: <WineBottleArt size={76} />,
      title: "Lâm Thao Hạ Đen grape liquor!",
      desc: "Well done — the full craft process is complete. Your finished grape liquor is now unlocked for the cocktail bar.",
      btn: "Enter the cocktail bar →",
      onClose: () => {
        goStep("bar");
        changeScene("bar");
      },
    });
  };

  /* ——— pause, popups, reset ——— */
  const openPause = () => {
    pausedRef.current = true;
    setPauseOpen(true);
  };
  const closePause = () => {
    pausedRef.current = false;
    setPauseOpen(false);
  };
  const closePopup = () => {
    const p = popup;
    setPopup(null);
    p?.onClose?.();
  };

  const resetAll = () => {
    genRef.current += 1;
    window.clearInterval(agingIntervalRef.current);
    pausedRef.current = false;
    dragRef.current = null;
    hoverZoneRef.current = null;
    harvestedRef.current = [];
    barMixRef.current = [];
    tempPosRef.current = 0;
    tempDirRef.current = 1;

    setPauseOpen(false);
    setPopup(null);
    setRecipeOpen(false);
    setSortOpen(false);
    setSortRemoved([]);
    setSortFeedback("");
    setSortTone("");
    setTempOpen(false);
    setTempMsg("");
    setAgingMonth(null);
    setHarvested([]);
    setFire("off");
    setStillFinished(false);
    setBarMix([]);
    setUnlocked([]);
    setDiscovered({});
    setDrag(null);
    setHoverZone(null);
    select(null);
    stepRef.current = "harvest";
    setStep("harvest");
    setGuide(STEP_HINTS.harvest);
    sceneRef.current = "garden";
    setScene("garden");
  };

  /* ——— recipe book ——— */
  const openBook = (idx = 0) => {
    setRecipeIdx(idx);
    setRecipeOpen(true);
  };

  /* ——— cocktail bar: shake & serve ——— */
  const serveCocktail = () => {
    const ids = barMixRef.current;
    if (ids.length === 0) return;

    if (!ids.includes("wine")) {
      setPopup({
        art: <QuestionArt />,
        title: "A non-alcoholic mix",
        desc: "You forgot the star of the bar — Lâm Thao Hạ Đen grape liquor. Try dragging the bottle into the glass.",
        btn: "Try again",
        onClose: resetBar,
      });
      return;
    }

    let matched: Recipe | null = null;
    for (const cid of CHECK_ORDER) {
      const r = RECIPES.find((x) => x.id === cid);
      if (r && r.required.every((req) => ids.includes(req))) {
        matched = r;
        break;
      }
    }

    if (matched) {
      const r = matched;
      const isNew = !unlocked.includes(r.id);
      const nextUnlocked = isNew ? [...unlocked, r.id] : unlocked;
      setUnlocked(nextUnlocked);
      const idx = RECIPES.findIndex((x) => x.id === r.id);
      setPopup({
        art: <CocktailArt id={r.id} />,
        title: isNew ? `Unlocked: ${r.name}!` : `${r.name}!`,
        desc: isNew
          ? `Nicely balanced! The full recipe and artwork are now revealed in your recipe book (${nextUnlocked.length}/5).`
          : `${r.style} Already saved in your recipe book.`,
        btn: "View in recipe book",
        onClose: () => {
          resetBar();
          openBook(idx);
        },
      });
      return;
    }

    // no full match: score the closest locked recipe and reveal what matched
    const nextDiscovered: Record<string, IngId[]> = { ...discovered };
    let best: Recipe | null = null;
    let bestMatched: IngId[] = [];
    let bestMissing: IngId[] = [];
    let bestRatio = 0;

    for (const r of RECIPES) {
      if (unlocked.includes(r.id)) continue;
      const m = r.required.filter((req) => ids.includes(req));
      const miss = r.required.filter((req) => !ids.includes(req));
      const ratio = m.length / r.required.length;
      if (m.length >= r.required.length - 2 && m.length >= 2) {
        nextDiscovered[r.id] = Array.from(new Set([...(nextDiscovered[r.id] ?? []), ...m]));
      }
      if (ratio > bestRatio || (ratio === bestRatio && m.length > bestMatched.length)) {
        bestRatio = ratio;
        best = r;
        bestMatched = m;
        bestMissing = miss;
      }
    }
    setDiscovered(nextDiscovered);

    if (best && bestMatched.length >= best.required.length - 2 && bestMatched.length >= 2) {
      const r = best;
      const found = nextDiscovered[r.id] ?? [];
      const slots = r.required.map((id) => (found.includes(id) ? ING_SHORT[id] : "?")).join(" · ");
      const extra = (
        <div className="hg-hint-strip">
          <strong>Tasting note for your next pour:</strong>
          <p>• {ING_HINTS[bestMissing[0]]}</p>
          {bestMissing[1] && <p>• {ING_HINTS[bestMissing[1]]}</p>}
          <div className="hg-hint-strip__slots">
            {r.name}: {slots}
          </div>
        </div>
      );
      setPopup({
        art: <QuestionArt />,
        title: `Close to: ${r.name}!`,
        desc: `You nailed ${bestMatched.length}/${r.required.length} key ingredients. Matching slots are now revealed in your recipe book.`,
        extra,
        btn: "Adjust and try again",
        onClose: resetBar,
      });
    } else {
      setPopup({
        art: <QuestionArt />,
        title: "An experimental pour",
        desc: "An interesting blend, though it doesn’t match any signature recipe yet. Check the tasting notes in Recipes for a subtle clue.",
        btn: "Try again",
        onClose: resetBar,
      });
    }
  };

  /* ——— Escape closes the topmost dismissable modal ——— */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (popup) closePopup();
      else if (recipeOpen) setRecipeOpen(false);
      else if (pauseOpen) closePause();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  /* ——— derived labels & flags ——— */
  const riceLabel =
    step === "blow"
      ? "2 · Steaming…"
      : step === "yeast"
        ? "2 · Rice cooked ✓"
        : step === "distill_mash" || step === "distilling" || step === "pour_spirit" || step === "aging" || step === "ready_jar" || step === "bar"
          ? "2 · Fermented mash ✓"
          : "2 · Rice steamer";

  const stillLabel =
    step === "distill_mash"
      ? "3 · Copper still"
      : step === "distilling" && !stillFinished
        ? "3 · Distilling…"
        : stillFinished || step === "pour_spirit" || step === "aging" || step === "ready_jar" || step === "bar"
          ? "3 · Done ✓"
          : "3 · Copper still";

  const grapesInDrum = ["wood", "blow", "yeast", "distill_mash", "distilling", "pour_spirit", "aging", "ready_jar", "bar"].includes(step);
  const drumSealed = ["aging", "ready_jar", "bar"].includes(step);
  const jarLabel =
    step === "ready_jar"
      ? "4 · Tap to open!"
      : step === "aging"
        ? "4 · Drum (sealed…)"
        : step === "bar"
          ? "4 · Opened ✓"
          : grapesInDrum
            ? "4 · Drum (grapes in ✓)"
            : "4 · Aging drum";

  const focusZone =
    step === "harvest"
      ? "basket-zone"
      : step === "move_basket"
        ? "door-zone"
        : step === "ws_drop_grapes"
          ? "jar-zone"
          : step === "wood" || step === "blow"
            ? "stove-zone"
            : step === "yeast"
              ? "rice-cabinet"
              : step === "distill_mash"
                ? "still-zone"
                : step === "pour_spirit" || step === "ready_jar"
                  ? "jar-zone"
                  : null;

  /* ——— attribute helpers ——— */
  const itemAttrs = (info: DragInfo, cls = "") => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-label": `${info.name} — drag to move, or press Enter to select`,
    "data-item": info.kind,
    "data-ing": info.ing,
    className: `hg-item ${cls}${sameInfo(selected, info) ? " is-selected" : ""}`.trim(),
    onPointerDown: (e: RPointerEvent<HTMLDivElement>) => startDrag(e, info),
    onKeyDown: (e: RKeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleSelect(info);
      }
    },
  });

  const zoneClick = (zone: string) => {
    if (pausedRef.current) return;
    if (selectedRef.current) {
      handleDrop(selectedRef.current, zone);
      return;
    }
    if (zone === "jar-zone" && stepRef.current === "ready_jar") clickFinalJar();
  };

  const zoneAttrs = (zone: string, cls = "", forceActive = false) => {
    const active = !!selected || forceActive;
    return {
      "data-zone": zone,
      className: `hg-zone ${cls}${hoverZone === zone ? " is-over" : ""}${focusZone === zone ? " is-focus" : ""}${selected ? " is-ready" : ""}`.trim(),
      role: active ? ("button" as const) : undefined,
      tabIndex: active ? 0 : -1,
      "aria-label": active ? ZONE_LABELS[zone] : undefined,
      onClick: (e: RMouseEvent<HTMLDivElement>) => {
        const itemEl = (e.target as HTMLElement).closest<HTMLElement>("[data-item]");
        if (itemEl && selectedRef.current && itemEl.dataset.item === selectedRef.current.kind) return;
        zoneClick(zone);
      },
      onKeyDown: (e: RKeyboardEvent<HTMLDivElement>) => {
        if (active && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          zoneClick(zone);
        }
      },
    };
  };

  /* ——— recipe book rendering ——— */
  const renderRecipe = (r: Recipe) => {
    const isUnlocked = unlocked.includes(r.id);
    const found = discovered[r.id] ?? [];

    if (!isUnlocked) {
      const progress =
        found.length > 0 ? (
          <>
            You have discovered <b>{found.length}/{r.required.length}</b> matching ingredients.
          </>
        ) : (
          "No ingredients discovered yet — experiment at the bar."
        );
      return (
        <div className="hg-rgrid">
          <div className="hg-rbox hg-rbox--full hg-rhero">
            <div className="hg-rart is-silhouette">
              <CocktailArt id={r.id} />
            </div>
            <div>
              <span className="hg-rlabel">Locked recipe</span>
              <strong className="hg-rname">{r.name}</strong>
              <span className="hg-tone">{r.tone}</span>
              <p className="hg-rprogress">{progress}</p>
              <div className="hg-slots">
                {r.required.map((id, i) => (
                  <span key={`${id}-${i}`} className={`hg-slot${found.includes(id) ? " is-found" : ""}`}>
                    {found.includes(id) ? `✓ ${ING_SHORT[id]}` : "?"}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="hg-rbox hg-rbox--full hg-hintbox">
            <span className="hg-rlabel">Tasting note</span>
            <p>{r.hint}</p>
          </div>
          <div className="hg-rbox hg-rbox--locked">
            <span className="hg-rlabel">Ingredients &amp; measurements</span>
            <p>Locked — craft this drink to reveal the full measurements.</p>
          </div>
          <div className="hg-rbox hg-rbox--locked">
            <span className="hg-rlabel">Method &amp; serving note</span>
            <p>Unlocks once you shake the right blend.</p>
          </div>
        </div>
      );
    }

    return (
      <div className="hg-rgrid">
        <div className="hg-rbox hg-rbox--full hg-rhero is-unlocked">
          <div className="hg-rart">
            <CocktailArt id={r.id} />
          </div>
          <div>
            <span className="hg-rlabel">Unlocked recipe</span>
            <strong className="hg-rname">{r.name}</strong>
            <span className="hg-tone">{r.tone}</span>
            <p className="hg-rprogress">{r.style}</p>
          </div>
        </div>
        <div className="hg-rbox">
          <span className="hg-rlabel">Ingredients &amp; measurements</span>
          <ul className="hg-rlist">
            {r.ingredients.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <div className="hg-rbox">
          <span className="hg-rlabel">Method</span>
          <p>{r.method}</p>
        </div>
        <div className="hg-rbox hg-rbox--full hg-hintbox">
          <span className="hg-rlabel">Serving note</span>
          <p>{r.note}</p>
        </div>
      </div>
    );
  };

  /* ———————————————————————— Render ———————————————————————— */
  return (
    <div className={`hg${drag ? " is-dragging" : ""}`}>
      {/* Top bar */}
      <div className="hg-top">
        <div className="hg-title">
          <GrapeMark size={26} />
          <div>
            <strong>Say Nho Em Winery</strong>
            <small>Brewing &amp; cocktail crafting game</small>
          </div>
        </div>
        <div className="hg-nav" role="tablist" aria-label="Game scenes">
          {SCENES.map((sc) => (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={scene === sc.id}
              className={`hg-pill${scene === sc.id ? " is-active" : ""}`}
              onClick={() => changeScene(sc.id)}
            >
              {sc.label}
            </button>
          ))}
        </div>
        <div className="hg-ctrls">
          <button type="button" className="hg-ctrl" onClick={() => openBook(0)}>
            <BookIcon /> Recipes <span>({unlocked.length}/5)</span>
          </button>
          <button type="button" className="hg-ctrl" onClick={openPause}>
            <PauseIcon /> Pause
          </button>
        </div>
      </div>

      {/* Viewport */}
      <div className="hg-view">
        {/* —————————— Scene 1 · Vineyard —————————— */}
        {scene === "garden" && (
          <div className="hg-scene hg-garden">
            <VineyardBg />
            <div className="hg-trellis">
              {["0", "1", "2"].map((gid, i) => {
                const info: DragInfo = { kind: "grape", id: gid, name: "Hạ Đen grape cluster" };
                return (
                  <div
                    key={gid}
                    {...itemAttrs(info, `hg-grape hg-grape--${i}`)}
                    style={{ visibility: harvested.includes(gid) ? "hidden" : "visible" }}
                  >
                    <GrapeCluster size={98} />
                  </div>
                );
              })}
            </div>
            <div className="hg-garden-floor">
              <div {...zoneAttrs("basket-zone", "hg-basket-zone", harvested.length < 3)}>
                <div {...itemAttrs({ kind: "basket", name: "Grape basket" }, `hg-basket${harvested.length >= 3 ? " is-ready" : " is-locked"}`)}>
                  <BasketArt filled={harvested.length >= 3} size={104} />
                </div>
                <span className="hg-badge">{harvested.length}/3 clusters</span>
              </div>
              <div {...zoneAttrs("door-zone", "hg-door")}>
                <DoorArt />
                <span className="hg-door__title">Workshop door</span>
                <span className="hg-door__sub">Drop the full basket here</span>
              </div>
            </div>
          </div>
        )}

        {/* —————————— Scene 2 · Workshop —————————— */}
        {scene === "workshop" && (
          <div className="hg-scene hg-workshop">
            <WorkshopBg />
            <div className="hg-stations">
              <div className="hg-station">
                <span className="hg-station__tag">1 · Boiler</span>
                <div {...zoneAttrs("stove-zone", "hg-station__box")}>
                  <BoilerArt fire={fire} />
                  {step === "blow" && <Steam />}
                </div>
                <button type="button" className="hg-mini-btn" disabled={step !== "blow"} onClick={stokeFire}>
                  <FlameIcon /> Stoke fire
                </button>
              </div>

              <div className="hg-station">
                <span className="hg-station__tag">{riceLabel}</span>
                <div {...zoneAttrs("rice-cabinet", "hg-station__box")}>
                  <SteamerArt />
                  {step === "blow" && <Steam />}
                </div>
              </div>

              <div className="hg-station">
                <span className="hg-station__tag">{stillLabel}</span>
                <div {...zoneAttrs("still-zone", "hg-station__box")}>
                  <div className={step === "distilling" && !stillFinished ? "hg-shake" : undefined}>
                    <StillArt />
                  </div>
                  {step === "distilling" && !stillFinished && <Steam />}
                </div>
              </div>

              <div className="hg-station">
                <span className="hg-station__tag">{jarLabel}</span>
                <div {...zoneAttrs("jar-zone", "hg-station__box hg-jar", step === "ready_jar")}>
                  <DrumArt hasGrapes={grapesInDrum} sealed={drumSealed} />
                </div>
              </div>
            </div>

            <div className="hg-tray">
              {step === "ws_drop_grapes" && (
                <div {...itemAttrs({ kind: "ws-basket", name: "Sorted grape basket" }, "hg-tray__item")}>
                  <BasketArt filled size={64} />
                </div>
              )}
              {step === "wood" && (
                <div {...itemAttrs({ kind: "wood", name: "Firewood" }, "hg-tray__item")}>
                  <FirewoodArt />
                </div>
              )}
              {step === "yeast" && (
                <div {...itemAttrs({ kind: "yeast", name: "Yeast starter" }, "hg-tray__item")}>
                  <YeastArt />
                </div>
              )}
              {step === "distill_mash" && (
                <div {...itemAttrs({ kind: "mash", name: "Fermented rice mash" }, "hg-tray__item")}>
                  <MashArt />
                </div>
              )}
              {step === "pour_spirit" && (
                <div {...itemAttrs({ kind: "spirit", name: "Pure rice spirit" }, "hg-tray__item")}>
                  <SpiritArt size={54} />
                </div>
              )}
              {!TRAY_STEPS.includes(step) && (
                <span className="hg-tray__empty">
                  {step === "ws_sort_grapes"
                    ? "Sort the fruit to release the basket"
                    : step === "ready_jar"
                      ? "Tap the aging drum to open it"
                      : "Tray — waiting for the next step"}
                </span>
              )}
            </div>
          </div>
        )}

        {/* —————————— Scene 3 · Cocktail bar —————————— */}
        {scene === "bar" && (
          <div className="hg-scene hg-bar">
            <BarBg />
            <div className="hg-barwrap">
              <div className="hg-cabinet">
                {[0, 1, 2].map((tier) => (
                  <div className="hg-tier" key={tier}>
                    {ING_SHELF.slice(tier * 4, tier * 4 + 4).map((id) => {
                      const info: DragInfo = { kind: "bar-ing", ing: id, name: ING_NAMES[id] };
                      return (
                        <div key={id} {...itemAttrs(info, `hg-ing${barMix.includes(id) ? " is-used" : ""}`)} title={ING_NAMES[id]}>
                          <IngIcon id={id} size={30} />
                          <span>{ING_SHORT[id]}</span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="hg-counter">
                <div {...zoneAttrs("glass-zone", "hg-glass-zone")}>
                  <div className="hg-glass">
                    <div
                      className="hg-glass__liquid"
                      style={{
                        height: `${Math.min(barMix.length * 16, 92)}%`,
                        background: barMix.length ? ING_COLORS[barMix[barMix.length - 1]] : "transparent",
                      }}
                    />
                  </div>
                  <div className="hg-glass__stem" />
                  <div className="hg-glass__base" />
                  <div className="hg-glass__coaster" />
                </div>

                <div className="hg-mix" aria-live="polite">
                  {barMix.length === 0 ? (
                    <span className="hg-mix__empty">Empty glass</span>
                  ) : (
                    barMix.map((id) => (
                      <span key={id} className="hg-chip">
                        {ING_SHORT[id]}
                      </span>
                    ))
                  )}
                </div>

                <div className="hg-bar__btns">
                  <button type="button" className="hg-btn hg-btn--line" onClick={() => openBook(0)}>
                    <BookIcon /> Tasting notes
                  </button>
                  <button type="button" className="hg-btn hg-btn--ghost" onClick={resetBar}>
                    Pour out
                  </button>
                  <button type="button" className="hg-btn hg-btn--solid" onClick={serveCocktail}>
                    Shake &amp; serve
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Guide strip */}
        <p className="hg-guide" aria-live="polite">
          {guide}
        </p>
      </div>

      {/* —————————— Modals & overlays (ported to <body> so they sit above the site chrome) —————————— */}
      {createPortal(
        <div className="hm">
        {/* —————————— Modals & overlays —————————— */}
        {sortOpen && (
          <div className="hg-modal" role="dialog" aria-modal="true" aria-label="Sort the grapes before steeping">
            <div className="hg-card hg-card--sort">
              <span className="hg-eyebrow">Workshop · step 2</span>
              <h3>Sort the grapes before steeping</h3>
              <p className="hg-card__lead">
                Tap to <b>discard 3 bruised grapes</b> and <b>remove 2 stems</b> so the batch stays clean and balanced.
              </p>
              <div className="hg-sort-progress">
                Removed: {sortRemoved.length} / 5 <span>(3 bruised, 2 stems)</span>
              </div>
              <div className="hg-sort-tray">
                {SORT_ITEMS.map((item) => {
                  const removed = sortRemoved.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`hg-sort-item hg-sort-item--${item.kind}${removed ? " is-removed" : ""}`}
                      onClick={() => tapSortItem(item)}
                      disabled={removed}
                    >
                      <SortIcon kind={item.kind} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="hg-sort-feedback" data-tone={sortTone} aria-live="polite">
                {sortFeedback}
              </p>
            </div>
          </div>
        )}

        {tempOpen && (
          <div className="hg-modal" role="dialog" aria-modal="true" aria-label="Set the fermentation temperature">
            <div className="hg-card hg-card--narrow">
              <span className="hg-eyebrow">Workshop · fermentation</span>
              <h3>Set the fermentation temperature</h3>
              <p className="hg-card__lead">
                Tap <b>Lock temperature</b> when the marker is inside the <b>green band (30–35°C)</b> to ferment the rice and yeast.
              </p>
              <div className="hg-tempbar" aria-hidden="true">
                <span className="hg-temp-pointer" style={{ left: `${tempPos}%` }} />
              </div>
              <div className="hg-temp-labels" aria-hidden="true">
                <span>Cold</span>
                <span>30–35°C</span>
                <span>Hot</span>
              </div>
              <p className="hg-temp-msg" role="status">
                {tempMsg}
              </p>
              <button type="button" className="hg-btn hg-btn--solid hg-btn--wide" onClick={lockTemp}>
                Lock temperature
              </button>
            </div>
          </div>
        )}

        {agingMonth !== null && (
          <div className="hg-modal hg-modal--aging" role="status" aria-live="polite">
            <svg className="hg-clock" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
              <circle cx="32" cy="32" r="27" fill="none" stroke="rgba(241,238,229,0.3)" strokeWidth="2" />
              <path d="M32 32 V13" stroke="#E6AC69" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M32 32 L44 38" stroke="#F1EEE5" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="32" cy="32" r="2.6" fill="#E6AC69" />
            </svg>
            <strong>Steeping in progress…</strong>
            <span>Month {agingMonth} / 6</span>
          </div>
        )}

        {recipeOpen && (
          <div className="hg-modal" role="dialog" aria-modal="true" aria-label="Cocktail recipe book">
            <div className="hg-card hg-card--recipe">
              <div className="hg-book-head">
                <h3>
                  Recipe book <span>({unlocked.length}/5 unlocked)</span>
                </h3>
                <button type="button" className="hg-close" onClick={() => setRecipeOpen(false)}>
                  Close
                </button>
              </div>
              <div className="hg-tabs" role="tablist" aria-label="Cocktails">
                {RECIPES.map((r, i) => {
                  const isUnlocked = unlocked.includes(r.id);
                  const found = discovered[r.id]?.length ?? 0;
                  const badge = isUnlocked ? "✓ " : found > 0 ? `${found}/${r.required.length} ` : "";
                  return (
                    <button
                      key={r.id}
                      type="button"
                      role="tab"
                      aria-selected={i === recipeIdx}
                      className={`hg-tab${isUnlocked ? " is-unlocked" : ""}${i === recipeIdx ? " is-active" : ""}`}
                      onClick={() => setRecipeIdx(i)}
                    >
                      {badge}
                      {r.tab}
                    </button>
                  );
                })}
              </div>
              {renderRecipe(RECIPES[recipeIdx])}
              <p className="hg-book-foot">Recipes are playful game fiction, not measured serves from the bar trial.</p>
            </div>
          </div>
        )}

        {pauseOpen && (
          <div className="hg-modal" role="dialog" aria-modal="true" aria-label="Game paused">
            <div className="hg-card hg-card--narrow">
              <span className="hg-eyebrow">Paused</span>
              <h3>Game paused</h3>
              <p className="hg-card__lead">Resume your session, switch scenes with the top bar, or start the whole press again.</p>
              <div className="hg-card__stack">
                <button type="button" className="hg-btn hg-btn--solid hg-btn--wide" onClick={closePause}>
                  Resume
                </button>
                <button type="button" className="hg-btn hg-btn--line hg-btn--wide" onClick={resetAll}>
                  Play again
                </button>
              </div>
            </div>
          </div>
        )}

        {popup && (
          <div className="hg-modal" role="dialog" aria-modal="true" aria-label={popup.title}>
            <div className="hg-card hg-card--popup">
              <div className="hg-halo">{popup.art}</div>
              <h3>{popup.title}</h3>
              <p className="hg-card__lead">{popup.desc}</p>
              {popup.extra}
              <button type="button" className="hg-btn hg-btn--solid hg-btn--wide" onClick={closePopup}>
                {popup.btn}
              </button>
            </div>
          </div>
        )}
        </div>,
        document.body,
      )}

      {/* Drag ghost */}
      {drag && (
        <div ref={ghostRef} className="hg-ghost" aria-hidden="true">
          <div className="hg-ghost__inner">
            <span className="hg-ghost__label">{drag.name}</span>
            <span className="hg-ghost__art">{artFor(drag, true)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
