import SearchBar from "../search/SearchBar";
import { WiDaySunny } from "react-icons/wi";
import { useSelector, useDispatch } from "react-redux";
import { Switch } from "@headlessui/react";
import { toggleTemperatureUnit } from "../../features/ui/uiSlice";
import clsx from "clsx";

export default function Header() {
  const dispatch = useDispatch();
  const temperatureUnit = useSelector((state) => state.ui.temperatureUnit);
  const isCelsius = temperatureUnit === 'celsius';

  const handleToggle = () => {
    dispatch(toggleTemperatureUnit());
  };

  return (
    <header className="backdrop-blur-md bg-white/10 border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 md:py-4">
        {/* Mobile Layout */}
        <div className="flex flex-col gap-3 md:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <WiDaySunny className="text-3xl text-white/90" />
              <h1 className="text-xl font-bold text-white">Just Weather</h1>
            </div>
            
            {/* Temperature Toggle for Mobile */}
            <div className="flex items-center gap-1.5 bg-white/10 px-2 py-1 rounded-full">
              <span className={clsx(
                "text-xs font-medium transition-colors",
                isCelsius ? "text-white" : "text-white/50"
              )}>
                °C
              </span>
              <Switch
                checked={!isCelsius}
                onChange={handleToggle}
                className={clsx(
                  "relative inline-flex h-5 w-9 items-center rounded-full transition-colors",
                  isCelsius ? "bg-white/30" : "bg-white/40"
                )}
              >
                <span className="sr-only">Toggle temperature unit</span>
                <span
                  className={clsx(
                    "inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform shadow-sm",
                    isCelsius ? "translate-x-0.5" : "translate-x-5"
                  )}
                />
              </Switch>
              <span className={clsx(
                "text-xs font-medium transition-colors",
                !isCelsius ? "text-white" : "text-white/50"
              )}>
                °F
              </span>
            </div>
          </div>
          
          {/* Search Bar Full Width on Mobile */}
          <SearchBar />
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between">
          <div className="flex items-center gap-2">
            <WiDaySunny className="text-4xl text-white/90" />
            <h1 className="text-2xl font-bold text-white">Just Weather</h1>
          </div>
          
          <div className="flex-1 max-w-md mx-8">
            <SearchBar />
          </div>

          <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
            <span className={clsx(
              "text-sm font-medium transition-colors",
              isCelsius ? "text-white" : "text-white/50"
            )}>
              °C
            </span>
            <Switch
              checked={!isCelsius}
              onChange={handleToggle}
              className={clsx(
                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                isCelsius ? "bg-white/30" : "bg-white/40"
              )}
            >
              <span className="sr-only">Toggle temperature unit</span>
              <span
                className={clsx(
                  "inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm",
                  isCelsius ? "translate-x-1" : "translate-x-6"
                )}
              />
            </Switch>
            <span className={clsx(
              "text-sm font-medium transition-colors",
              !isCelsius ? "text-white" : "text-white/50"
            )}>
              °F
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
