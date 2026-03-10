// AI Chatbot Function
function addMessage(text, sender) {
    const container = document.getElementById('chat-container');
    const bubble = document.createElement('div');
    bubble.classList.add('chat-bubble');

    const label = document.createElement('span');
    label.classList.add('message-label');

    if (sender === 'farmer') {
        bubble.classList.add('farmer-message');
        label.textContent = '👨‍🌾 Farmer';
    } else {
        bubble.classList.add('ai-message');
        label.textContent = '🤖 KrishiSahay AI';
    }

    const textNode = document.createElement('div');
    textNode.textContent = text;

    bubble.appendChild(label);
    bubble.appendChild(textNode);
    container.appendChild(bubble);

    container.scrollTop = container.scrollHeight;
}

async function ask() {
    const input = document.getElementById('chat-input');
    const question = input.value.trim();

    if (!question) return;

    addMessage(question, 'farmer');
    input.value = '';

    const container = document.getElementById('chat-container');
    const thinkingId = 'thinking-' + Date.now();
    const thinkingHTML = `<div id="${thinkingId}" class="chat-bubble ai-message" style="background-color: #f0f2f0; color: var(--text-color); align-self: flex-start; border-bottom-left-radius: 4px;"><span class="message-label">🤖 KrishiSahay AI</span><div>Thinking...</div></div>`;
    container.insertAdjacentHTML('beforeend', thinkingHTML);
    container.scrollTop = container.scrollHeight;

    try {
        const response = await fetch(`/ask?q=${encodeURIComponent(question)}`);
        const data = await response.json();

        document.getElementById(thinkingId).remove();
        addMessage(data.answer, 'ai');
    } catch (error) {
        if (document.getElementById(thinkingId)) document.getElementById(thinkingId).remove();
        addMessage("Error: Could not reach the AI expert.", 'ai');
    }
}

// Telugu Voice Input Function
function voice() {
    if (!('webkitSpeechRecognition' in window)) {
        alert("Speech recognition is not supported in this browser. Please use Chrome.");
        return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.lang = "te-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    const btn = document.querySelector('.btn-icon');
    const originalText = btn.textContent;
    btn.textContent = '🛑';
    btn.style.backgroundColor = 'red';

    recognition.start();

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        document.getElementById('chat-input').value = transcript;
        ask(); // Automatically send the question
    };

    recognition.onend = () => {
        btn.textContent = originalText;
        btn.style.backgroundColor = ''; // Reset style
    };

    recognition.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        alert("Error during voice recognition: " + event.error);
        btn.textContent = originalText;
        btn.style.backgroundColor = '';
    };
}

// District Advice Function
async function district() {
    const input = document.getElementById('district-input');
    const output = document.getElementById('district-output');
    const name = input.value.trim();

    if (!name) return;

    output.innerHTML = `<p class="placeholder-text">Fetching advice for ${name}...</p>`;

    try {
        const response = await fetch(`/district?name=${encodeURIComponent(name)}`);
        const data = await response.json();

        output.innerHTML = `<div class="advice-content">
                                <h3>Advice for ${data.district}</h3>
                                <p>${data.advice}</p>
                            </div>`;
    } catch (error) {
        output.innerHTML = `<p style="color:red">Error fetching district data.</p>`;
    }
}

// Crop Disease Detection Function
async function detect() {
    const fileInput = document.getElementById('image-upload');
    const output = document.getElementById('detect-output');
    const preview = document.getElementById('image-preview');

    if (fileInput.files.length === 0) {
        alert("Please select an image first.");
        return;
    }

    const file = fileInput.files[0];
    const formData = new FormData();
    formData.append('file', file);

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
        preview.innerHTML = `<p>Inspecting leaf:</p><img src="${e.target.result}" alt="Leaf Preview">`;
    };
    reader.readAsDataURL(file);

    output.innerHTML = `<p class="placeholder-text">Analyzing image... please wait.</p>`;

    try {
        const response = await fetch('/detect', {
            method: 'POST',
            body: formData
        });
        const data = await response.json();

        output.innerHTML = `<div class="prediction-result">
                                <h3>Detection Result</h3>
                                <p style="font-size: 1.2rem; font-weight: 600; color: #2e7d32;">
                                    Result: ${data.prediction}
                                </p>
                            </div>`;
    } catch (error) {
        output.innerHTML = `<p style="color:red">Error during detection.</p>`;
    }
}

