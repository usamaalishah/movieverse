import { useState } from "react";

function MovieSearch({ onSearch }) {

  // ✅ useState → search text ka local state
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);        // UI update
    onSearch(value);        // parent ko notify
  };

  return (
    <div className="mb-8">
      <input
        type="text"
        placeholder="🔍 Search movies..."
        value={query}
        onChange={handleChange}
        className="w-full bg-gray-800 border border-gray-700 text-white px-6 py-3 rounded-xl focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-lg transition"
      />
    </div>
  );
}

export default MovieSearch;
