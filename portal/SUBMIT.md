# Tenka on web game portals

The aim: the game earns from ads on CrazyGames with no further work. The phone version on GitHub Pages and the iOS app stay as they are, with no ads.

This work is on the `portal` branch. Nothing here is on `master`, so the live game has not changed. Merging it into `master` would bring two things to the phone version as well:

- the two-column layout on wide, short screens (a computer, a tablet on its side);
- the game's own question box for "Begin again" and "Start over", in place of the browser's.

## What is ready

| File | What it is |
|---|---|
| `dist/tenka-crazygames.zip` | The upload for CrazyGames (about 1.35 MB, mostly portraits and fonts). Make it again with `node portal/build.mjs` after any change to the game. `dist/` is not in git. |
| `dist/tenka-plain.zip` | The same game with no SDK and no ads, for sites such as itch.io. |
| `portal/store/cover-1920x1080.png`, `cover-800x1200.png`, `cover-800x800.png` | The three cover sizes CrazyGames asks for: a street of merchant houses under one eave, the signboard 天下 TENKA hanging in the middle. |
| `portal/store/screenshot-1280x720-*.png` | Three screenshots at their window size: the Shop, the Guests, the Chronicle. |
| `portal/store/preview-1920x1080.mp4`, `preview-1080x1620.mp4` | The landscape (16:9, 20.0 s) and portrait (2:3, 18.2 s) preview videos, no sound, opening on the cover. They show a trade tapped and bought, a manager hired, tea served, Oda Nobunaga welcomed, and two chapters read. |
| `portal/crazygames.js` | Connects the game to CrazyGames. It starts their SDK and saves through their Data module, so a logged-in player's progress follows them between devices. It also hides Copy save / Load a save: the portal keeps the save, and its frame can block the clipboard and `prompt()`. |
| `portal/cover.html` | Draws the covers. Open `cover.html?w=1920&h=1080` and take a picture at that size. |

**The covers use only public-domain crests:** Date, Toyotomi, Kyōgoku, Rokkaku, Amago and Satomi. Most of the game's crests are CC BY-SA, which needs a credit line that a cover has no room for. Inside the game every crest and portrait keeps its credit in the House room, and the portal build keeps that room as it is.

**The ads, all through the SDK, placed as CrazyGames' guide for idle games recommends:**

- **By choice (rewarded), two offers.** Neither is shown when ads are switched off or blocked. If no ad can be shown, nothing is given and the game says so.
  - *Welcome back:* when a player returns after five minutes or more and the managers earned something, the "While you were away" card has a button "Watch an ad: earn it again", which pays those earnings a second time.
  - *The kettle:* tea doubles profit for 30 minutes once every 4 hours. While the kettle heats, the tea room offers "Watch an ad: the kettle boils now", which makes tea ready to serve at once.
- **At natural breaks (midgame):** after choosing at a crossroads, and after beginning again. Never in the first five minutes of a visit, and at most one every three minutes. CrazyGames also keeps three minutes between ads itself.

Both rewards were tried in CrazyGames' local test mode:

- The ad overlay appeared and the screen was blocked during the ad.
- "Earn it again" paid once: 1.17 → 2.33 quintillion koku after two hours away.
- The kettle ad made tea ready at once. Serving it then gave ×3 (a guest was staying).

## CrazyGames, step by step

These steps need your own account. I did not create accounts or sign anything. If Out of the Red is already submitted, steps 1 and 2 are done.

1. Make a developer account at <https://developer.crazygames.com>.
2. **Account → Billing:** set up payouts through Tipalti. Payout is monthly once €100 is owed.
3. **Submit a game:** upload `dist/tenka-crazygames.zip`.
4. **Progress save:** choose "Yes, using the Data Module from the CrazyGames SDK".
5. **Devices:** desktop and mobile. **Mobile orientation:** portrait. On a computer the game uses its two-column layout in their 16:9 window.
6. **Texts:** paste from the section below.
7. **Covers and video:** upload the three covers and both videos from `portal/store/`.
8. **Preview tool:** before sending it for review, open the game in their Preview and check:
   - progress survives a reload;
   - after five or more minutes away, with a manager hired, the "earn it again" button appears and pays;
   - the kettle offer appears in the tea room while the kettle heats.
9. **What happens next:** a Basic Launch of 7 to 21 days with no ads and no earnings, then a Full Launch if playtime and retention are good. Ad revenue starts with the Full Launch.

What their terms say about pay, exclusivity and payment is written down in Out of the Red's `portal/SUBMIT.md`. It is the same for every game.

## Texts to paste

**Title:** Tenka

**Short description:** Lead one Japanese house from 1467 to the present day: run its trades, welcome real figures from history, and watch 550 years pass as the money comes in.

**Description:**

Choose a house and its crest in 1467, the year the Ōnin War begins, and build its fortune to the present day. Start with rice paddies and a silver mine. Then come sake brewing and the rice exchange, then silk mills and railways, and at last microchips and robots, each opening in its real year.

The year follows the money: the more the house earns, the further history moves. The house spreads across Japan province by province, and the chronicle arrives chapter by chapter, from Okehazama and Sekigahara to the Meiji Restoration.

Hire managers and the trades run while you are away. Welcome guests such as Sen no Rikyū, Tokugawa Ieyasu and Hokusai, who each lift a trade or the whole house. Serve tea, send clerks on journeys for rare goods, and choose the house's path at each crossroads of history. Begin again with renown that lasts and a collection of tea treasures that stays.

**Controls:**

- Click a trade's character to run it. A full bar pays out.
- Buy levels ×1, ×10, ×100 or Max. Hire a manager to run a trade on its own.
- The rooms along the bottom: Shop, Guests, Journeys, Tea room, Chronicle, House.

**Category:** Clicker / Idle. **Tags:** idle, clicker, tycoon, history, Japan, incremental.

## Not checked

- Their real environment: only their local test mode was used, so no real ads and no cloud save across devices.
- Safari and a real phone inside their site.
- Their review: bugs, English (the Japanese names are shown beside English), originality (the game, its art and text are our own; the crests and portraits are credited), PEGI 12 (battles are named in the chronicle, never shown).
