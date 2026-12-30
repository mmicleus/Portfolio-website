# Flight Tracker

A full-stack web app for looking up any airport's flight schedule (arrivals and departures) and tracking flights on a live map. It has an Angular frontend and a FastAPI backend. The backend fetches flight and airport data from third-party APIs, validates it, transforms it and passes it to the frontend. The backend also serves the built Angular app, so the whole app runs from one address. There's also a demo mode that serves recorded data, so the app can run without API keys or calls to third-party APIs. 


**Live:** https://flight-tracking.fastapicloud.dev

## Features

- **Airport search:** find an airport by name or city. Recently viewed airports are remembered in the browser.
- **Arrivals and departures board** for the selected airport:
  - flight no , time, status;
  - airline logos;
  - pages of results;
  - automatic refresh every 3 minutes.
- **Flight details:** click a flight to open a panel with its full information.
- **Flight alerts:**  click a flight's bell button to receive on-screen alerts when a flight's status changes (e.g. delayed, cancelled, diverted, departs, is approaching or lands)
- **Live map tracking:** add flights to the map (Google Maps) and follow their positions, which refresh every minute. If there is no live position, the app shows an estimated one along the route.
- **LIVE / DEMO mode toggle:** LIVE mode (the default) uses real flight and airport data, fetched from third-party data providers. DEMO mode uses recorded data for Dublin, London Heathrow, Dubai and New York JFK airports, so it needs no API keys and calls to third-party APIs. Each visitor's choice is saved in their browser.

## How it works

```
Browser (Angular)  ──/api──▶  FastAPI backend  ──▶  AeroDataBox via RapidAPI      (schedules, airports)
                                    │          ──▶  API Ninjas via RapidAPI       (airline logos)
                                    │          ──▶  AirLabs                       (live positions)
                                    └── serves the built Angular app at /
```

- **Frontend** (`src/`): Angular 16 and Angular Material. It talks only to the backend, at `/api`, and never directly to the flight data providers. The map uses the Google Maps JavaScript API.
- **Backend** (`backend/`): FastAPI, httpx and Pydantic. It:
  - **keeps the API keys on the server:** the browser only ever calls `/api`, and provider keys are read from environment variables or `.env`, never sent to the frontend;
  - **validates requests before they use quota:** ICAO codes, date formats and time ranges (end after start, at most 12 hours) are checked first, and invalid input gets a `422` without calling a provider;
  - **validates provider responses with Pydantic:** each provider's JSON is parsed into typed models, and `response_model` on every endpoint sends the frontend only the fields it needs. Missing or malformed data becomes a clear error instead of a crash;
  - **caches airline logos** in memory, so each airline costs one lookup per server run
  - **reuses one HTTP client** for all provider calls, with a 10-second timeout and connection reuse;
  - **serves the built frontend** at `/`
- **Data mode:** the frontend saves the visitor's LIVE/DEMO choice in the browser and sends it with every API request as the `X-Data-Mode` header (`live` or `demo`).
  - The backend loads both data sources: `services/network.py` (real providers) and `services/demo.py` (recorded data). It picks one for each request.
  - Requests without the header are treated as live.
  - Switching modes reloads the page, so nothing from the previous mode is left in memory.

## Project layout

```
airport-app/
├── src/                           # Angular frontend
│   ├── app/
│   │   ├── landing-page/          # airport search, arrivals/departures board, flight details, alerts, LIVE/DEMO toggle
│   │   ├── map/                   # map page: tracked flights on Google Maps and their table
│   │   ├── about/                 # about page
│   │   ├── navbar/
│   │   ├── shared/                # alert, pagination and spinner components
│   │   └── services/              # API calls, data mode (saved choice + header), utilities
│   ├── environments/              # API address and Google Maps key (development and production)
│   └── main.ts                    # loads the Google Maps script, then starts Angular
├── backend/                       # FastAPI backend
│   ├── main.py                    # creates the app: HTTP client, CORS, frontend at /, API at /api
│   ├── config.py                  # settings from environment variables or .env
│   ├── models.py                  # pydantic models for provider data and API responses
│   ├── utility.py                 # input checks (date format, ICAO code, time range)
│   ├── routers/routes.py          # the /api endpoints and the live/demo choice
│   ├── services/
│   │   ├── network.py             # live mode: calls the providers
│   │   └── demo.py                # demo mode: answers from demo_data/
│   ├── demo_data/                 # recorded airports, schedules and airline logos
│   ├── scripts/record_demo_data.py  # records new demo data from the real APIs
│   └── dist/                      # the built Angular app (generated, see "Building and deploying")
├── angular.json
└── package.json
```

## Requirements

