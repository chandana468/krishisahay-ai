# KrishiSahay – AI Agricultural Assistant

A full-stack AI web application to help farmers with Q&A, crop disease detection, and location-based advice.

## Installation

```bash
pip install fastapi uvicorn transformers torch tensorflow pillow jinja2 python-multipart
```

Note: `python-multipart` is required for file uploads in FastAPI.

## Run Application

```bash
uvicorn main:app --reload
```

The website will be available at: [http://127.0.0.1:8000](http://127.0.0.1:8000)

## Features

1.  **AI Agriculture Chatbot**: Ask any farming-related question.
2.  **Telugu Voice Input**: Microphone button for hands-free query in Telugu.
3.  **Crop Disease Detection**: Upload leaf images to identify diseases (Healthy, Leaf Blight, Brown Spot, Powdery Mildew).
4.  **Location Based Farming Advice**: Recommended crops for all Telangana districts.

## Project Structure

```
krishisahay_ai/
├── main.py
├── ai_chat.py
├── location_advice.py
├── disease_model.py
├── models/
│   └── crop_disease_model.h5
├── static/
│   ├── style.css
│   └── script.js
└── templates/
    └── index.html
```
