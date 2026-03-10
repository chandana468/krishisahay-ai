district_advice = {
    "Adilabad": "Recommended crops: Cotton, Soya Bean, Red Gram. Advice: Ensure proper drainage for soya bean.",
    "Bhadradri Kothagudem": "Recommended crops: Paddy, Chilli, Cotton. Advice: High humidity favors chilli growth, watch for pests.",
    "Hyderabad": "Recommended crops: Urban farming - Leafy greens, Hydroponics. Advice: Focus on high-value niche crops.",
    "Jagtial": "Recommended crops: Turmeric, Mango, Paddy. Advice: Jagtial is famous for mangoes; ensure timely pruning.",
    "Jangaon": "Recommended crops: Cotton, Paddy, Maize. Advice: Monitor soil moisture regularly for cotton.",
    "Karimnagar": "Recommended crops: Paddy, Maize, Turmeric. Advice: Utilize the SRSP canal irrigation efficiently.",
    "Khammam": "Recommended crops: Chilli, Paddy, Cotton. Advice: Khammam is a hub for chilli; check for leaf curl viral disease.",
    "Mahabubabad": "Recommended crops: Chilli, Paddy, Cotton. Advice: Suitable for diverse crop cultivation.",
    "Mahbubnagar": "Recommended crops: Groundnut, Cotton, Castor. Advice: Drought-resistant varieties are preferred here.",
    "Medak": "Recommended crops: Paddy, Sugarcane, Maize. Advice: Good for sugarcane near industrial belts.",
    "Nalgonda": "Recommended crops: Paddy, Sweet Lime (Mosambi), Cotton. Advice: Famous for sweet lime; ensure balanced fertilization.",
    "Nizamabad": "Recommended crops: Sugarcane, Turmeric, Paddy. Advice: Turmeric requires organic-rich soil and good drainage.",
    "Rangareddy": "Recommended crops: Vegetables, Flowers, Maize. Advice: Focus on supply to Hyderabad markets.",
    "Warangal": "Recommended crops: Cotton, Chilli, Paddy. Advice: Historic cotton growing region; use BT seeds for better yield."
}

def get_advice(district_name):
    district_name = district_name.strip().title()
    return district_advice.get(district_name, "Advice not available for this district. Please check the spelling or try another district in Telangana.")
