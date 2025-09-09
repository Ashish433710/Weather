export async function fetchLocationName(lat, lon) {
  const url = `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&language=en&count=1`;

  const res = await fetch(url);
  const data = await res.json();

  if (data && data.results && data.results.length > 0) {
    const place = data.results[0];
    return {
      city: place.name,
      country: place.country_code,
    };
  }

  return {
    city: "New Delhi",
    country: "IN",
  };
}
