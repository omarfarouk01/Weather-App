let currentTemperatureCelsius = null;
async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();
        const loading = document.getElementById("loading");

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    try {
                loading.style.display = "block";
        // Find the city coordinates
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!geoResponse.ok) {
    throw new Error("City search failed");
}

const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
    alert("City not found!");
    return;
}

        const location = geoData.results[0];

        // Get weather information
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`
        );

        if (!weatherResponse.ok) {
    throw new Error("Weather data could not be retrieved");
}

const weatherData = await weatherResponse.json();

        const current = weatherData.current;
        currentTemperatureCelsius = current.temperature_2m;

        // Display weather information
        document.getElementById("cityName").textContent =
    location.name + ", " + location.country;
        document.getElementById("countryFlag").textContent =
    location.country_code
        ? " " + String.fromCodePoint(
            ...[...location.country_code.toUpperCase()].map(
                char => 127397 + char.charCodeAt(0)
            )
        )
        : "";

        document.getElementById("temperature").textContent =
            current.temperature_2m + "°C";

        document.getElementById("humidity").textContent =
            current.relative_humidity_2m;

        document.getElementById("wind").textContent =
            current.wind_speed_10m;

        document.getElementById("description").textContent =
            getDescription(current.weather_code);
        document.getElementById("weatherIcon").textContent =
    getWeatherIcon(current.weather_code);

        } catch (error) {
        alert("Something went wrong. Please try again.");
        } finally {
        loading.style.display = "none";
    }
}

function getDescription(code) {

    if (code === 0) return "Clear Sky";
    if (code <= 3) return "Partly Cloudy";
    if (code <= 48) return "Foggy";
    if (code <= 67) return "Rainy";
    if (code <= 77) return "Snowy";
    if (code <= 82) return "Rain Showers";
    if (code <= 99) return "Thunderstorm";

    return "Unknown Weather";
}
function getWeatherIcon(code) {

    if (code === 0) return "☀️";
    if (code <= 3) return "🌤️";
    if (code <= 48) return "🌫️";
    if (code <= 67) return "🌧️";
    if (code <= 77) return "❄️";
    if (code <= 82) return "🌦️";
    if (code <= 86) return "🌨️";
    if (code <= 99) return "⛈️";

    return "🌤️";
}
function changeUnit(unit) {

    if (currentTemperatureCelsius === null) {
        return;
    }

    let temperature;

    if (unit === "F") {
        temperature = (currentTemperatureCelsius * 9/5) + 32;
    } else {
        temperature = currentTemperatureCelsius;
    }

    document.getElementById("temperature").textContent =
        temperature.toFixed(1) + "°" + unit;
}
