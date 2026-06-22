async function fetchWeather() {

  const searchInput =
    document.getElementById("search").value.trim();

  const weatherDataSection =
    document.getElementById("weather-data");

  const apiKey = 'e58327c4bed2153525f94c403f850e1d';

  weatherDataSection.style.display = "flex";

  if (searchInput === "") {
    weatherDataSection.innerHTML = `
      <div class="error">
        <h2>Empty Input</h2>
        <p>Please enter a city name.</p>
      </div>
    `;
    return;
  }

  async function getLonAndLat() {

    const geocodeURL =
      `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(searchInput)}&limit=1&appid=${apiKey}`;

    const response = await fetch(geocodeURL);

    if (!response.ok) {
      throw new Error("Failed to fetch location.");
    }

    const data = await response.json();

    if (data.length === 0) {
      weatherDataSection.innerHTML = `
        <div class="error">
          <h2>City Not Found</h2>
          <p>Please try another city.</p>
        </div>
      `;
      return null;
    }

    return data[0];
  }

  async function getWeatherData(lat, lon) {

    const weatherURL =
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;

    const response = await fetch(weatherURL);

    if (!response.ok) {
      throw new Error("Failed to fetch weather.");
    }

    const data = await response.json();

    weatherDataSection.innerHTML = `
      <img
        src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"
        alt="${data.weather[0].description}"
      >

      <div class="weather-info">
        <h2>${data.name}</h2>

        <p>
          <strong>Temperature:</strong>
          ${Math.round(data.main.temp - 273.15)}°C
        </p>

        <p>
          <strong>Feels Like:</strong>
          ${Math.round(data.main.feels_like - 273.15)}°C
        </p>

        <p>
          <strong>Humidity:</strong>
          ${data.main.humidity}%
        </p>

        <p>
          <strong>Wind Speed:</strong>
          ${data.wind.speed} m/s
        </p>

        <p>
          <strong>Description:</strong>
          ${data.weather[0].description}
        </p>
      </div>
    `;
  }

  try {

    const geocodeData = await getLonAndLat();

    if (!geocodeData) return;

    document.getElementById("search").value = "";

    await getWeatherData(
      geocodeData.lat,
      geocodeData.lon
    );

  } catch (error) {

    weatherDataSection.innerHTML = `
      <div class="error">
        <h2>Error</h2>
        <p>${error.message}</p>
      </div>
    `;

    console.error(error);
  }
}