# GIRIDHAR — Flood Prediction Dashboard

A React and FastAPI demo dashboard for visualizing flood alerts and river locations in West Bengal.

## What it does

- Shows a Cesium map with river paths and alert locations.
- Displays flood alert cards and evacuation views.
- Provides a FastAPI backend for alerts, predictions, and related endpoints.
- Uses sample/mock data by default. It is not connected to live flood sensors or a production prediction model.

## Run on Windows

### 1. Start the backend

Open PowerShell in the `backend` folder and run:

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python main.py
```

The API runs at `http://localhost:8000`; interactive API docs are at `http://localhost:8000/docs`.

### 2. Start the frontend

Open a second PowerShell in the project root and run:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

The frontend expects the API at `http://localhost:8000/api` by default. Before running it, copy `.env.example` to `.env` and set your own Cesium Ion token in `VITE_CESIUM_ION_TOKEN`. The `.env` file is ignored by Git so local credentials are not published.
