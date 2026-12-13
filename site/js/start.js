import { copyFrom } from "./copy.js";
import { readLibrary } from "./library.js";
import { buildCss, buildHtml } from "./snippet.js";
import { COLORS, SHINES, SIZES, SWEEP } from "./styles.js";

const $ = (id) => document.getElementById(id);
const controls = $("controls");
const preview = document.querySelector(".preview");
const logos = [...preview.querySelectorAll(".chrome-logo")];
const lessMotion = matchMedia("(prefers-reduced-motion: reduce)");
const CHOICES = { color: [COLORS, "ice"], shine: [SHINES, "narrow"], size: [SIZES, "medium"] };

const addChoices = (name, [options, chosen]) => {
  const radios = Object.entries(options).map(([value, { label }]) => {
    const radio = Object.assign(document.createElement("label"), { className: "y2k-radio" });
    const input = Object.assign(document.createElement("input"), { type: "radio", name, value, defaultChecked: value === chosen });
    radio.append(input, Object.assign(document.createElement("span"), { textContent: label }));
    return radio;
  });
  document.querySelector(`[data-choices="${name}"]`).append(...radios);
};

const choice = () => {
  const { color, shine, size, keep, text } = Object.fromEntries(new FormData(controls));
  return { color, shine, size, keep: keep === "on", text: text.trim() || "chromed" };
};

const setPaused = (paused) => {
  preview.classList.toggle("is-paused", paused);
  $("pause").setAttribute("aria-pressed", paused);
};

const showMotionKeys = () => {
  const { shine } = choice();
  const shines = shine !== "none";
  const keep = controls.elements.keep;
  keep.disabled = !shines;
  $("play").hidden = !shines || (keep.checked && !lessMotion.matches);
  $("pause").hidden = !shines || !keep.checked || lessMotion.matches;
  $("still").hidden = !shines || !lessMotion.matches;
};

const draw = (library) => {
  const picked = choice();
  const css = buildCss(picked, library);
  $("logo-css").textContent = css;
  $("css").value = css;
  $("html").value = buildHtml(picked.text);
  logos.forEach((logo) => { logo.textContent = picked.text; });
  document.querySelectorAll(".code [role=status]").forEach((note) => { note.textContent = ""; });
  setPaused(false);
  showMotionKeys();
};

const playOnce = () => {
  const easing = SHINES[choice().shine].timing;
  logos.forEach((logo) => {
    logo.animate(
      [{ backgroundPosition: "100% 0, 0 0", easing }, { backgroundPosition: "0% 0, 0 0" }],
      { duration: SWEEP.seconds * 1000 * 0.55 },
    );
  });
};

const start = async () => {
  const answer = await fetch("y2k.css");
  if (!answer.ok) throw new Error(`y2k.css answered ${answer.status}`);
  const library = readLibrary(await answer.text());
  Object.entries(CHOICES).forEach(([name, options]) => addChoices(name, options));
  controls.addEventListener("input", () => draw(library));
  controls.addEventListener("submit", (event) => event.preventDefault());
  $("play").addEventListener("click", playOnce);
  $("pause").addEventListener("click", () => setPaused(!preview.classList.contains("is-paused")));
  lessMotion.addEventListener("change", showMotionKeys);
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", () => copyFrom($(button.dataset.copy), button.nextElementSibling));
  });
  draw(library);
};

start().catch((error) => {
  $("broken").hidden = false;
  throw error;
});
