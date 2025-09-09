import { useSelector } from "react-redux";
import { format } from "date-fns";
import { weatherCodeToIcon } from "../../utils/weatherIcons";
import { convertTemp } from "../../utils/temperatureHelpers";
import { WiRaindrop } from "react-icons/wi";
import clsx from "clsx";

function DailyForecast() {
  const { daily, loading, error } = useSelector((state) => state.weather);
  const temperatureUnit = useSelector((state) => state.ui.temperatureUnit);
  const isCelsius = temperatureUnit === 'celsius';

  if (loading) {
    return (
      <div className="backdrop-blur-md bg-white/20 rounded-3xl p-4 md:p-6 animate-pulse">
        <div className="h-6 w-32 bg-white/30 rounded mb-4"></div>
        <div className="space-y-3">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="h-14 md:h-16 bg-white/30 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !daily?.time) return null;

  return (
    <div className="backdrop-blur-md bg-white/20 rounded-3xl p-4 md:p-6 border border-white/30 shadow-xl">
      <h3 className="text-lg md:text-xl font-semibold text-white mb-4">7-Day Forecast</h3>

      <div className="space-y-2 md:space-y-3">
        {daily.time.map((date, index) => {
          const isToday = index === 0;
          return (
            <div
              key={date}
              className={clsx(
                "flex items-center justify-between p-2.5 md:p-3 rounded-xl md:rounded-2xl transition-all duration-300",
                isToday 
                  ? "bg-white/20 border border-white/30" 
                  : "hover:bg-white/10"
              )}
            >
              <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
                <div className="text-2xl md:text-3xl text-white flex-shrink-0">
                  {weatherCodeToIcon(daily.weathercode[index])}
                </div>
                <div className="min-w-0">
                  <p className="text-white font-medium text-sm md:text-base truncate">
                    {isToday ? "Today" : format(new Date(date), "EEE")}
                  </p>
                  <p className="text-white/60 text-xs md:text-sm">
                    {format(new Date(date), "MMM d")}
                  </p>
                </div>
              </div>

              {daily.precipitation_sum[index] > 0 && (
                <div className="flex items-center gap-0.5 md:gap-1 mx-2 md:mx-4 flex-shrink-0">
                  <WiRaindrop className="text-blue-300 text-sm md:text-base" />
                  <span className="text-blue-300 text-xs md:text-sm">
                    {Math.round(daily.precipitation_sum[index])}mm
                  </span>
                </div>
              )}

              <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
                <span className="text-white/60 text-sm md:text-base">
                  {convertTemp(daily.temperature_2m_min[index], isCelsius)}°
                </span>
                <div className="w-12 md:w-16 h-1.5 md:h-2 bg-white/20 rounded-full overflow-hidden hidden sm:block">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-400 to-orange-400 rounded-full"
                    style={{
                      width: `${((daily.temperature_2m_max[index] - daily.temperature_2m_min[index]) / 20) * 100}%`
                    }}
                  ></div>
                </div>
                <span className="text-white font-semibold text-sm md:text-base">
                  {convertTemp(daily.temperature_2m_max[index], isCelsius)}°
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DailyForecast;