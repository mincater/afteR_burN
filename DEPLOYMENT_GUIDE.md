# PROJECT AFTERBURN — Free Zero-Budget Deployment & Multiplayer Testing Guide (₹0 Total Cost)

This guide walks a complete beginner through running **PROJECT AFTERBURN** locally, testing camera/mic voice chat, deploying to **GitHub Pages** for free over HTTPS, and testing 2–3 player peer-to-peer racing across Wi-Fi and mobile networks — **without spending ₹1**.

---

## Services Used (₹0 Required)

| Role | Service | Cost | Free Limits & Caveats |
|------|---------|------|----------------------|
| **Static Hosting (HTTPS)** | GitHub Pages | Free | Public repository is free. Does **not** provide WebSocket signaling. |
| **Signaling (Room Discovery)** | PeerJS Cloud (`0.peerjs.com`) | Free | Best-effort shared service. No SLA; can experience rate limits or brief outages. |
| **Direct NAT Discovery (STUN)** | `stun:stun.l.google.com:19302` | Free | Public Google STUN. Works on most home Wi-Fi, **not** every strict firewall or mobile CGNAT. |
| **Optional Relay Fallback (TURN)** | Metered OpenRelay *(optional)* | Free tier | Currently advertised as **20 GB/month**; requires free registration. **Not unlimited or guaranteed.** |
| **Game, Audio, Video** | Native WebRTC, `getUserMedia()`, Web Audio API, Canvas, Three.js | Free | Runs directly in the browser. Max **3 players** in a peer-to-peer mesh. |

> **Zero-Budget Guarantee:** The game never silently switches to a paid service. If a free service is unavailable or an optional free TURN quota runs out, the game stays in STUN-only mode or displays a clear error message with a **Retry** button.

---

## Step 1 — Run the Game Locally Using a Local HTTP Server

WebRTC ES modules (`<script type="module">`) and browser permissions (`getUserMedia`) do **not** work properly when double-clicking `index.html` via `file://`. Always serve it over `http://localhost`:

### Option A: Python (usually pre-installed)
Open PowerShell or Terminal inside `D:\afteR_burN` and run:
```bash
python -m http.server 8000
```
Then open in your browser:
```
http://localhost:8000
```

### Option B: Node.js (`npx serve`)
```bash
npx serve . -l 8000
```
Then open `http://localhost:8000`.

### Option C: VS Code Live Server
Install the **Live Server** extension, right-click `index.html`, and select **Open with Live Server**.

---

## Step 2 — Test Camera & Microphone Permissions Locally

1. Open `http://localhost:8000` in **Chrome** or **Edge**.
2. Click **`MULTIPLAYER (P2P)`** on the main menu.
3. Switch to tab **`2. VOICE & FACE CAM`**.
4. Click **`ENABLE CAMERA`** and **`ENABLE MIC`** and click **Allow** in the browser popup.
   - Verify your mirrored face preview appears (capped at `240–320px / 12–15 fps` to save bandwidth).
   - Speak into your mic — the border should glow **green** when speech is detected by the Web Audio API analyser.
   - Try **`Push-to-Talk Mode (Hold V)`** to confirm mic gating works.
5. **No camera/mic or denied permission?** That's okay! Players can still race together in **DataChannel-only mode** with an avatar placeholder.
6. Test two tabs on the same PC:
   - Tab 1: **`CREATE ROOM (FREE P2P)`** → copy the 6-character room code.
   - Tab 2: **`JOIN`** with that room code → confirm both pilots appear in **`PILOTS (2/3)`** and the status pill turns **`CONNECTED`**.
   - Click **`START RACE ▸`** on Tab 1 and verify cars synchronize smoothly.

---

## Step 3 — Push the Project to a Public GitHub Repository

> **SECURITY WARNING — TURN CREDENTIALS:**
> Never commit private TURN credentials to a public GitHub repository!
> - `turn-config.local.js` is already listed in `.gitignore`.
> - Only `turn-config.example.js` (with empty/placeholder fields) should be pushed.

1. Create a free account at https://github.com if you don't have one.
2. Click **New repository**:
   - Name: `project-afterburn` (or any name)
   - Visibility: **Public** *(free GitHub Pages requires a public repo on the free plan)*
   - Click **Create repository**.
3. Open a terminal in `D:\afteR_burN` and run:
   ```bash
   git init
   git add .gitignore index.html turn-config.example.js DEPLOYMENT_GUIDE.md
   git commit -m "Initial commit: PROJECT AFTERBURN zero-budget P2P racing"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/project-afterburn.git
   git push -u origin main
   ```
   *(Replace `YOUR_USERNAME` with your GitHub username. Confirm `turn-config.local.js` is NOT included in `git status`!)*

---

## Step 4 — Enable GitHub Pages (Free HTTPS)

