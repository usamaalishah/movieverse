import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import MovieSearch from "../components/movies/MovieSearch";
import { useMovies } from "../context/MovieContext";
import MovieCarousel from "../components/movies/MovieCarousel";


function Dashboard() {
  const { movies } = useMovies();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
        <div className="p-8 max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            🎬 MovieVerse
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Discover and watch your favorite movies</p>

          <MovieSearch onSearch={setSearchQuery} />

          <MovieCarousel movies={filteredMovies} />
        </div>
      </div>
    </>
  );
}

export default Dashboard;
