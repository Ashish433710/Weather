import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeather } from "./features/weather/weatherSlice";
import { setLocationData } from "./features/location/locationSlice";
import clsx from "clsx";

// Component Imports
import SearchHistory from "./components/search/SearchHistory";
import DailyForecast from "./components/weather/DailyForecast";
import CurrentWeather from "./components/weather/CurrentWeather";
import HourlyForecast from "./components/weather/HourlyForecast";
import WeatherDetails from "./components/weather/WeatherDetails";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

function App() {
  const dispatch = useDispatch();
  const { current } = useSelector((state) => state.weather);

  // Load New Delhi weather on mount
  useEffect(() => {
    const delhiCoords = { lat: 28.6139, lon: 77.209 };
    dispatch(fetchWeather(delhiCoords));

    // Also update location state with Delhi info
    dispatch(
      setLocationData({
        coordinates: delhiCoords,
        city: "New Delhi",
        country: "India",
      })
    );
  }, [dispatch]);

  // Dynamic gradient based on weather/time
  const getBackgroundGradient = () => {
    if (!current) return "from-blue-400 via-blue-500 to-blue-600";

    const hour = new Date().getHours();
    const isNight = hour < 6 || hour > 20;
    const weatherCode = current.weathercode;

    // Weather-specific gradients with day/night variants
    const gradients = {
      // Clear sky
      0: isNight
        ? "from-indigo-900 via-purple-900 to-pink-900"
        : "from-sky-400 via-cyan-400 to-blue-500",
      1: isNight
        ? "from-indigo-900 via-purple-900 to-blue-900"
        : "from-sky-300 via-blue-400 to-blue-500",

      // Cloudy
      2: isNight
        ? "from-slate-800 via-gray-800 to-slate-900"
        : "from-gray-400 via-blue-400 to-gray-500",
      3: isNight
        ? "from-slate-900 via-gray-900 to-zinc-900"
        : "from-gray-500 via-gray-600 to-slate-600",

      // Fog
      45: "from-gray-400 via-gray-500 to-gray-400",
      48: "from-slate-400 via-gray-500 to-slate-500",

      // Drizzle
      51: "from-slate-500 via-blue-600 to-gray-600",
      53: "from-slate-600 via-blue-700 to-gray-700",
      55: "from-slate-700 via-blue-800 to-gray-800",

      // Rain
      61: isNight
        ? "from-slate-800 via-blue-900 to-gray-900"
        : "from-gray-500 via-blue-600 to-slate-600",
      63: isNight
        ? "from-slate-900 via-blue-950 to-gray-950"
        : "from-gray-600 via-blue-700 to-slate-700",
      65: "from-gray-700 via-slate-800 to-gray-900",

      // Snow
      71: "from-gray-200 via-slate-300 to-blue-300",
      73: "from-gray-300 via-slate-400 to-blue-400",
      75: "from-gray-400 via-slate-500 to-blue-500",
      77: "from-slate-200 via-gray-300 to-blue-200",

      // Rain showers
      80: "from-blue-600 via-slate-700 to-gray-700",
      81: "from-blue-700 via-slate-800 to-gray-800",
      82: "from-slate-800 via-gray-900 to-slate-950",

      // Snow showers
      85: "from-blue-200 via-gray-300 to-slate-300",
      86: "from-blue-300 via-gray-400 to-slate-400",

      // Thunderstorm
      95: "from-purple-900 via-gray-900 to-slate-950",
      96: "from-purple-950 via-slate-950 to-gray-950",
      99: "from-slate-950 via-purple-950 to-black",
    };

    return gradients[weatherCode] || "from-blue-400 via-blue-500 to-blue-600";
  };

  return (
    <div
      className={clsx(
        "min-h-screen bg-gradient-to-br transition-all duration-1000",
        getBackgroundGradient()
      )}
    >
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 -top-48 -left-48 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute w-96 h-96 -bottom-48 -right-48 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Content - Always rendered */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <CurrentWeather />
              <HourlyForecast />
              <WeatherDetails />
            </div>
            <div className="space-y-6">
              <SearchHistory />
              <DailyForecast />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
