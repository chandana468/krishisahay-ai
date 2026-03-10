# Heavy imports moved inside functions for lazy loading
import json
import os

chatbot = None

def load_chatbot():
    global chatbot
    if chatbot is not None:
        return chatbot
    
    try:
        from transformers import pipeline
        chatbot = pipeline("text2text-generation", model="google/flan-t5-small")
        return chatbot
    except Exception as e:
        print(f"Error loading AI model: {e}")
        return None

def get_ai_response(question):
    bot = load_chatbot()
    if not bot:
        return "I'm sorry, the AI expert is currently resting. Please try again later."
    
    profile_info = ""
    if os.path.exists("farmer_profiles.json"):
        try:
            with open("farmer_profiles.json", "r") as f:
                profile = json.load(f)
                if profile:
                    profile_info = f"Farmer profile: District = {profile.get('district', '')}, Crop = {profile.get('crop', '')}. "
        except Exception:
            pass

    # Prompt engineering to make it sound like an expert
    prompt = f"As an agricultural expert, answer this farmer's question: {profile_info}{question}"
    
    try:
        response = bot(prompt, max_length=150, num_return_sequences=1)
        return response[0]['generated_text']
    except Exception as e:
        return f"Error generating response: {str(e)}"
