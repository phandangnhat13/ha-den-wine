/**
 * Publication identity and shared site copy for "Brewspaper".
 *
 * Brewspaper is a demo editorial publication: the Ha Den feature is
 * reporting-based editorial content, while every other story is clearly
 * labelled sample editorial writing created for this frontend demonstration.
 */

export type NavLinkDef = { label: string; to: string; end?: boolean };

export const SITE = {
  name: "Brewspaper",
  wordmark: { lead: "Brews", accent: "paper" },
  tagline: "An independent journal of wine, vines and the people who make them.",
  description:
    "An independent digital editorial journal about wine, grapes and the people who grow, make, pour and write about them — from vineyard to glass.",
  issue: "Vol. 01 — Issue 02",
  dateLine: "December 2026",
  location: "Hanoi · Vietnam",
  stripNote: "Independent editorial · Sample publication",
  nav: [
    { label: "Home", to: "/", end: true },
    { label: "More Than Wine", to: "/articles/more-than-wine" },
    { label: "Categories", to: "/categories" },
    { label: "About Us", to: "/about" },
  ] as NavLinkDef[],
  demoNote: "Brewspaper is a sample publication built as a frontend demonstration.",
  contact: {
    email: "class6group8term127@gmail.com",
    address: "144 Đ. Xuân Thủy, Cầu Giấy, Hà Nội",
    note: "For story tips, corrections and letters to the editorial desk.",
  },
  social: ["Instagram", "Facebook", "X"],
  team: [
    { name: "Lương Khánh Ngọc", photo: "team-luong-khanh-ngoc", widths: [560, 900] },
    { name: "Nguyễn Ngọc Quyên", photo: "team-nguyen-ngoc-quyen", widths: [560, 900] },
    { name: "Nguyễn Thu Linh", photo: "team-nguyen-thu-linh", widths: [560, 900] },
    { name: "Vũ Quỳnh Chi", photo: "team-vu-quynh-chi", widths: [560, 900] },
    { name: "Đỗ Anh Đức", photo: "team-do-anh-duc", widths: [560, 900] },
    { name: "Nguyễn Đỗ Vi Thảo", photo: "team-nguyen-do-vi-thao", widths: [560, 900] },
  ],
  teamNote: "The editorial team of Brewspaper.",
  values: [
    {
      title: "Clarity over noise",
      text: "We prefer a well-made sentence to a loud headline. Stories about wine are paced to be read, not skimmed.",
    },
    {
      title: "Craft and place",
      text: "We pay attention to how wine is grown and made — the vineyard, the cellar, the label and the people behind them.",
    },
    {
      title: "Honest labels",
      text: "Sample writing is marked as sample writing. We do not invent sources, statistics or quotes to sound authoritative.",
    },
    {
      title: "Curiosity, not hype",
      text: "Our sections follow slow questions rather than fast trends, from viticulture and winemaking to the culture of the table.",
    },
  ],
  newsletter: {
    kicker: "The Sunday dispatch",
    title: "One good read, delivered slowly.",
    text: "A short letter each week with the stories we think are worth your time. No noise, no daily pings.",
    placeholder: "you@example.com",
    button: "Subscribe",
    note: "Demo only — this form validates locally and sends nothing. No address is stored or shared.",
    error: "Please enter a valid email address, for example reader@example.com.",
    success: "Thank you — you are on the list. (Demo only: nothing was sent or stored.)",
  },
} as const;

export const FOOTER_CATEGORIES_NOTE = "Ten sections, one issue at a time.";
