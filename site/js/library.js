const declarations = (body) => {
  const found = {};
  for (const [, name, value] of body.matchAll(/([\w-]+)\s*:\s*([^;]+);/g)) found[name] = value.trim().replace(/\s+/g, " ");
  return found;
};

const block = (css, selector) => {
  const start = css.indexOf(`\n${selector} {`);
  if (start < 0) throw new Error(`y2k.css has no ${selector}`);
  return declarations(css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start)));
};

export const readLibrary = (stylesheet) => {
  const css = `\n${stylesheet}`;
  const tokens = block(css, ":root");
  const resolve = (value) => {
    if (value === undefined) throw new Error("y2k.css changed its wordmark");
    return value.replace(/var\((--[\w-]+)\)/g, (_, name) => resolve(tokens[name]));
  };
  const wordmark = block(css, ".y2k-wordmark");
  const shine = block(css, ".y2k-wordmark.y2k-wordmark-shine");
  return {
    font: resolve("var(--y2k-font-display)"),
    spacing: resolve(wordmark["letter-spacing"]),
    chrome: resolve(wordmark["--wordmark-chrome"]),
    stroke: resolve(wordmark["-webkit-text-stroke"]),
    stripe: resolve(shine["background-image"]?.replace(", var(--wordmark-chrome)", "")),
  };
};
