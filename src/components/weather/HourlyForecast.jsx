import { useSelector } from "react-redux";
import { format } from "date-fns";
import { weatherCodeToIcon } from "../../utils/weatherIcons";
import { convertTemp } from "../../utils/temperatureHelpers";
import { WiRaindrop } from "react-icons/wi";
import clsx from "clsx";

function HourlyForecast() {
  const { hourly, loading } = useSelector((state) => state.weather);
  const temperatureUnit = useSelector((state) => state.ui.temperatureUnit);
  const isCelsius = temperatureUnit === 'celsius';

  if (loading || !hourly?.time) return null;

  // Get next 24 hours
  const next24Hours = hourly.time.slice(0, 24).map((time, index) => ({
    time,
    temp: hourly.temperature_2m[index],
    weatherCode: hourly.weathercode[index],
    precipitation: hourly.precipitation[index],
  }));

  return (
    <div className="backdrop-blur-md bg-white/20 rounded-3xl p-6 border border-white/30 shadow-xl">
      <h3 className="text-xl font-semibold text-white mb-4">Hourly Forecast</h3>
      
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {next24Hours.map((hour, index) => (
          <div
            key={hour.time}
            className={clsx(
              "flex flex-col items-center min-w-[80px] p-3 rounded-xl transition-all",
              index === 0 
                ? "bg-white/20 border border-white/30" 
                : "hover:bg-white/10"
            )}
          >
            <p className="text-white/80 text-sm">
              {index === 0 ? "Now" : format(new Date(hour.time), "h a")}
            </p>
            <div className="text-3xl text-white my-2">
              {weatherCodeToIcon(hour.weatherCode)}
            </div>
            <p className="text-white font-semibold">
              {convertTemp(hour.temp, isCelsius)}°
            </p>
            {hour.precipitation > 0 && (
              <div className="flex items-center gap-1 mt-1">
                <WiRaindrop className="text-blue-300 text-sm" />
                <span className="text-xs text-blue-300">
                  {hour.precipitation}%
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default HourlyForecast;