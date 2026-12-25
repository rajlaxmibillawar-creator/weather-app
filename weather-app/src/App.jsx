import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import WeatherCard from "./components/WeatherCard.jsx";
import { getWeather } from "./weatherApi.js";

export default function App() {
  const [search, setSearch] = useState({ city: "Pune" });
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Runs on first load and after every search
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    getWeather(search.city, controller.signal)
      .then((data) => {
        setWeather(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return; // a newer search replaced this one
        setWeather(null);
        setError(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [search]);

  return (
    <main className="min-h-screen bg-sky-100 px-4 py-10 text-slate-900">
      <div className="mx-auto max-w-md">
        <h1 className="mb-4 text-3xl font-bold">Weather</h1>
        <SearchBar onSearch={(city) => setSearch({ city })} />
        {loading && <p className="mt-6">Loading weather…</p>}
        {error && <p role="alert" className="mt-6 text-red-700">{error}</p>}
        {!loading && weather && <WeatherCard weather={weather} />}
      </div>
    </main>
  );
}
