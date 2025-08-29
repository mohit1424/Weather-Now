import React, { useState } from "react";
import "./Weather.css";
import searchlogo from "/src/assets/search.svg";
import cloudSun from "/src/assets/cloudSun.svg";
import windIcon from "/src/assets/wind.png";
import humidityIcon from "/src/assets/humidity.svg";
import weatherRain from "/src/assets/weatherRain.svg";
import sun from "/src/assets/sun.svg";

function WeatherSearch() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState({
    temperature: "--",
    windspeed: "--",
    humidity: "--",
  });
  const [cityName, setCityName] = useState("Search City");
  const [loading, setLoading] = useState(false);

  // cache to avoid duplicate fetch
  const [cache, setCache] = useState({});

  // Faster geocoding using Open-Meteo API
  const getCoordinates = async (cityName) => {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`
    );
    const data = await res.json();

    if (!data.results || data.results.length === 0) {
      throw new Error("City not found");
    }

    return {
      lat: data.results[0].latitude,
      lon: data.results[0].longitude,
      name: data.results[0].name,
    };
  };

  // Weather API
  const getWeather = async (lat, lon) => {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relative_humidity_2m&timezone=auto`;
    const res = await fetch(url);
    const data = await res.json();

    const currentHour = new Date().getHours();
    const humidity = data.hourly?.relative_humidity_2m?.[currentHour];

    return {
      temperature: data.current_weather.temperature,
      windspeed: data.current_weather.windspeed,
      humidity: humidity ?? "N/A",
    };
  };

  // Search
  const handleSearch = async () => {
    if (!city.trim()) {
      alert("Enter a city name");
      return;
    }

    const cityKey = city.toLowerCase();

    // If cached, use immediately
    if (cache[cityKey]) {
      setCityName(cache[cityKey].cityName);
      setWeather(cache[cityKey].weather);
      return;
    }

    setLoading(true);
    try {
      const coords = await getCoordinates(city);
      setCityName(coords.name);

      const weatherData = await getWeather(coords.lat, coords.lon);
      setWeather(weatherData);

      // Save to cache
      setCache((prev) => ({
        ...prev,
        [cityKey]: { cityName: coords.name, weather: weatherData },
      }));
    } catch (error) {
      console.error("Error:", error);
      alert("Unable to fetch weather.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="main">
        <div className="pre-main">
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            className="input"
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <img
            className="search-logo"
            src={searchlogo}
            alt="Search"
            onClick={handleSearch}
          />
        </div>

        {/* Weather card */}
        <div className="cloudSun-main">
          <img className="cloud-sun" src={cloudSun} alt="Weather Icon" />
        </div>
        <h2 className="heading1">
          {loading ? "Loading..." : `${weather.temperature} °C`}
        </h2>
        <p className="p1">{cityName}</p>

        <div className="show-weather">
          <div className="humidity1">
            <img className="humidity-image" src={humidityIcon} alt="Humidity" />
            <p>{loading ? "--" : `${weather.humidity} %`}</p>
            <p>Humidity</p>
          </div>

          <div className="wind1">
            <img className="wind-image" src={windIcon} alt="Wind" />
            <p>{loading ? "--" : `${weather.windspeed} km/h`}</p>
            <p>Wind Speed</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherSearch;




// import React, { useState } from "react";
// import "./Weather.css";
// import searchlogo from "/src/assets/search.svg";
// import cloudSun from "/src/assets/cloudSun.svg";
// import windIcon from "/src/assets/wind.png";
// import humidityIcon from "/src/assets/humidity.svg";
// import weatherRain from "/src/assets/weatherRain.svg";
// import sun from "/src/assets/sun.svg";

// // Weather code → Icon map
// const weatherIcons = {
//   0: sun, // Clear sky
//   1: cloudSun, // Mainly clear
//   2: cloudSun, // Partly cloudy
//   3: cloudSun, // Overcast
//   45: cloudSun, // Fog
//   48: cloudSun,
//   51: weatherRain, // Light drizzle
//   61: weatherRain, // Rain
//   63: weatherRain,
//   65: weatherRain,
//   80: weatherRain, // Showers
//   81: weatherRain,
//   82: weatherRain,
// };

// function WeatherSearch() {
//   const [city, setCity] = useState("");
//   const [weather, setWeather] = useState({
//     temperature: "--",
//     windspeed: "--",
//     humidity: "--",
//     weathercode: null,
//   });
//   const [cityName, setCityName] = useState("Search City");
//   const [loading, setLoading] = useState(false);
//   const [cache, setCache] = useState({});

//   // Geocoding
//   const getCoordinates = async (cityName) => {
//     const res = await fetch(
//       `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`
//     );
//     const data = await res.json();

//     if (!data.results || data.results.length === 0) {
//       throw new Error("City not found");
//     }

//     return {
//       lat: data.results[0].latitude,
//       lon: data.results[0].longitude,
//       name: data.results[0].name,
//     };
//   };

//   // Weather
//   const getWeather = async (lat, lon) => {
//     const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relative_humidity_2m&timezone=auto`;
//     const res = await fetch(url);
//     const data = await res.json();

//     const currentHour = new Date().getHours();
//     const humidity = data.hourly?.relative_humidity_2m?.[currentHour];

//     return {
//       temperature: data.current_weather.temperature,
//       windspeed: data.current_weather.windspeed,
//       humidity: humidity ?? "N/A",
//       weathercode: data.current_weather.weathercode,
//     };
//   };

//   // Search
//   const handleSearch = async () => {
//     if (!city.trim()) {
//       alert("Enter a city name");
//       return;
//     }

//     const cityKey = city.toLowerCase();

//     if (cache[cityKey]) {
//       setCityName(cache[cityKey].cityName);
//       setWeather(cache[cityKey].weather);
//       return;
//     }

//     setLoading(true);
//     try {
//       const coords = await getCoordinates(city);
//       setCityName(coords.name);

//       const weatherData = await getWeather(coords.lat, coords.lon);
//       setWeather(weatherData);

//       setCache((prev) => ({
//         ...prev,
//         [cityKey]: { cityName: coords.name, weather: weatherData },
//       }));
//     } catch (error) {
//       console.error("Error:", error);
//       alert("Unable to fetch weather.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Choose icon based on weathercode
//   const weatherIcon = weather.weathercode
//     ? weatherIcons[weather.weathercode] || cloudSun
//     : cloudSun;

//   return (
//     <div className="container">
//       <div className="main">
//         <div className="pre-main">
//           <input
//             type="text"
//             placeholder="Enter city"
//             value={city}
//             className="input"
//             onChange={(e) => setCity(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && handleSearch()}
//           />
//           <img
//             className="search-logo"
//             src={searchlogo}
//             alt="Search"
//             onClick={handleSearch}
//           />
//         </div>

//         {/* Weather card */}
//         <div className="cloudSun-main">
//           <img className="cloud-sun" src={weatherIcon} alt="Weather Icon" />
//         </div>
//         <h2 className="heading1">
//           {loading ? "Loading..." : `${weather.temperature} °C`}
//         </h2>
//         <p className="p1">{cityName}</p>

//         <div className="show-weather">
//           <div className="humidity1">
//             <img className="humidity-image" src={humidityIcon} alt="Humidity" />
//             <p>{loading ? "--" : `${weather.humidity} %`}</p>
//             <p>Humidity</p>
//           </div>

//           <div className="wind1">
//             <img className="wind-image" src={windIcon} alt="Wind" />
//             <p>{loading ? "--" : `${weather.windspeed} km/h`}</p>
//             <p>Wind Speed</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default WeatherSearch;




