const chrome = (top, light, horizon, low, bright) =>
  `linear-gradient(180deg, ${top} 0%, ${light} 36%, #ffffff 47%, ${horizon} 50%, ${low} 64%, ${bright} 88%, #ffffff 100%)`;

export const FONT = `"Arial Black", "Trebuchet MS", Impact, sans-serif`;

export const COLORS = {
  ice: { label: "Ice", chrome: chrome("#0a86a8", "#d2f5fb", "#05506e", "#097394", "#5fd8ee"), stroke: "1px #05506e" },
  gold: { label: "Gold", chrome: chrome("#c98a00", "#fff0aa", "#7a4a00", "#b37400", "#ffd23f"), stroke: "1px #6b4200" },
  pink: { label: "Hot pink", chrome: chrome("#e0008f", "#ffd3ef", "#8a006e", "#c4009a", "#ff6fd8"), stroke: "1px #7a0060" },
  silver: { label: "Silver", chrome: chrome("#7d8494", "#eceff5", "#3b4150", "#6b7283", "#c3c9d6"), stroke: "1px #3b4150" },
};

const white = (alpha) => `rgb(255 255 255 / ${alpha})`;

export const SHINES = {
  none: { label: "No shine" },
  narrow: { label: "Narrow", timing: "steps(10, end)" },
  double: {
    label: "Double",
    timing: "steps(10, end)",
    stripe: `linear-gradient(115deg, transparent 43%, ${white(0.9)} 46%, transparent 49%, transparent 51%, ${white(0.7)} 53%, transparent 55%)`,
  },
  smooth: {
    label: "Smooth",
    timing: "linear",
    stripe: `linear-gradient(115deg, transparent 41%, ${white(0.9)} 50%, transparent 59%)`,
  },
};

export const SIZES = {
  small: { label: "Small", px: 28 },
  medium: { label: "Medium", px: 46 },
  big: { label: "Big", px: 72 },
};

export const SWEEP = { seconds: 2.4, times: 2 };
