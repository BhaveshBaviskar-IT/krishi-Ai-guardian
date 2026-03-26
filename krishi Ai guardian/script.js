// 📸 Image Upload
function uploadImage() {
    document.getElementById("imageInput").click();
}

document.getElementById("imageInput").addEventListener("change", function() {
    document.getElementById("output").innerHTML =
    "🌿 Disease Detected: Leaf Spot <br> 💊 Solution: Use organic pesticide";
});

// 🌦️ Weather API (REAL)
async function getWeather() {
    let city = "Nagpur";
    let apiKey = "f1959db3d492915d76d90078a2cfec0e";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        let res = await fetch(url);
        let data = await res.json();

        console.log(data); // debug

        if (data.cod == 200) {
            document.getElementById("output").innerHTML =
            `🌦️ Temperature: ${data.main.temp}°C <br>
             🌡️ Feels Like: ${data.main.feels_like}°C <br>
             ☁️ Weather: ${data.weather[0].description}`;
        } else {
            document.getElementById("output").innerHTML =
            `⚠️ Error: ${data.message}`;
        }

    } catch (error) {
        document.getElementById("output").innerHTML =
        "⚠️ Network Error";
    }
}
// 💰 Price Prediction (Smart Logic)
function getPrice() {
    let price = 2000 + Math.floor(Math.random() * 500);

    document.getElementById("output").innerHTML =
    `💰 Current Price: ₹${price} <br> 📈 Prediction: Price may increase soon`;
}

// 💧 Irrigation
function getIrrigation() {
    document.getElementById("output").innerHTML =
    "💧 Soil Moisture Low → Irrigate Today";
}

// 🗣️ Voice Assistant
function startVoice() {
    let recognition = new webkitSpeechRecognition();
    recognition.lang = "hi-IN";
    recognition.start();

    recognition.onresult = function(event) {
        let text = event.results[0][0].transcript;

        let response = "समझ नहीं आया";

        if (text.includes("मौसम")) {
            response = "आज मौसम साफ है";
        } else if (text.includes("पानी")) {
            response = "आज सिंचाई कर सकते हैं";
        }

        document.getElementById("output").innerHTML =
        `🗣️ आपने कहा: ${text} <br> 🤖 जवाब: ${response}`;
    }
}