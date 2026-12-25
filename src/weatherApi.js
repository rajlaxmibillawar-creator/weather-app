// Free API from open-meteo.com, no API key needed
export async function getWeather(city, signal) {
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`,
    { signal }
  );
  if (!geoRes.ok) throw new Error("Could not search for the city. Try again.");

  const geo = await geoRes.json();
  if (!geo.results) throw new Error("City not found. Check the spelling.");

  const { latitude, longitude, name, country } = geo.results[0];

  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
      `&current=temperature_2m,apparent_temperature,,relative_humidity_2m,wind_speed_10m` +
      `&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`,
    { signal }
  );
  if (!res.ok) throw new Error("Could not load the weather. Try again.");

  const data = await res.json();
  return { name, country, current: data.current, daily: data.daily };
}
