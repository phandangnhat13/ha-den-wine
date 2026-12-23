export const asset = (path: string): string => `${import.meta.env.BASE_URL}assets/${path}`;

export const imgSrc = (name: string, widths: number[]): string =>
  asset(`img/${name}-${widths[widths.length - 1]}.webp`);

export const imgSrcSet = (name: string, widths: number[]): string =>
  widths.map((w) => `${asset(`img/${name}-${w}.webp`)} ${w}w`).join(", ");

/** Locally stored photograph for a magazine article (public/images/articles/<file>). */
export const articleImg = (file: string): string => `${import.meta.env.BASE_URL}images/articles/${file}`;