1. Open your repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **`main`** / **`/ (root)`**
4. Click **Save**.
5. Wait 1–2 minutes and refresh the **Settings → Pages** screen. Your free HTTPS URL will appear:
   ```
   https://YOUR_USERNAME.github.io/project-afterburn/
   ```
   Because GitHub Pages serves over **HTTPS**, `getUserMedia()` camera and microphone permissions work on phones and laptops automatically.

---

## Step 5 — Optional Free TURN Setup (Only If Needed for Strict Networks)

Most home Wi-Fi networks connect directly using **Google Public STUN (`stun:stun.l.google.com:19302`)**. You do **not** need TURN to test or play on friendly networks.

However, **some networks (strict corporate/school Wi-Fi, symmetric NAT routers, certain mobile 4G/5G CGNATs) block direct peer-to-peer connections.**

If you hit connection timeouts between two different networks, you can optionally configure **Metered OpenRelay**:
1. Register a free account at https://www.metered.ca/tools/openrelay/ *(verify current free quota terms — currently advertised as **20 GB/month**; free signup is required, quotas are NOT unlimited).*
2. **Recommended (for public GitHub Pages):** Enter the TURN URLs, username, and credential inside the game under **`MULTIPLAYER (P2P) → 3. NETWORK & FREE TURN`**.
   - These values are saved **only in that browser's `localStorage`** and are never pushed to GitHub.
3. **For local development only:** Copy `turn-config.example.js` to `turn-config.local.js`, fill in your free credentials, and keep it gitignored.
4. Monitor the **`ESTIMATED RELAY USAGE`** bar in Tab 3 (plus your OpenRelay dashboard!). When relay video/voice is active, 3 players can burn through 20 GB much faster than data-only racing — keep camera disabled on mobile if you want to conserve free relay quota.

---

## Step 6 — Test on 2 or 3 Separate Devices

1. Open `https://YOUR_USERNAME.github.io/project-afterburn/` on **Device A** (laptop or phone).
2. Click **`MULTIPLAYER (P2P) → CREATE ROOM (FREE P2P)`**.
3. Click **`COPY INVITE LINK`** (format: `https://.../?room=ABC234`) and share it with **Device B** and **Device C** (max **3 players** total).
4. On Devices B & C, open the link — the room code auto-fills — then click **`JOIN`**.
5. Optional: test a **4th device** trying to join to confirm it cleanly receives *"Room is full (maximum 3 players per P2P mesh)."*
6. Start a race and verify:
   - Live car movement, steering, nitro flames, and brake lights sync smoothly.
   - Voice chat works (check green speaking borders & ducking).
   - Face-camera tiles appear and can be toggled off with the camera button or **`◫`**.
   - Transport badge shows **`STUN`** (direct, zero relay cost!) or **`TURN`** (relay fallback).

---

## Step 7 — Test Across Different Wi-Fi & Mobile Networks

Run these tests to understand real-world connectivity:

1. **Same Wi-Fi (Device A + Device B):** Almost always connects via **`STUN`** (direct, fast, ~10–40 ms).
2. **Two different home Wi-Fi networks:** Usually connects via **`STUN`** (sometimes requires **`TURN`** if a router uses symmetric NAT).
3. **Home Wi-Fi + Mobile 4G/5G Hotspot:** Frequently works with STUN, but some carriers use strict CGNAT — verify whether it falls back to **`TURN`** (if configured) or shows the clear STUN-only error with **Retry**.
4. **Mobile Data (Carrier A) + Mobile Data (Carrier B):** Hardest case for P2P. Without TURN, connections may fail; with optional free TURN, video/audio will use your monthly relay allowance.
5. **College / Office Wi-Fi:** Often blocks UDP and/or PeerJS Cloud WebSockets. If PeerJS Cloud is blocked, the game shows a clear signaling error message instead of hanging forever.

---

## Limitations of Free Signaling & TURN Quotas

- **PeerJS Cloud is free and best-effort:** It can experience downtime, latency spikes, or rate limits without warning. Because the signaling layer (`PeerJSSignalingProvider`) is modular inside `index.html`, you can swap in another free PeerJS-compatible server later via `game.mp.netConfig.setSignalingProvider(...)`.
- **STUN-only mode does NOT support every network:** No app can guarantee 100% direct WebRTC connectivity without a TURN relay.
- **Metered OpenRelay free quota (20 GB/month advertised):** Not unlimited and subject to provider policy changes. When reached, the game refuses to switch to a paid plan and returns to STUN-only mode.
- **Face-cam bandwidth multiplies in a 3-player mesh:** Each player uploads their stream directly to up to 2 peers. Keeping video resolution at `240–320px / 12–15 fps` keeps usage low, and turning off the camera drops bandwidth to only a few KB/sec (car state + optional audio).
- **No server-side accounts or race history:** Room codes, callsigns, car upgrades, best times, and relay estimates are stored only in each player's browser `localStorage`.
- **Browser audio autoplay:** On mobile Safari/Chrome, tap anywhere on the page or press Start Race if remote voice audio is initially muted by browser policy.
