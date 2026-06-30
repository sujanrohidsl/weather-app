
// ================================
// 1. HTML ELEMENTS
// ================================

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

const toggleMode = document.getElementById("toggleMode");


// ================================
// 2. API KEY
// ================================

const apiKey = "aee915d438fcd4ffe1318baada6ef660";


// ================================
// 3. GET WEATHER FUNCTION
// ================================

async function getWeather(city) {

    try {

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);
        const data = await response.json();

        console.log(data); // debug

        // Check if city is valid
        if (data.cod !== 200) {
            alert("City not found!");
            return;
        }

        // ================================
        // UPDATE UI TEXT
        // ================================

        cityName.innerText = data.name;
        temperature.innerText = Math.round(data.main.temp) + "°C";
        description.innerText = data.weather[0].description;
        humidity.innerText = data.main.humidity + "%";
        wind.innerText = data.wind.speed + " km/h";

        // ================================
        // WEATHER ICON
        // ================================

        const condition = data.weather[0].main.toLowerCase();

        if (condition === "clear") {
            weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/6974/6974833.png";
        }
        else if (condition === "clouds") {
            weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/414/414825.png";
        }
        else if (condition === "rain") {
            weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/3351/3351979.png";
        }
        else if (condition === "drizzle") {
            weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/3075/3075858.png";
        }
        else if (condition === "thunderstorm") {
            weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1146/1146860.png";
        }
        else {
            weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/6195/6195678.png";
        }

    } catch (error) {
        console.log("Error:", error);
        alert("Something went wrong. Please try again.");
    }
}


// ================================
// 4. SEARCH BUTTON EVENT
// ================================

searchBtn.addEventListener("click", function () {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    getWeather(city);

});


// ================================
// 5. DARK MODE TOGGLE
// ================================

toggleMode.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});