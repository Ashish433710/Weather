// components/search/SearchBar.jsx
import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { MapPinIcon } from "@heroicons/react/24/solid";
import {
  fetchLocation,
  addSearchHistory,
} from "../../features/location/locationSlice";
import { fetchWeather } from "../../features/weather/weatherSlice";
import clsx from "clsx";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const dispatch = useDispatch();
  const { loading, error } = useSelector((s) => s.location);
  const inputRef = useRef(null);

  // Keyboard shortcut handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Check for Cmd+K on Mac or Ctrl+K on Windows/Linux
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault(); // Prevent default browser behavior
        inputRef.current?.focus();
        inputRef.current?.select(); // Optional: select all text when focused
      }
      
      // Optional: Add Escape key to blur the input
      if (e.key === 'Escape' && document.activeElement === inputRef.current) {
        inputRef.current?.blur();
      }
    };

    // Add event listener
    document.addEventListener('keydown', handleKeyDown);

    // Cleanup
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const action = await dispatch(fetchLocation(query.trim()));
    if (action.meta.requestStatus === "fulfilled") {
      const { latitude, longitude, city } = action.payload;
      dispatch(fetchWeather({ lat: latitude, lon: longitude }));
      dispatch(addSearchHistory(city));
      setQuery("");
      setIsFocused(false);
      inputRef.current?.blur(); // Blur input after successful search
    }
  };

  const clearSearch = () => {
    setQuery("");
    inputRef.current?.focus(); // Keep focus after clearing
  };

  return (
    <form onSubmit={onSubmit} className="relative">
      <div className={clsx(
        "flex items-center gap-2 backdrop-blur-md rounded-2xl transition-all duration-300",
        isFocused 
          ? "bg-white/30 shadow-lg" 
          : "bg-white/20"
      )}>
        <MagnifyingGlassIcon className="w-5 h-5 text-white/70 ml-4" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search city..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          className="w-full px-2 py-3 bg-transparent text-white placeholder-white/60 focus:outline-none"
        />
        
        {/* Keyboard shortcut hint - shown when not focused */}
        {!isFocused && !query && (
          <div className="hidden md:flex items-center gap-1 mr-3">
            <kbd className="px-1.5 py-0.5 text-xs font-semibold text-white/60 bg-white/10 rounded">
              {navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'}
            </kbd>
            <kbd className="px-1.5 py-0.5 text-xs font-semibold text-white/60 bg-white/10 rounded">
              K
            </kbd>
          </div>
        )}
        
        {query && (
          <button
            type="button"
            onClick={clearSearch}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors mr-2"
          >
            <XMarkIcon className="w-4 h-4 text-white/70" />
          </button>
        )}
        
        <button
          type="submit"
          disabled={loading}
          className={clsx(
            "px-4 py-2 mr-2 rounded-xl font-medium transition-all",
            loading 
              ? "bg-white/20 text-white/50" 
              : "bg-white/30 hover:bg-white/40 text-white"
          )}
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
          ) : (
            "Search"
          )}
        </button>
      </div>
      
      {error && (
        <div className="absolute top-full mt-2 w-full bg-red-500/90 backdrop-blur-md text-white text-sm p-2 rounded-lg">
          {error}
        </div>
      )}
    </form>
  );
}