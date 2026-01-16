import MovieItem from "./MovieItem";

function MovieList({ movies }) {

  // React Concept: Conditional rendering
  if (movies.length === 0) {
    return <p className="text-gray-500">No movies found 🎬</p>;
  }

  return (
    <ul>
      {movies.map(movie => (
        // React Concept: lists + keys
        <MovieItem key={movie.id} movie={movie} />
      ))}
    </ul>
  );
}

export default MovieList;
