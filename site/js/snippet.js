import { COLORS, SHINES, SIZES, SWEEP } from "./styles.js";

const LINE = 1.24;
const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export const buildHtml = (text) => `<span class="chrome-logo">${text.replace(/[&<>"']/g, (mark) => ESCAPES[mark])}</span>`;

export const buildCss = ({ color, shine, size, keep }, library) => {
  const { chrome, stroke } = { ...library, ...COLORS[color] };
  const { timing, stripe = library.stripe } = SHINES[shine];
  const shines = shine !== "none";
  const times = keep ? "infinite" : SWEEP.times;
  const background = shines
    ? [`  background:`, `    ${stripe} 0% 0 / 300% 100% no-repeat,`, `    ${chrome} 0 0 / 100% ${LINE}em;`]
    : [`  background: ${chrome} 0 0 / 100% ${LINE}em;`];
  const logo = [
    ...(shines && keep ? ["/* This never stops by itself. Give your readers a way to pause it. */"] : []),
    ".chrome-logo {",
    "  display: inline-block;",
    `  font: 900 ${SIZES[size].px}px/${LINE} ${library.font};`,
    `  letter-spacing: ${library.spacing};`,
    ...background,
    "  -webkit-background-clip: text;",
    "  background-clip: text;",
    "  color: transparent;",
    `  -webkit-text-stroke: ${stroke};`,
    ...(shines ? [`  animation: chrome-logo-shine ${SWEEP.seconds}s ${timing} ${times};`] : []),
    "}",
  ];
  if (!shines) return logo.join("\n");

  const hover = keep ? [] : [".chrome-logo:hover { animation-iteration-count: infinite; }"];
  return [
    ...logo,
    ...hover,
    "@keyframes chrome-logo-shine {",
    "  0%, 45% { background-position: 100% 0, 0 0; }",
    "  100% { background-position: 0% 0, 0 0; }",
    "}",
    "@media (prefers-reduced-motion: reduce) {",
    "  .chrome-logo { animation: none; }",
    "}",
  ].join("\n");
};
