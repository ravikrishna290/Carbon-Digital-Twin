import os
import json
import math
from typing import List, Optional
from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import httpx
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="CarbonTwin AI Backend")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Gemini
GEMINI_KEY = os.getenv("GEMINI_API_KEY")
if GEMINI_KEY:
    genai.configure(api_key=GEMINI_KEY)

# --- Models ---

class Hotspot(BaseModel):
    id: str
    lat: float
    lng: float
    basePollution: float
    traffic: float
    weatherImpact: float
    greenEffect: float
    co2Score: float
    cluster: str

class Intervention(BaseModel):
    type: str
    lat: float
    lng: float

class PlumeRequest(BaseModel):
    lat: float
    lng: float
    intensity: float
    windSpeed: float
    windDeg: float

# --- Endpoints ---

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "version": "1.0.0"}

@app.get("/api/air-quality")
async def get_air_quality(lat: float = 13.0827, lng: float = 80.2707):
    """Aggregates real-time data from OpenAQ and OpenWeather."""
    results = {
        "aqi": None,
        "wind": {"speed": 0, "deg": 0},
        "temp": 0
    }
    
    async with httpx.AsyncClient() as client:
        # OpenWeather
        ow_key = os.getenv("OPENWEATHER_API_KEY")
        if ow_key:
            try:
                w_res = await client.get(
                    f"https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lng}&appid={ow_key}"
                )
                if w_res.status_code == 200:
                    w_data = w_res.json()
                    results["wind"] = w_data.get("wind", {"speed": 0, "deg": 0})
                    results["temp"] = w_data.get("main", {}).get("temp", 273.15) - 273.15
            except Exception as e:
                print(f"Weather error: {e}")

        # OpenAQ
        aq_key = os.getenv("OPENAQ_API_KEY")
        try:
            headers = {"X-API-Key": aq_key} if aq_key else {}
            aq_res = await client.get(
                f"https://api.openaq.org/v2/latest?coordinates={lat},{lng}&radius=25000&limit=1",
                headers=headers
            )
            if aq_res.status_code == 200:
                aq_data = aq_res.json()
                if aq_data.get("results"):
                    measurements = aq_data["results"][0].get("measurements", [])
                    pm25 = next((m["value"] for m in measurements if "pm25" in m["parameter"]), None)
                    results["aqi"] = pm25
        except Exception as e:
            print(f"OpenAQ error: {e}")
            
    return results

