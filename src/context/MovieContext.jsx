import { createContext, useContext, useState, useEffect } from "react";
import { movieAPI } from "../services/api";
import { useAuth } from "./AuthContext";

const MovieContext = createContext();

export function MovieProvider({ children }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  // Fetch movies when user logs in
  useEffect(() => {
    if (user) {
      fetchMovies();
    } else {
      setMovies([]);
    }
  }, [user]);

  // Fetch all movies
  const fetchMovies = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await movieAPI.getAll();
      setMovies(response.data.movies || []);
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to fetch movies';
      setError(errorMsg);
      console.error('Fetch movies error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add movie
  const addMovie = async (title, poster) => {
    setError(null);
    try {
      const response = await movieAPI.create(title, poster);
      setMovies(prev => [...prev, response.data.movie]);
      return { success: true, data: response.data.movie };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to add movie';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  // Update movie
  const updateMovie = async (id, updates) => {
    setError(null);
    try {
      const response = await movieAPI.update(id, updates.title, updates.poster);
      setMovies(prev =>
        prev.map(movie =>
          movie.id === id ? response.data.movie : movie
        )
      );
      return { success: true, data: response.data.movie };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to update movie';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  // Delete movie
  const deleteMovie = async (id) => {
    setError(null);
    try {
      await movieAPI.delete(id);
      setMovies(prev => prev.filter(movie => movie.id !== id));
      return { success: true };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to delete movie';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  return (
    <MovieContext.Provider
      value={{
        movies,
        addMovie,
        updateMovie,
        deleteMovie,
        loading,
        error,
        fetchMovies,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}

// Custom hook
export const useMovies = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovies must be used within MovieProvider');
  }
  return context;
};