// Crop Market Price Prediction Function
async function pricePredict() {
    const cropInput = document.getElementById('price-crop-input');
    const districtInput = document.getElementById('price-district-input');
    const output = document.getElementById('price-output');

    const crop = cropInput.value.trim();
    const district = districtInput.value.trim();

    if (!crop || !district) {
        alert("Please enter both crop name and district.");
        return;
    }

    output.innerHTML = `<p class="placeholder-text">Predicting price for ${crop} in ${district}...</p>`;

    try {
        const response = await fetch(`/price?crop=${encodeURIComponent(crop)}&district=${encodeURIComponent(district)}`);
        const data = await response.json();

        output.innerHTML = `<div class="prediction-result">
                                <h3>Price Prediction</h3>
                                <p><strong>Crop:</strong> ${data.crop}</p>
                                <p><strong>District:</strong> ${data.district}</p>
                                <p style="font-size: 1.2rem; font-weight: 600; color: #2e7d32;">
                                    Estimated Price: ${data.price}
                                </p>
                            </div>`;
    } catch (error) {
        output.innerHTML = `<p style="color:red">Error fetching price prediction.</p>`;
    }
}

// Allow Enter key to trigger search
document.getElementById('chat-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') ask();
});

document.getElementById('district-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') district();
});

document.getElementById('price-district-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') pricePredict();
});

document.getElementById('price-crop-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') pricePredict();
});

// Farmer Profile Dashboard
async function saveProfile() {
    const profile = {
        name: document.getElementById('profile-name').value.trim(),
        mobile: document.getElementById('profile-mobile').value.trim(),
        district: document.getElementById('profile-district').value.trim(),
        village: document.getElementById('profile-village').value.trim(),
        crop: document.getElementById('profile-crop').value.trim(),
        land: document.getElementById('profile-land').value.trim()
    };

    if (!profile.name || !profile.mobile) {
        alert("Please enter at least Name and Mobile Number.");
        return;
    }

    try {
        const response = await fetch('/save_profile', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(profile)
        });
        const data = await response.json();
        alert(data.message || "Profile saved successfully!");
    } catch (error) {
        alert("Error saving profile.");
    }
}

async function loadProfile() {
    const output = document.getElementById('profile-output');
    output.style.display = 'block';
    output.innerHTML = `<p class="placeholder-text">Loading profile...</p>`;

    try {
        const response = await fetch('/profile');
        if (response.headers.get("content-length") === "0" || !response.ok) {
            throw new Error("Empty response");
        }
        const data = await response.json();

        if (Object.keys(data).length === 0) {
            output.innerHTML = `<p class="placeholder-text">No profile found. Please save your profile first.</p>`;
            return;
        }

        output.innerHTML = `<div class="prediction-result" style="text-align: left;">
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>Mobile:</strong> ${data.mobile}</p>
            <p><strong>District:</strong> ${data.district}</p>
            <p><strong>Village:</strong> ${data.village}</p>
            <p><strong>Crop Type:</strong> ${data.crop}</p>
            <p><strong>Land Size:</strong> ${data.land}</p>
        </div>`;

        // Populate inputs
        document.getElementById('profile-name').value = data.name || '';
        document.getElementById('profile-mobile').value = data.mobile || '';
        document.getElementById('profile-district').value = data.district || '';
        document.getElementById('profile-village').value = data.village || '';
        document.getElementById('profile-crop').value = data.crop || '';
        document.getElementById('profile-land').value = data.land || '';

    } catch (error) {
        output.innerHTML = `<p style="color:red">Error loading profile. Check if a profile has been created.</p>`;
    }
}

// Weather Forecast Function
async function getWeather() {
    let district = document.getElementById("weatherDistrict").value.trim();
    const output = document.getElementById('weather-output');

    if (!district) {
        alert("Please enter a district name.");
        return;
    }

    output.style.display = 'block';
    output.innerHTML = `<p class="placeholder-text">Fetching weather forecast for ${district}...</p>`;

    try {
        const response = await fetch(`/weather?district=${encodeURIComponent(district)}`);
        const data = await response.json();

        output.innerHTML = `<div class="prediction-result" style="text-align: left;">
            <p><strong>District:</strong> ${data.district}</p>
            <p><strong>Temperature:</strong> ${data.temperature}</p>
            <p><strong>Humidity:</strong> ${data.humidity}</p>
            <p><strong>Rain Probability:</strong> ${data.rain_probability}</p>
            <p><strong>Wind Speed:</strong> ${data.wind_speed}</p>
            <div style="margin-top:10px; padding:10px; background:#e8f5e9; border-left:4px solid #4CAF50;">
                <strong>💡 Farming Advice:</strong> ${data.advice}
            </div>
        </div>`;
    } catch (error) {
        output.innerHTML = `<p style="color:red">Error fetching weather data.</p>`;
    }
}
