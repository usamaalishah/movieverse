import { useState } from "react";
import { useMovies } from "../../context/MovieContext";

function MovieItem({ movie }) {

  // ✅ Local UI state (edit mode)
  // React Concept: useState (local state)
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(movie.title);

  // ✅ Global actions via Context
  // React Concept: useContext
  const { deleteMovie, updateMovie } = useMovies();

  const handleSave = () => {
    if (!title.trim()) return;

    updateMovie(movie.id, { title: title.trim() }); // global update
    setIsEditing(false);                 // exit edit mode
  };

  return (
    <li className="flex justify-between items-center mb-2">
      {isEditing ? (
        // ✏️ Edit mode
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-1 mr-2"
        />
      ) : (
        // 👁 View mode
        <span>{movie.title}</span>
      )}

      <div className="space-x-2">
        {isEditing ? (
          <button
            onClick={handleSave}
            className="bg-green-600 px-2 py-1 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-gray-600 px-2 py-1 rounded"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => deleteMovie(movie.id)}
          className="bg-gray-800 px-2 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default MovieItem;