- Node.js 16 or 18 and npm (supported by Angular 16)
- Python 3.13 and [uv](https://docs.astral.sh/uv/)
- A **Google Maps JavaScript API** key, for the map page
- API keys, for live mode only:
  - a **RapidAPI** key subscribed to AeroDataBox and Airlines by API Ninjas;
  - an **AirLabs** key for live positions.

Without provider keys, the app still runs in DEMO mode.

## Settings

### Backend



| Setting | Purpose |
|---|---|
| `FLIGHTS_API_URL`, `AIRPORT_API_URL`, `AIRPORT_SUGGESTIONS_API_URL` | AeroDataBox endpoints (schedules, airport details, airport search) |
| `AIRLINES_API_URL` | Airlines by API Ninjas endpoint (airline logos) |
| `AIRLABS_API_URL` | AirLabs flight endpoint (live positions) |
| `RAPID_API_KEY` | One RapidAPI key, subscribed to AeroDataBox and Airlines by API Ninjas |
| `AIRLABS_API_KEY` | AirLabs key |
| `DEMO_MODE` | `false` (default): live by default, and visitors can switch to demo. `true`: demo only, and no API keys are needed |

- **Live mode:** the backend refuses to start if any API setting is missing, and lists the missing names.
- **Demo-only mode:** only `DEMO_MODE=true` is needed.
- **When settings are read:** once, at startup. Environment variables take precedence over `.env`. Restart the server after changing them.

### Frontend

The frontend has no provider keys. `src/environments/` holds two settings:

| File | `apiUrl` | Used by |
|---|---|---|
| `environment.ts` | `http://127.0.0.1:8000/api` | development
| `environment.prod.ts` | `/api` (same address as the page) | production 

Both files also hold `googleMapsApiKey`. `main.ts` uses it to load the Maps script before Angular starts.


## Running locally

Run the backend and the frontend in two terminals.

**1. Backend**, from `backend/`:

```sh
uv sync
uv run fastapi dev
```

- API: http://127.0.0.1:8000/api
- Interactive API documentation: http://127.0.0.1:8000/docs
- Built frontend, if `backend/dist/` exists: http://127.0.0.1:8000/

**2. Frontend**, from the project root, with live reload:

```sh
npm ci
npm start
```

Open http://localhost:4200.
- The backend allows this address through CORS.

## API

All endpoints are under `/api`, and each works in both live and demo mode.

| Endpoint | Returns | Provider |
|---|---|---|
| `GET /status` | `{"demo", "liveAvailable", "demoAvailable"}`: the mode this request was served in, and which modes the server offers | none |
| `GET /airports/{icao}/schedule?start=…&end=…` | Arrivals and departures between two local times (`YYYY-MM-DDTHH:MM`; end after start, at most 12 hours apart) | AeroDataBox |
| `GET /airports/suggestions?name=…` | Up to 8 airports matching 3–60 characters of text | AeroDataBox |
| `GET /airports/{icao}` | One airport's details | AeroDataBox |
| `GET /airlines/{name}/logo` | `{"logo_url": "…"}`, or `""` when there is no logo | Airlines by API Ninjas |
| `GET /flights/{flight number}` | The flight's live position, altitude, heading and route | AirLabs |

Send `X-Data-Mode: demo` to get demo data.

Error responses:
- **422:** invalid input, such as a malformed ICAO code or a time range over 12 hours
- **404:** unknown airport, or no schedule
- **429:** the provider's rate limit was reached
- **502:** provider error or unexpected data
- **504:** provider timeout

In live mode, airline logos are cached in memory, so each airline is looked up once per server run.

## Building and deploying

The backend serves the frontend from `backend/dist/` at `/`.
- Unknown page addresses fall back to `index.html`, so Angular pages work when reloaded.
- API routes always take priority.
- HTML is sent with `Cache-Control: no-cache`, so visitors get a new deployment straight away.

**1. Build the frontend** from the project root:

```sh
npx ng build --output-path backend/dist
```


`backend/dist/` is a snapshot of the frontend at build time. Rebuild it whenever the frontend changes, or the deployed site will show the old version.

**2. Set the backend settings** as FastAPI Cloud environment variables, in the dashboard or with `uv run fastapi cloud env set NAME`. `.env` is not uploaded.

**3. Deploy** from `backend/`:

```sh
uv run fastapi deploy
```

- After changing a setting, deploy again so the app restarts with it.
- Logs: `uv run fastapi cloud logs`.

## Demo data

`backend/demo_data/` holds a day's departures and arrivals schedule for each of these airports:
- Dublin (EIDW)
- London Heathrow (EGLL)
- Dubai (OMDB)
- New York JFK (KJFK)

In demo mode:
- the recorded day is shifted to the requested dates;
- flight statuses are worked out from the current time;
- live positions are simulated along each flight's route.

To record new data, run this from `backend/`:

```sh
uv run python scripts/record_demo_data.py --airports EIDW,EGLL,OMDB,KJFK
```

This uses real API quota: 3 AeroDataBox calls per airport, plus one logo lookup for each airline not already recorded. Re-running replaces the airports named and keeps the others. The backend loads demo data at startup, so restart it after recording.


