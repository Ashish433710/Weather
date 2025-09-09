// utils/weatherIcons.jsx
import {
  WiDaySunny,
  WiNightClear,
  WiDayCloudy,
  WiNightAltCloudy,
  WiCloudy,
  WiFog,
  WiSprinkle,
  WiRain,
  WiSnow,
  WiThunderstorm,
  WiSnowflakeCold,
  WiStrongWind,
  WiDust
} from "react-icons/wi";

export const weatherCodeToIcon = (code) => {
  const hour = new Date().getHours();
  const isNight = hour < 6 || hour > 20;

  const icons = {
    0: isNight ? <WiNightClear /> : <WiDaySunny />,
    1: isNight ? <WiNightAltCloudy /> : <WiDayCloudy />,
    2: <WiCloudy />,
    3: <WiCloudy />,
    45: <WiFog />,
    48: <WiFog />,
    51: <WiSprinkle />,
    53: <WiSprinkle />,
    55: <WiSprinkle />,
    61: <WiRain />,
    63: <WiRain />,
    65: <WiRain />,
    71: <WiSnow />,
    73: <WiSnow />,
    75: <WiSnow />,
    77: <WiSnowflakeCold />,
    80: <WiRain />,
    81: <WiRain />,
    82: <WiRain />,
    85: <WiSnow />,
    86: <WiSnow />,
    95: <WiThunderstorm />,
    96: <WiThunderstorm />,
    99: <WiThunderstorm />
  };

  return icons[code] || <WiDaySunny />;
};

export const weatherCodeToDescription = (code) => {
  const descriptions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Foggy",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Slight snow",
    73: "Moderate snow",
    75: "Heavy snow",
    77: "Snow grains",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Slight snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail"
  };

  return descriptions[code] || "Unknown";
};