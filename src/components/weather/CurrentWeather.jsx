import { useSelector } from "react-redux";
import { weatherCodeToIcon, weatherCodeToDescription } from "../../utils/weatherIcons";
import { format } from "date-fns";
import { convertTemp, getTempUnit } from "../../utils/temperatureHelpers";
import { 
  WiStrongWind, 
  WiHumidity, 
  WiThermometer 
} from "react-icons/wi";
import { ArrowUpIcon, ArrowDownIcon } from "@heroicons/react/24/outline";

function CurrentWeather() {
  const { current, daily, loading, error } = useSelector((state) => state.weather);
  const { city, country, coordinates } = useSelector((state) => state.location);
  const temperatureUnit = useSelector((state) => state.ui.temperatureUnit);
  const isCelsius = temperatureUnit === 'celsius';

  if (loading) {
    return (
      <div className="backdrop-blur-md bg-white/20 rounded-3xl p-6 md:p-8 h-64 animate-pulse">
        <div className="h-8 w-32 bg-white/30 rounded-lg mb-4"></div>
        <div className="h-16 w-48 bg-white/30 rounded-lg mb-4"></div>
        <div className="h-6 w-40 bg-white/30 rounded-lg"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="backdrop-blur-md bg-red-500/20 rounded-3xl p-6 md:p-8 border border-red-500/30">
        <p className="text-white font-semibold flex items-center gap-2">
          <span className="text-2xl">⚠️</span>
          {error}
        </p>
      </div>
    );
  }

  if (!current) return null;

  const todayMax = daily?.temperature_2m_max?.[0];
  const todayMin = daily?.temperature_2m_min?.[0];

  return (
    <div className="backdrop-blur-md bg-white/20 rounded-3xl p-6 md:p-8 border border-white/30 shadow-2xl">
      {/* Location & Date */}
      <div className="flex flex-col md:flex-row md:justify-between gap-2 mb-6">
        <div>
          <h2 className="text-2xl md:text-4xl font-bold text-white">
            {city || "Current Location"}
          </h2>
          <p className="text-white/80 text-base md:text-lg">{country}</p>
          {coordinates?.lat && coordinates?.lon && (
            <p className="text-white/50 text-xs mt-1">
              {coordinates.lat.toFixed(4)}°, {coordinates.lon.toFixed(4)}°
            </p>
          )}
          <p className="text-white/60 text-xs md:text-sm mt-1">
            {format(new Date(), "EEEE, MMMM d, yyyy")}
          </p>
        </div>
        <div className="text-white/60 text-xs md:text-sm md:text-right">
          <p>Last updated</p>
          <p>{format(new Date(), "h:mm a")}</p>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="text-6xl text-white animate-float">
            {weatherCodeToIcon(current.weathercode)}
          </div>
          <div className="text-right">
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-light text-white">
                {convertTemp(current.temperature, isCelsius)}
              </span>
              <span className="text-2xl text-white/80">{getTempUnit(isCelsius)}</span>
            </div>
            <div className="flex items-center gap-2 justify-end text-white/70 text-sm">
              <ArrowUpIcon className="w-3 h-3" />
              <span>{convertTemp(todayMax, isCelsius)}°</span>
              <ArrowDownIcon className="w-3 h-3" />
              <span>{convertTemp(todayMin, isCelsius)}°</span>
            </div>
          </div>
        </div>
        
        <p className="text-lg text-white/90 mb-3">
          {weatherCodeToDescription(current.weathercode)}
        </p>
        
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-white/10 rounded-xl p-2">
            <WiThermometer className="text-xl mx-auto text-white/70" />
            <p className="text-xs text-white/60">Feels like</p>
            <p className="text-sm text-white font-semibold">
              {convertTemp(current.temperature - 2, isCelsius)}°
            </p>
          </div>
          <div className="bg-white/10 rounded-xl p-2">
            <WiStrongWind className="text-xl mx-auto text-white/70" />
            <p className="text-xs text-white/60">Wind</p>
            <p className="text-sm text-white font-semibold">{current.windspeed} km/h</p>
          </div>
          <div className="bg-white/10 rounded-xl p-2">
            <WiHumidity className="text-xl mx-auto text-white/70" />
            <p className="text-xs text-white/60">Humidity</p>
            <p className="text-sm text-white font-semibold">84%</p>
          </div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="text-8xl text-white animate-float">
            {weatherCodeToIcon(current.weathercode)}
          </div>
          
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-7xl font-light text-white">
                {convertTemp(current.temperature, isCelsius)}
              </span>
              <span className="text-3xl text-white/80">{getTempUnit(isCelsius)}</span>
            </div>
            <p className="text-xl text-white/90 mt-2">
              {weatherCodeToDescription(current.weathercode)}
            </p>
            <div className="flex items-center gap-4 mt-3 text-white/70">
              <span className="flex items-center gap-1">
                <WiThermometer className="text-xl" />
                Feels like {convertTemp(current.temperature - 2, isCelsius)}°
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-white/90">
            <ArrowUpIcon className="w-5 h-5" />
            <span className="text-lg">{convertTemp(todayMax, isCelsius)}°</span>
          </div>
          <div className="flex items-center gap-3 text-white/90">
            <ArrowDownIcon className="w-5 h-5" />
            <span className="text-lg">{convertTemp(todayMin, isCelsius)}°</span>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 text-white/80">
              <WiStrongWind className="text-2xl" />
              <span>{current.windspeed} km/h</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <WiHumidity className="text-2xl" />
              <span>84%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;