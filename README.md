# Focus for YouTube

Chrome extension that hides the home feed, recommendations and Shorts. Not affiliated with YouTube or Google.

## Install
1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked** and choose this folder.
4. Reload any open YouTube tabs.

After editing a file, click the reload icon on the extension's card, then reload YouTube.

## Notes
- The main switch in the popup turns focus mode off until you turn it back on. The toolbar icon is grey while it is off.
- The autoplay switch turns YouTube's own autoplay off. Allowing it again does not turn autoplay back on; use the player's toggle.
- The expanded sidebar matches the Shorts entry by its English title.
- If YouTube changes its page layout, update the selectors in `hide.css`.
- Search hides all titled shelves, including "Latest from" a channel you searched for.

## Test
`node --test`
