# chromed

Type a name, get it as a Y2K chrome logo, and copy the HTML and CSS. Made for https://chromed.siena.codes.

Pick a color, a shine and a size. The copied CSS works on any page: every color is written out, and it loads nothing from this site. Nothing you type leaves the page.

## Run it locally

```bash
script/fetch-y2k
python3 -m http.server 4301 --directory site
```

Then open http://localhost:4301. `script/fetch-y2k` downloads the stylesheet the page is built on, and needs access to the y2k-ui repo.

Run the tests with:

```bash
node --test
```

## How the CSS is made

The ice color, the narrow stripe and the lettering are read from `y2k.css` when the page loads, so the copied CSS matches the logos on my other sites. Gold, hot pink, silver and the other two shines live in `site/js/styles.js`. The preview uses the same CSS you copy.

- A shine crosses twice and stops inside five seconds, then plays again on hover. "Keep shining" makes it loop, and adds a note to the CSS about giving readers a way to pause it.
- Every copied shine turns off for readers whose device asks for less motion.
- When a long name wraps, each line gets the whole chrome.

## Moving to a new y2k-ui release

```bash
script/fetch-y2k <tag>
node --test
```

Check the page, then commit `y2k-ui.lock`. The tests fail if a release changes the wordmark in a way the maker can't read.

## Going live

1. Add a read-only deploy key to y2k-ui, and save its private half here as the `Y2K_UI_DEPLOY_KEY` secret.
2. In the repo settings, set the Pages source to "GitHub Actions" and the custom domain to `chromed.siena.codes`.
3. At Porkbun, add a CNAME record for `chromed` pointing to `sienaguerrero.github.io`.
4. Push to `main`, or run the `pages` workflow by hand.
5. Once GitHub issues the certificate, turn on "Enforce HTTPS". If the certificate stays empty for more than a few minutes, clear the custom domain and set it again.
