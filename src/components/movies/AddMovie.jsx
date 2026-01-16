import { useState } from "react";
import { useMovies } from "../../context/MovieContext";

function AddMovie() {
  const [title, setTitle] = useState("");
  const [poster, setPoster] = useState("");
  const [error, setError] = useState("");
  const { addMovie, loading } = useMovies();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validate
    if (!title.trim()) {
      setError("Please enter a movie title");
      return;
    }

    const result = await addMovie(title.trim(), poster.trim());

    if (result.success) {
      setTitle("");
      setPoster("");
    } else {
      setError(result.error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded">
          {error}
        </div>
      )}

      <input
        type="text"
        placeholder="Movie title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={loading}
        className="w-full bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition disabled:opacity-50"
      />
      <input
        type="text"
        placeholder="Poster image URL (optional)"
        value={poster}
        onChange={(e) => setPoster(e.target.value)}
        disabled={loading}
        className="w-full bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition duration-200 transform hover:scale-105 disabled:opacity-50"
      >
        {loading ? "Adding..." : "+ Add Movie"}
      </button>
    </form>
  );
}

export default AddMovie;
