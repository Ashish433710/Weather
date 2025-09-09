import { useEffect, useState } from "react";

export default function useGeolocation(fallback = { lat: 28.6139, lon: 77.209 }) {
  const [coords, setCoords] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        console.log(pos)
        setCoords({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        });
        setIsReady(true);
      },
      (error) => {
        console.log(error)
        setCoords(fallback);
        setIsReady(true);
      },
      { timeout: 5000 } // 5 second timeout
    );
  }, []);

  return { coords, isReady };
}