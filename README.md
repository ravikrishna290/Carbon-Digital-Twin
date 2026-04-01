<div align="center">

# 🌍 CarbonTwin AI

### Urban CO₂ Digital Twin — Simulate. Predict. Optimize.

**Real-time carbon emission modeling, AI-driven mitigation strategies, and an interactive 3D simulation engine for urban planners.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Cesium](https://img.shields.io/badge/CesiumJS-3D_Twin-6CADDE?style=for-the-badge&logo=cesium&logoColor=white)](https://cesium.com)
[![Gemini AI](https://img.shields.io/badge/Gemini_Pro-AI_Engine-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev)
[![License](https://img.shields.io/badge/License-MIT-39ff14?style=for-the-badge)](LICENSE)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://carbontwinai.netlify.app/)

---

> **Hackathon Submission** · Smart City Track · Chennai Urban CO₂ Digital Twin v3.0.4

</div>

---

## 🎯 Problem Statement

Rapid urbanization has led to increased CO₂ emissions from transport, industry, and residential sectors, intensifying climate and air quality challenges.

**CarbonTwin AI** addresses this by providing:
- A **live digital twin** of an urban area (Chennai) that simulates CO₂ generation and atmospheric dispersion
- An **AI-powered intervention sandbox** where planners can test Roadside Capture Units, Vertical Gardens, and Biofilters
- **Predictive analytics** to quantify environmental impact before physical implementation

---

## ✨ Features

### 🗺️ Dual-Mode Urban Visualization
| Mode | Description |
|---|---|
| **2D Heatmap** | Real-time AQI color overlay on Google Maps (green → orange → red) |
| **2D Wind Flow** | Animated atmospheric streamlines showing pollutant drift |
| **2D Markers** | Pulsing hotspot beacons with click-to-inspect popups |
| **3D Digital Twin** | Google Photorealistic 3D Tiles via CesiumJS with heatmap overlay |

### 🧪 CO₂ Simulation Engine
- **Gaussian Plume Dispersion** — physics-based atmospheric propagation from each emission source
- **Multi-sector emission model** — Transport (40%), Industry (35%), Residential (25%)
- **Live wind integration** — OpenWeather API for real-time speed + direction
- **20 named emission hotspots** across Chennai with dynamic scoring

### 🌿 Intervention Sandbox
Drag-and-drop mitigation assets onto the live map and watch the AQI update in real-time:

| Intervention | CO₂ Reduction | Effect Radius |
|---|---|---|
| 💨 CO₂ Capture Unit | **−50% AQI** | 800m |
| 🫧 Algae Biofilter | **−35% AQI** | 600m |
| 🌿 Vertical Garden | **−20% AQI** | 500m |

### 🤖 Gemini AI Intelligence Layer
- **Root cause analysis** — identifies primary emission drivers
- **3-month risk forecast** — predicts pollution escalation patterns
- **Strategy generation** — prescriptive intervention recommendations
- **Official PDF report** — one-click exportable strategy document

### 📊 Real-Time Data Sources
| Source | Data | Refresh |
|---|---|---|
| OpenAQ / WAQI | PM2.5, NO₂, CO₂ AQI | Every 5 min |
| OpenWeather API | Wind speed + direction | Every 5 min |
| NASA MERRA-2 | Satellite reanalysis grid | Daily |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     CarbonTwin AI Platform                      │
├───────────────────┬─────────────────────┬───────────────────────┤
│   FRONTEND (React)│   ENGINE (TypeScript)│   EXTERNAL APIS       │
│                   │                     │                       │
│  ┌─────────────┐  │  ┌───────────────┐  │  • OpenAQ (AQI data)  │
│  │  Landing    │  │  │ gaussian-     │  │  • OpenWeather (Wind) │
│  │  About      │  │  │   Plume.ts    │  │  • Google Maps API    │
│  │  HowItWorks │  │  │               │  │  • Cesium Ion (3D)    │
│  │  Partners   │  │  │ co2Calculator │  │  • Gemini Pro (AI)    │
│  │  └──────┬───┘  │  │   .ts         │  │                       │
│         │         │  │               │  └───────────────────────┘
│  ┌──────▼──────┐  │  │ aiService.ts  │
│  │  Dashboard  │  │  │               │
│  │ ┌─────────┐ │  │  │ report-       │
│  │ │Left     │ │  │  │   Service.ts  │
│  │ │Panel    │ │  │  └───────────────┘
│  │ ├─────────┤ │
│  │ │Map Area │ │
│  │ │2D / 3D  │ │
│  │ ├─────────┤ │
│  │ │Right    │ │
│  │ │Panel    │ │
│  │ └─────────┘ │
│  └─────────────┘
└─────────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | React 19 + TypeScript | UI framework |
| **Plume Engine**| Gaussian Physics (TS) | Atmospheric dispersion |
| **3D Engine** | CesiumJS + Google 3D Tiles | Photorealistic city twin |
| **2D Maps** | Google Maps JS SDK v4 | Street-level map view |
| **AI** | Google Gemini (SDK) | Insights + strategy generation |
| **Animations** | Framer Motion | Premium UI transitions |
| **Charts** | Recharts | Analytics visualization |
| **PDF Reports**| jsPDF | Strategy document generation |
| **Styling** | Tailwind CSS | Utility-first design |
| **Real Data** | OpenAQ + OpenWeather | Live air quality + wind |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- Python 3.11+
- API keys for: Google Maps, Cesium Ion, Gemini Pro, OpenWeather

### 1. Clone the Repository

```bash
git clone https://github.com/ravikrishna290/Carbon-Digital-Twin.git
cd Carbon-Digital-Twin/carbon-twin
```

### 2. Frontend Setup

```bash
npm install
```

Create `.env` in the `carbon-twin/` root:

```env
VITE_GOOGLE_MAPS_KEY=your_google_maps_api_key
VITE_CESIUM_ION_TOKEN=your_cesium_ion_token
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_OPENWEATHER_KEY=your_openweather_api_key
```

Start the dev server:

```bash
npm run dev
# → http://localhost:5173
```

### 3. Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

Create `backend/.env`:

```env
GEMINI_API_KEY=your_gemini_api_key
OPENAQ_API_KEY=your_openaq_api_key   # optional, has fallback
```

Start the API server:

```bash
uvicorn main:app --reload --port 8000
# → http://localhost:8000/docs
```

---

## 🔌 Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | System health check |
| `GET` | `/api/air-quality` | Live AQI data for Chennai |
| `POST` | `/api/ai/insights` | Gemini AI root-cause + forecast |
| `POST` | `/api/plume/simulate` | Gaussian dispersion simulation |
| `POST` | `/api/report/generate` | Strategy report generation |

Full interactive docs: `http://localhost:8000/docs`

---

## 📱 Application Pages

| Page | Route | Description |
|---|---|---|
| **Landing** | `/` | Platform hero with live stats |
| **Dashboard** | `/dashboard` | Full 3-panel digital twin |
| **About Us** | Via nav | Team + mission |
| **How It Works** | Via nav | Tech explainer (3 layers) |
| **Partners** | Via nav | Vendor/NGO ecosystem |

---

## 🗂️ Project Structure

```
carbon-twin/
├── src/
│   ├── components/
│   │   ├── CarbonTwinLogo.tsx   ← SVG brand logo
│   │   ├── MapArea.tsx          ← 2D + 3D map engine
│   │   ├── LeftPanel.tsx        ← Neural Engine sidebar
│   │   ├── RightPanel.tsx       ← Intelligence Hub
│   │   ├── HotspotPopup.tsx     ← Emission zone details
│   │   └── Footer.tsx
│   ├── engines/
│   │   ├── gaussianPlume.ts     ← Atmospheric dispersion physics
│   │   ├── co2Calculator.ts     ← Multi-sector emission model
│   │   ├── heatmapRenderer.ts   ← Canvas heatmap rendering
│   │   └── windVizRenderer.ts   ← Wind streamline engine
│   ├── services/
│   │   ├── airQualityGrid.ts    ← OpenAQ + NASA data fetch
│   │   ├── aiService.ts         ← Gemini AI interface
│   │   └── dataService.ts       ← Data aggregation layer
│   └── pages/
│       ├── Landing.tsx
│       ├── Dashboard.tsx
│       ├── About.tsx
│       ├── HowItWorks.tsx
│       └── VendorDashboard.tsx
└── backend/
    ├── main.py                  ← FastAPI server
    ├── requirements.txt
    └── .env.example
```

---

## ✅ Requirements Coverage

| Problem Statement Requirement | Status |
|---|---|
| Digital twin of urban area | ✅ 2D Google Maps + 3D CesiumJS |
| CO₂ generation simulation (transport/industry/residential) | ✅ `co2Calculator.ts` |
| Atmospheric dispersion patterns | ✅ `gaussianPlume.ts` (Gaussian σ) |
| Roadside CO₂ Capture Units | ✅ Sandbox — −50% AQI |
| Vertical Gardens | ✅ Sandbox — −20% AQI |
| Biofilters | ✅ Sandbox — −35% AQI |
| Emission source modeling (20+ zones) | ✅ Named hotspots across Chennai |
| Pollution hotspot visualization | ✅ 4 map modes (heatmap/markers/wind/3D) |
| Predict mitigation impact | ✅ Live score ring + AI forecast |
| Simulation decision-support tool | ✅ Interactive drag-drop sandbox |
| Interactive dashboards | ✅ 3-panel dashboard + 4 pages |
| Urban planner digital testing workflow | ✅ Place → Simulate → Report |

---

## 🎨 Design System

- **Color palette:** Deep space dark (`#070810`) with cyan (`#00f3ff`) and emerald (`#39ff14`) accents
- **Typography:** Inter (UI) + JetBrains Mono (data values)
- **Animations:** Framer Motion spring physics
- **Theme:** Glassmorphic dark mode with neon glow effects

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

<div align="center">

**Built for Smart Cities · Powered by AI · Designed for Impact**

[🌐 Live Demo](https://carbontwinai.netlify.app/) · [📖 Backend API Docs](http://localhost:8000/docs) · [🐛 Report Issues](https://github.com/ravikrishna290/Carbon-Digital-Twin/issues)

</div>
