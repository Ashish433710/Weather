import { useSelector, useDispatch } from "react-redux";
import { ClockIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { clearSearchHistory } from "../../features/location/locationSlice";
import { fetchWeather } from "../../features/weather/weatherSlice";
import { fetchLocation } from "../../features/location/locationSlice";

function SearchHistory() {
  const { searchHistory } = useSelector((state) => state.location);
  const dispatch = useDispatch();

  const handleCityClick = async (city) => {
    const action = await dispatch(fetchLocation(city));
    if (action.meta.requestStatus === "fulfilled") {
      const { latitude, longitude } = action.payload;
      dispatch(fetchWeather({ lat: latitude, lon: longitude }));
    }
  };

  const handleClear = () => {
    dispatch(clearSearchHistory());
  };

  if (searchHistory.length === 0) return null;

  return (
    <div className="backdrop-blur-md bg-white/20 rounded-3xl p-6 border border-white/30 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <ClockIcon className="w-5 h-5" />
          Recent Searches
        </h3>
        <button
          onClick={handleClear}
          className="text-white/60 hover:text-white transition-colors p-1"
        >
          <XMarkIcon className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-2">
        {searchHistory.map((city, index) => (
          <button
            key={`${city}-${index}`}
            onClick={() => handleCityClick(city)}
            className="w-full text-left px-4 py-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-200 text-white/90 hover:text-white"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchHistory;