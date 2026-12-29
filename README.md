# ⚡ PROJECT AFTERBURN

> **🚀 Play Now:** **[https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/](https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/)**  
> 

---

**2042. No servers. No subscriptions. Just asphalt, neon, and afterburners.**

**PROJECT AFTERBURN** is a single-file 3D browser racing game built with Three.js — featuring a 5-sector story campaign, dynamic weather, drifting physics, a tunable garage, and **free 3-player peer-to-peer multiplayer** with live video chat.

> ✨ **Vibecoded** with AI-assisted iteration and lots of `Ctrl + F5` — shipped as a single static `index.html` with a strict **₹0 budget**.

---

## 🎮 What's Inside

- **5 Distinct Territories:** Golden sunset highways, desert sandstorms, rainy neon cities, stormy cliff passes, and an underground reactor facility.
- **3-Player P2P Multiplayer:** Host a room, share an invite link, and race head-to-head in real time.
- **Built-in Voice & Face Cam:** Direct browser-to-browser video & Web Audio processed voice (auto-enabled on entry, toggleable anytime during the race).
- **Arcade-Sim Driving:** Four-point suspension, surface-aware grip (asphalt, wet, sand, mud, gravel, water), tire marks, particles, drifting, and nitro.
- **Garage & Progression:** Custom paint, rim styles, performance upgrades, and local-storage save data.

---

## 🕹️ Controls

| Key | Action |
|-----|--------|
| `W / A / S / D` or `↑ ← ↓ →` | Drive & steer |
| `Space` | Handbrake / Drift |
| `Shift` | Nitro boost |
| `C` | Switch camera (Chase / Hood / Cockpit / Orbit) |
| `H` | Toggle headlights |
| `V` | Push-to-Talk *(when enabled)* |
| `R` | Reset car onto track |
| `M` | Mute / unmute audio |
| `Esc` | Pause menu |

*(Touch controls appear automatically on mobile screens.)*

---

## 💸 Zero-Budget Stack (₹0 Core Cost)

| Role | Service |
|------|---------|
| **Hosting** | GitHub Pages (free HTTPS) |
| **Rendering & Audio** | Three.js `0.160.0`, Canvas, Web Audio API |
| **Multiplayer & Media** | Native WebRTC + `getUserMedia()` (max 3-player mesh) |
| **Signaling** | Free PeerJS Cloud (`0.peerjs.com`, best-effort) |
| **Direct Connectivity** | Google Public STUN (`stun:stun.l.google.com:19302`) |
| **Optional Relay Fallback** | Metered OpenRelay *(optional free tier, currently advertised 20 GB/mo — not unlimited or guaranteed; strict networks may fail without TURN)* |

No backend, database, login, or paid APIs required. See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for setup details and optional local TURN configuration (`turn-config.example.js`).

---

## 🛠️ Run Locally


```bash
python -m http.server 8000
```

Open `http://localhost:8000` in two browser tabs to test multiplayer immediately.

---

*Built to be fast, free, and fun. See you at Sector 05. 🏁*
