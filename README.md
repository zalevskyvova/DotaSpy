# Dota 2 Spy

A real-time Dota 2 Spyfall web app for friends in voice chat. Create a private room, share the invite link, and deal rounds where every player receives the same Dota 2 item except one hidden Spy — along with a freshly shuffled speaking order.

**Live App:** [dotaspy-989dea310c4d.herokuapp.com](https://dotaspy-989dea310c4d.herokuapp.com/)

[![Live on Heroku](https://img.shields.io/badge/Live-Heroku-19191b?style=flat-square&logo=heroku&logoColor=white)](https://dotaspy-989dea310c4d.herokuapp.com/)
[![Python 3.12](https://img.shields.io/badge/Python-3.12-19191b?style=flat-square&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-WebSockets-19191b?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)

---

## How to Play

1. Open [Dota 2 Spy](https://dotaspy-989dea310c4d.herokuapp.com/), enter a nickname, and select **Create room**.
2. Click **Copy link** in the top bar and send the invite link (or 5-character room code) to your party.
3. Once at least 2 players have joined, the host clicks **Deal first round**.
4. Everyone except one randomly chosen **Spy** sees the same Dota 2 item (artwork, name, gold cost, and category). The Spy sees **No item assigned**.
5. Follow the numbered turn order (`01`, `02`, `03`...) in voice chat — give clues about the item without giving it away, while the Spy tries to blend in.

---

## Features

- **112 Dota 2 Items (Patch 7.42)** — complete pool of active combined shop items (including 7.42 additions like Bloodslinger, Caduceus, Ristul's Devotion, Sabatons of Mordiggian, Skypiercer, and Starforge) with official Steam CDN artwork, gold cost, and category metadata, avoiding repeats until the pool cycles.
- **Randomized Speaking Order** — every round assigns a shuffled turn index (`01`..`N`) to all connected players and highlights who speaks first.
- **Real-Time Sync + Polling Fallback** — WebSocket updates with keep-alive pings, automatic reconnect, and background HTTP state polling for reliability on mobile and fluctuating networks.
- **Card Privacy Cover** — one click toggles **Hide card / Show card** so nearby screens or streams do not leak your role.
- **Host & Lobby Controls** — automatic host handoff if the host disconnects, in-lobby nickname editing, room restoration by invite link, and player removal.
- **Bilingual Interface (`EN` / `UK`)** — English by default with an instant `EN / UK` switcher in the top bar saved in `localStorage`.

---

## Tech Stack

- **Backend:** Python 3.12, FastAPI, Uvicorn, Pydantic, WebSockets
- **Frontend:** Vanilla HTML5, CSS3, JavaScript (ES6+), IBM Plex Sans & JetBrains Mono, inline Lucide icons
- **Testing:** Pytest, HTTPX (`fastapi.testclient.TestClient`)
- **Hosting:** Heroku (`heroku-24` stack, single worker)

---

## Project Structure

```text
DotaSpy/
├── app.py              # FastAPI server, REST endpoints, WebSocket room hub, game state
├── items.py            # 112 combined Dota 2 shop items (Patch 7.42) with icon URLs & metadata
├── test_app.py         # Automated WebSocket and HTTP room tests
├── static/
│   ├── index.html      # Entry screen (with round preview) and active room UI
│   ├── style.css       # Dark graphite theme, responsive layout, component styles
│   └── app.js          # WebSocket/HTTP client, room state renderer, EN/UK i18n
├── Procfile            # Heroku single-worker Uvicorn process definition
├── .python-version     # Python runtime version (3.12)
└── requirements.txt    # Python dependencies
```

---

## Local Development

### 1. Clone the repository

```bash
git clone https://github.com/zalevskyvova/DotaSpy.git
cd DotaSpy
```

### 2. Create a virtual environment and install dependencies

```bash
python -m venv .venv
# Windows (PowerShell)
.\.venv\Scripts\Activate.ps1
# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
```

### 3. Run the server

```bash
uvicorn app:app --reload --host 127.0.0.1 --port 8000
```

Open `http://127.0.0.1:8000` in your browser.

### 4. Run tests

```bash
pytest
```

---

## Deployment on Heroku

Room state is stored in memory, so the app runs with a single Uvicorn worker (`--workers 1` in `Procfile` and `WEB_CONCURRENCY=1`).

```bash
heroku login
heroku git:remote -a dotaspy
heroku config:set WEB_CONCURRENCY=1 -a dotaspy
git push heroku main
```

Once deployed, the app is available at [https://dotaspy-989dea310c4d.herokuapp.com/](https://dotaspy-989dea310c4d.herokuapp.com/).
