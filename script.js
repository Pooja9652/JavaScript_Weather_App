// Buttons
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

// Event Listeners
searchBtn.addEventListener("click", searchWeather);
locationBtn.addEventListener("click", getLocationWeather);

// Search by city
function searchWeather() {
    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name");
    return;
    }

    getWeatherByCity(city);
}

// Get coordinates from city
async function getWeatherByCity(city) {
    showLoader();

    try {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
        const geoRes = await fetch(geoUrl);
        const geoData = await geoRes.json();

        if (!geoData.results) {
            hideLoader();
            document.getElementById("result").innerHTML = "❌ City not found";
            return;
        }

        const { latitude, longitude, name } = geoData.results[0];

        getWeatherByCoords(latitude, longitude, name);

    } catch (error) {
        hideLoader();
        console.log(error);
    }
}

// Get weather from current location
function getLocationWeather() {
    if (!navigator.geolocation) {
        alert("Geolocation not supported");
        return;
    }

    navigator.geolocation.getCurrentPosition(position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        getWeatherByCoords(lat, lon, "Your Location");
    });
}

// Get weather using lat & lon
async function getWeatherByCoords(lat, lon, locationName) {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

        const res = await fetch(url);
        const data = await res.json();

        hideLoader();

        const temp = data.current_weather.temperature;
        const wind = data.current_weather.windspeed;

        document.getElementById("result").innerHTML = `
            <h2>${locationName}</h2>
            <p>🌡️ Temperature: ${temp}°C</p>
            <p>💨 Wind Speed: ${wind} km/h</p>
        `;

    } catch (error) {
        hideLoader();
        console.log(error);
    }
}

// Loader functions
function showLoader() {
    document.getElementById("loader").style.display = "block";
}

function hideLoader() {
    document.getElementById("loader").style.display = "none";
}