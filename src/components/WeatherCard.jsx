export default function WeatherCard({ weather }) {
  const { name, country, current, daily } = weather;

  return (
    <section className="mt-6 rounded-2xl bg-white p-6">
      <h2 className="text-xl font-semibold">{name}, {country}</h2>
      <p className="my-2 text-6xl font-bold">{Math.round(current.temperature_2m)}°C</p>
        <p className="text-slate-600">Feels like: {Math.round(current.apparent_temperature)}°C</p>
      <p className="text-slate-600">Humidity: {current.relative_humidity_2m}%</p>
      <p className="text-slate-600">Wind: {current.wind_speed_10m} km/h</p>

      <h3 className="mt-6 mb-2 font-semibold">5-day forecast</h3>
      <ul className="divide-y divide-slate-200">
        {daily.time.map((date, i) => (
          <li key={date} className="flex justify-between py-2">
            <span>
              {new Date(date + "T00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}
            </span>
            <span>
              {Math.round(daily.temperature_2m_min[i])}° to {Math.round(daily.temperature_2m_max[i])}°
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