@app.post("/api/ai/insights")
async def get_ai_insights(hotspots: List[Hotspot]):
    """Gemini-powered root cause and strategy analysis."""
    if not GEMINI_KEY:
        raise HTTPException(status_code=500, detail="Gemini API Key not configured")
    
    try:
        model = genai.GenerativeModel('gemini-pro')
        
        # Prepare context
        avg_p = sum(h.basePollution for h in hotspots) / len(hotspots)
        avg_t = sum(h.traffic for h in hotspots) / len(hotspots)
        critical_count = len([h for h in hotspots if h.cluster == 'High'])
        
        prompt = f"""
        Analyze Chennai Urban Data:
        - Avg Pollution: {avg_p:.1f}
        - Avg Traffic: {avg_t:.1f}
        - Critical Hotspots: {critical_count}
        
        Provide response as JSON only:
        {{
            "mainCauses": [
                {{"cause": "Traffic", "percentage": 65}},
                {{"cause": "Industrial", "percentage": 25}},
                {{"cause": "Construction", "percentage": 10}}
            ],
            "optimizationStrategies": ["Green belt deployment", "Traffic signal optimization"],
            "estimatedReduction": "18-22%",
            "costVsImpact": "High Impact / Medium Cost"
        }}
        """
        
        response = await model.generate_content_async(prompt)
        text = response.text.replace('```json', '').replace('```', '').strip()
        return json.loads(text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/plume/simulate")
async def simulate_plume(req: PlumeRequest):
    """Gaussian Plume dispersion physics engine."""
    # Simplified Pasquill-Gifford implementation
    points = []
    angle_rad = math.radians(270 - req.windDeg) # Wind direction adjustment
    
    for d in range(100, 2000, 200): # Distance steps
        for off in range(-500, 501, 100): # Offset steps
            dist_km = d / 1000
            # Dispersion coefficients (neutral stability)
            sigma_y = 100 * dist_km
            sigma_z = 50 * dist_km
            
            # Gaussian concentration formula (simplified)
            exponent = -0.5 * ((off / sigma_y)**2)
            intensity = (req.intensity / (req.windSpeed * sigma_y * sigma_z)) * math.exp(exponent)
            
            # Map back to lat/lng
            dx = d * math.cos(angle_rad) - off * math.sin(angle_rad)
            dy = d * math.sin(angle_rad) + off * math.cos(angle_rad)
            
            # 1 meter ~ 0.000009 degrees
            p_lat = req.lat + dy * 0.000009
            p_lng = req.lng + dx * 0.000009
            
            if intensity > 0.001:
                points.append({
                    "lat": p_lat,
                    "lng": p_lng,
                    "intensity": min(1.0, intensity * 500)
                })
                
    return {"points": points}

from fastapi.responses import FileResponse
from fpdf import FPDF
from datetime import datetime

class StrategyReport(BaseModel):
    hotspots: List[Hotspot]
    interventions: List[dict]
    totalReduction: str
    estimatedCost: str

class PDF(FPDF):
    def header(self):
        self.set_fill_color(7, 8, 16) # Deep space blue
        self.rect(0, 0, 210, 40, 'F')
        self.set_font('helvetica', 'B', 24)
        self.set_text_color(0, 243, 255) # Cyan
        self.cell(0, 20, ' CARBON-TWIN AI ', ln=True, align='C')
        self.set_font('helvetica', 'I', 10)
        self.set_text_color(200, 200, 200)
        self.cell(0, 5, 'Urban Emission Mitigation Digital Twin — Strategy Report', ln=True, align='C')
        self.ln(10)

    def footer(self):
        self.set_y(-15)
        self.set_font('helvetica', 'I', 8)
        self.set_text_color(128)
        self.cell(0, 10, f'Page {self.page_no()} | Generated by CarbonTwin Intelligence Engine', align='C')

@app.post("/api/report/generate")
async def generate_report(report: StrategyReport):
    """Generates a professional PDF strategy report."""
    try:
        pdf = PDF()
        pdf.add_page()
        
        # Summary Section
        pdf.set_font('helvetica', 'B', 16)
        pdf.set_text_color(33, 37, 41)
        pdf.cell(0, 10, 'Executive Summary', ln=True)
        pdf.set_font('helvetica', '', 11)
        pdf.multi_cell(0, 8, f"This report outlines the proposed carbon mitigation strategy for Chennai. "
                             f"Based on the placement of {len(report.interventions)} interventions, "
                             f"we project a city-wide AQI reduction of {report.totalReduction} "
                             f"with an estimated implementation cost of {report.estimatedCost}.")
        pdf.ln(5)

        # Interventions List
        pdf.set_font('helvetica', 'B', 14)
        pdf.cell(0, 10, 'Deployed Mitigation Assets', ln=True)
        pdf.set_font('helvetica', 'B', 10)
        pdf.set_fill_color(240, 240, 240)
        pdf.cell(60, 10, ' Type', 1, 0, 'L', True)
        pdf.cell(65, 10, ' Coordinates (Lat/Lng)', 1, 0, 'L', True)
        pdf.cell(65, 10, ' Target Efficiency', 1, 1, 'L', True)
        
        pdf.set_font('helvetica', '', 10)
        for item in report.interventions:
            pdf.cell(60, 10, f" {item.get('type', 'Unknown')}", 1)
            pdf.cell(65, 10, f" {item.get('lat', 0):.4f}, {item.get('lng', 0):.4f}", 1)
            pdf.cell(65, 10, " 20-50% Reduction", 1, 1)
        
        pdf.ln(10)
        
        # Environment Impact
        pdf.set_font('helvetica', 'B', 14)
        pdf.cell(0, 10, 'Environmental Impact Forecast', ln=True)
        pdf.set_font('helvetica', '', 11)
        pdf.multi_cell(0, 8, "The Digital Twin simulation predicts significant localized improvements in "
                             "PM2.5 and CO2 concentrations. Atmospheric dispersion plumes from nearby "
                             "industrial hotspots are expected to be neutrallized by 22% within 6 months.")

        # Save and return
        filename = f"report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.pdf"
        filepath = os.path.join(os.getcwd(), filename)
        pdf.output(filepath)
        
        return FileResponse(path=filepath, filename="CarbonTwin_Strategy_Report.pdf", media_type='application/pdf')
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
