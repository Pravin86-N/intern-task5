
const apiKey = "25ee74b3673010f6313a0898bc245f44";

const message = document.getElementById("message");
const weatherInfo = document.getElementById("weatherInfo");

async function searchWeather() {

    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name!";
        weatherInfo.style.display = "none";
        return;
    }

    getWeather(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
    );
}

// Get weather using API
async function getWeather(url) {

    message.textContent = "Loading weather...";
    weatherInfo.style.display = "none";

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found or API error!");
        }

        const data = await response.json();

        // Display weather information
        document.getElementById("cityName").textContent =
            data.name + ", " + data.sys.country;

        document.getElementById("temperature").textContent =
            Math.round(data.main.temp) + "°C";

        document.getElementById("description").textContent =
            data.weather[0].description;

        document.getElementById("humidity").textContent =
            data.main.humidity + "%";

        document.getElementById("wind").textContent =
            data.wind.speed + " m/s";

        document.getElementById("feels").textContent =
            Math.round(data.main.feels_like) + "°C";

        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        weatherInfo.style.display = "block";
        message.textContent = "Weather information updated!";

    } catch (error) {

        message.textContent = error.message;
        weatherInfo.style.display = "none";

    }
}

function getLocation() {

    if (!navigator.geolocation) {
        message.textContent = "Geolocation is not supported!";
        return;
    }

    message.textContent = "Getting your location...";

    navigator.geolocation.getCurrentPosition(

        function (position) {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            const url =
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

            getWeather(url);

        },

        function () {
            message.textContent =
                "Unable to get location. Please allow location access.";
        }

    );
}
