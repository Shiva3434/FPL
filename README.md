# FPL - Friends Premium League

A real-time cricket auction game for friends. Supports up to 10 teams, 1-10 human managers, and AI-controlled remaining teams.

## Features

- 10 team options
- Solo and multiplayer modes
- Automatic AI managers
- Room codes and shareable room URLs
- Real-time bidding with Socket.IO
- Mega-auction format: every team starts with an empty squad and ₹125 crore
- Server-controlled 18-second bidding timer
- Squad-size and overseas-player validation
- Purchased-squad and Best XI results
- Lobby and squad snapshots saved locally
- Spoken player names, bid amounts, going-once/twice, sold, and unsold calls
- Original synthesized auction cues with an in-game audio toggle

## Run locally

Start the multiplayer server:

```powershell
cd server
npm start
```

Open the website by serving the project directory, for example:

```powershell
cd ..
npx serve .
```

Then open the URL shown by the server. Create a room and copy or share the invite link.

The server health endpoint is:

```text
http://localhost:3001/health
```

Verify it in PowerShell:

```powershell
Invoke-RestMethod http://localhost:3001/health
```

## Player pool

The mega auction uses the existing mixed custom player pool, not an official season roster. It combines manually curated entries with the bundled 2023 auction CSV and approximate starting prices. All ten teams start without retained players and with an equal ₹125 crore purse. Lakhs are converted to crore units; confirm the pool and prices before using it for a season-specific auction.

## Deployment configuration

The frontend automatically uses `http://localhost:3001` on localhost.
For a public website, `config.js` sets `window.FPL_SERVER_URL` before the auction script loads:

```html
<script src="config.js"></script>
```

### Deploy online with GitHub Pages and Render

The GitHub Pages workflow publishes the frontend. The Render Blueprint in `render.yaml` deploys the Socket.IO server separately.

1. Push this project to a GitHub repository using the `main` branch.
2. In Render, create a new Blueprint from that repository and deploy the `fpl-auction-server` web service.
3. Check `https://<your-render-service>.onrender.com/health` and confirm it returns `{"ok":true,...}`.
4. In the GitHub repository, add an Actions variable named `FPL_SERVER_URL` with the Render service URL (for example, `https://fpl-auction-server.onrender.com`, without a trailing slash).
5. In GitHub Actions, run **Deploy GitHub Pages**. The resulting page URL can be shared with friends.

The Pages workflow can publish the frontend before `FPL_SERVER_URL` is set, but online rooms will not connect until it is configured and the workflow is run again.

Render's free web services spin down when idle, which can make the first room connection take about a minute. Their filesystem is temporary, so saved room snapshots do not survive a spin-down, restart, or redeploy. Do not rely on free hosting for persistent room data.

Room links copied while using localhost only work on that same computer. To invite friends on other devices, deploy the frontend and server to reachable public URLs, or use your LAN address when everyone is on the same network.
Room links copied while using localhost only work on that same computer. To invite friends on other devices, deploy the frontend and server to reachable public URLs, or use your LAN address when everyone is on the same network.

## Auction rules

- Starting purse: ₹125 crore per team
- Mega-auction reset: all ten teams start with empty squads
- Maximum teams: 10
- Maximum human players: 10
- Minimum human players: 1
- Maximum squad size: 25
- Maximum overseas players: 8
- Bid countdown: 18 seconds
- The highest valid bid wins when bidding closes

Teams controlled by human players receive bids through the UI. AI managers prioritize roles their squads still need, compete more often early in a lot, and stop at player-value limits while preserving enough purse to complete a squad.

Room snapshots are saved under `server/data/rooms.json`. After a server restart, saved rooms return to the lobby and managers must rejoin and select teams; active auction timers are not resumed.
Existing saved rooms preserve their saved purse; newly created rooms start at ₹125 crore.

Auction narration uses the browser's speech synthesis and original synthesized tones; no IPL broadcast recordings are included. Audio is enabled by default and can be muted from the top bar.

## Main files

- `index.html`: application interface
- `styles.css`: responsive presentation
- `script.js`: frontend auction and room behavior
- `server/src/server.js`: multiplayer server
- `server/package.json`: server dependencies and commands
