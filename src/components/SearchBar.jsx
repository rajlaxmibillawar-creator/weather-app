import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    if (text.trim()) onSearch(text.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a city"
        aria-label="City"
        className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2"
      />
      <button className="rounded-lg bg-sky-700 px-4 py-2 font-medium text-white hover:bg-sky-800">
        Search
      </button>
    </form>
  );
}
