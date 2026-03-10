from fastapi import FastAPI, UploadFile, File, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
import uvicorn
import json
import os
import random
from pydantic import BaseModel
import os
from pydantic import BaseModel

# Internal imports
from ai_chat import get_ai_response
from location_advice import get_advice
from disease_model import predict_disease

app = FastAPI(title="KrishiSahay – AI Agricultural Assistant")

# Mount static files
app.mount("/static", StaticFiles(directory="static"), name="static")

# Setup templates
templates = Jinja2Templates(directory="templates")

@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})

@app.get("/ask")
async def ask_question(q: str):
    answer = get_ai_response(q)
    return {"question": q, "answer": answer}

@app.get("/district")
async def get_district_advice(name: str):
    advice = get_advice(name)
    return {"district": name, "advice": advice}

@app.post("/detect")
async def detect_crop_disease(file: UploadFile = File(...)):
    image_bytes = await file.read()
    prediction = predict_disease(image_bytes)
    return {"prediction": prediction}

@app.get("/price")
async def predict_price(crop: str, district: str):
    crop_prices = {
        "rice": 2200,
        "wheat": 2100,
        "cotton": 6500,
        "maize": 1800,
        "turmeric": 9000,
        "chilli": 12000,
        "groundnut": 7000
    }
    
    price = crop_prices.get(crop.lower(), "Price not available")
    if isinstance(price, int):
        price_str = f"₹{price} per quintal"
    else:
        price_str = price
        
    return {
        "crop": crop,
        "district": district,
        "price": price_str
    }

class Profile(BaseModel):
    name: str
    mobile: str
    district: str
    village: str
    crop: str
    land: str

@app.post("/save_profile")
async def save_profile(profile: Profile):
    with open("farmer_profiles.json", "w") as f:
        json.dump(profile.dict(), f)
    return {"message": "Profile saved successfully"}

@app.get("/profile")
async def get_profile():
    if os.path.exists("farmer_profiles.json"):
        with open("farmer_profiles.json", "r") as f:
            return json.load(f)
    return {}

@app.get("/weather")
async def get_weather(district: str):
    # Simulated weather data (since no API key was provided for OpenWeatherMap)
    temp = random.randint(25, 40)
    humidity = random.randint(40, 90)
    rain_prob = random.randint(0, 80)
    wind_speed = random.randint(5, 25)
    
    advice = "Weather is optimal for farming activities."
    if rain_prob > 50:
        advice = "Rain expected. Farmers should delay irrigation and protect harvested crops."
    elif temp > 35:
        advice = "High temperature expected. Ensure crops are properly irrigated."
        
    return {
        "district": district.title(),
        "temperature": f"{temp}°C",
        "humidity": f"{humidity}%",
        "rain_probability": f"{rain_prob}%",
        "wind_speed": f"{wind_speed} km/h",
        "advice": advice
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
