import { useSelector } from "react-redux";
import { convertTemp } from "../../utils/temperatureHelpers";
import { 
  WiStrongWind, 
  WiHumidity, 
  WiBarometer,
  WiSunrise,
  WiSunset,
  WiThermometer,
  WiRaindrop,
  WiDust
} from "react-icons/wi";
import { format } from "date-fns";

function WeatherDetails() {
  const { current, daily } = useSelector((state) => state.weather);
  const temperatureUnit = useSelector((state) => state.ui.temperatureUnit);
  const isCelsius = temperatureUnit === 'celsius';

  if (!current || !daily) return null;

  const details = [
    {
      icon: <WiThermometer className="text-3xl" />,
      label: "Feels Like",
      value: `${convertTemp(current.temperature - 2, isCelsius)}${isCelsius ? '°C' : '°F'}`,
      color: "from-orange-400 to-red-400"
    },
    {
      icon: <WiStrongWind className="text-3xl" />,
      label: "Wind Speed",
      value: `${current.windspeed} km/h`,
      color: "from-blue-400 to-cyan-400"
    },
    {
      icon: <WiHumidity className="text-3xl" />,
      label: "Humidity",
      value: "84%",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <WiBarometer className="text-3xl" />,
      label: "Pressure",
      value: "1013 hPa",
      color: "from-purple-400 to-purple-600"
    },
    {
      icon: <WiSunrise className="text-3xl" />,
      label: "Sunrise",
      value: format(new Date(daily.sunrise[0]), "h:mm a"),
      color: "from-yellow-400 to-orange-400"
    },
    {
      icon: <WiSunset className="text-3xl" />,
      label: "Sunset",
      value: format(new Date(daily.sunset[0]), "h:mm a"),
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <WiRaindrop className="text-3xl" />,
      label: "Precipitation",
      value: `${daily.precipitation_sum[0]} mm`,
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: <WiDust className="text-3xl" />,
      label: "Visibility",
      value: "10 km",
      color: "from-gray-400 to-gray-600"
    }
  ];

  return (
    <div className="backdrop-blur-md bg-white/20 rounded-3xl p-6 border border-white/30 shadow-xl">
      <h3 className="text-xl font-semibold text-white mb-4">Weather Details</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {details.map((detail) => (
          <div
            key={detail.label}
            className="bg-white/10 rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 group"
          >
            <div className={`bg-gradient-to-br ${detail.color} p-2 rounded-xl w-fit text-white mb-2 group-hover:scale-110 transition-transform`}>
              {detail.icon}
            </div>
            <p className="text-white/60 text-sm">{detail.label}</p>
            <p className="text-white font-semibold text-lg">{detail.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeatherDetails;