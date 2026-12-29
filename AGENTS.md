# Focus for YouTube

Chrome MV3 extension that hides distractions on desktop YouTube. Plain JavaScript and CSS, no build step, no dependencies. User-facing behavior and install steps are in `README.md`.

## Rules from the owner
- Commit and push only when the owner asks for it in that message. A "yes" to a plan is approval for the code changes alone.
- Commit messages carry no `Co-Authored-By` trailer.
- The repo is public (`sanketnit/focus-for-youtube`). The local git config already sets the author and push account; use it as is.

## Product decisions
- The home feed, watch-page recommendations and Shorts have no individual switches. Comments, autoplay, Explore/Trending and notifications do.
- One main switch turns everything off, instantly, until turned back on.
- An unlock delay and timed breaks were built, then removed at the owner's request. Keep switching instant.
- The name stays "Focus for YouTube", not starting with "YouTube", for Chrome Web Store trademark reasons.
- The popup style is inspired by the Phantom wallet (dark, purple, rounded), with its own icon and branding.

## Where things live
- `hide.css` does all the hiding. `content.js` only sets attributes on `<html>`, redirects Shorts and turns off autoplay.
- `settings.js` is shared by the content script, popup and service worker. It is the only reader of stored settings.
- `background.js` only swaps the toolbar icon (`icons/*-off.png` when off).

## Invariants
- Every selector in `hide.css` starts with `html:not([data-ytf-off])`. A selector for an optional item also has `:not([data-ytf-show-<name>])`. An ungated rule survives the main switch.
- CSS hides by default and attributes only switch hiding off, so nothing flashes on load.
- JavaScript actions (redirect, autoplay click) wait until settings have loaded, because the defaults may contradict the stored choice.
- `#secondary` stays visible for playlists, live chat and the expanded transcript panel.
- A new switch needs: a default in `settings.js`, a row in `popup.html`, rules in `hide.css`, and the counts in `PRIVACY.md` and `store/listing.md`.

## Verifying
`node --test` covers only `settings.js`. Selectors and behavior need a real browser on live YouTube:

- Use Playwright's Chromium (`launchPersistentContext` with `--load-extension` and `--disable-extensions-except`). Branded Google Chrome ignores `--load-extension`. Keep the scripts and profile outside this folder.
- Count elements with `getClientRects().length` and look at a screenshot; a selector that matches nothing fails silently.
- Check the switch both live and after a page refresh.
- A headless profile is signed out: the home feed is empty, there is no notification bell and the sidebar differs. Say which checks could not be run.

Untested so far: notification bell, Explore/Trending links, end-of-video and pause suggestions, anything signed in.

## When "it doesn't work" in the owner's browser
Check for a stale version first. The popup is read from disk on each open, but content scripts, CSS and the manifest update only after the reload arrow in `chrome://extensions`, and open YouTube tabs keep the old script until refreshed. `Extension context invalidated` comes from such a leftover script.

## Known limitations
- Search hides every titled shelf, including "Latest from" a searched channel.
- The expanded sidebar matches Shorts by its English title.
- Turning a switch off does not turn YouTube's own autoplay back on.

## Releasing
Bump `version` in `manifest.json`, then package only the runtime files. A new runtime file must be added to this list:

```sh
zip -r dist/focus-for-youtube-<version>.zip manifest.json background.js settings.js content.js hide.css popup.html popup.css popup.js icons
```
