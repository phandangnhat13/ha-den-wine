import type { CSSProperties } from "react";

/** CSSProperties that also accepts custom properties (e.g. `--d`, `--i`). */
export type CSSVars = CSSProperties & { [key: `--${string}`]: string | number };
