// App.js
import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  const apiKey = "91fe32c76ed075e085be7a5058b6024e"; // 🔑 Replace with your key

  // Fetch weather and forecast
  const fetchWeather = async () => {
    try {
      const weatherResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
      );

      const forecastResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
      );

      setWeather(weatherResponse.data);

      // Take next 4 time slots from forecast
      const next4 = forecastResponse.data.list.slice(0, 4);
      setForecast(next4);
    } catch (error) {
      alert("City not found!");
      setWeather(null);
      setForecast([]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  // Map OpenWeather icon codes to URL
  const getWeatherIcon = (icon) =>
    `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <div className="app">
      <div className="weather-card">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button onClick={fetchWeather}>🔍</button>
        </div>

        {weather && (
          <>
            <h2>{weather.name}</h2>
            <div className="main-weather">
              <img
                src={getWeatherIcon(weather.weather[0].icon)}
                alt="icon"
              />
              <div className="temp">{Math.round(weather.main.temp)}°C</div>
            </div>
            <div className="desc">{weather.weather[0].description}</div>

            <div className="forecast">
              {forecast.map((item, index) => (
                <div key={index} className="forecast-item">
                  <div>{item.dt_txt.split(" ")[1].slice(0, 5)}</div>
                  <img
                    src={getWeatherIcon(item.weather[0].icon)}
                    alt="icon"
                    style={{ width: "40px" }}
                  />
                  <div>{Math.round(item.main.temp)}°C</div>
                </div>
              ))}
            </div>

            <div className="details">
              <div>Humidity: {weather.main.humidity}%</div>
              <div>Wind: {weather.wind.speed} m/s</div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
