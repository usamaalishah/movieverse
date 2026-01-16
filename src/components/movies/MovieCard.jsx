import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

function MovieCard({ movie }) {
  const [imgError, setImgError] = useState(false);
  const [adding, setAdding] = useState(false);
  const { addToCart, isInCart } = useCart();
  const { user } = useAuth();

  const getRandomImage = () => {
    return `https://picsum.photos/300/450?random=${Date.now()}-${Math.random()}`;
  };

  const handleAddToCart = async () => {
    if (!user) return;
    setAdding(true);
    await addToCart(movie);
    setAdding(false);
  };

  return (
    <div className="w-56 flex-shrink-0 group">
      <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
        <img
          src={imgError ? getRandomImage() : (movie.poster || getRandomImage())}
          alt={movie.title}
          onError={() => setImgError(true)}
          className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Title Section */}
      <div className="mt-4 px-1">
        <h3 className="text-gray-900 dark:text-white font-bold text-lg leading-tight hover:text-gray-600 dark:hover:text-gray-300 transition">
          {movie.title}
        </h3>
        {movie.rating && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            ⭐ {parseFloat(movie.rating).toFixed(1)}
          </p>
        )}
        {user && (
          <button
            onClick={handleAddToCart}
            disabled={adding || isInCart(movie.id)}
            className={`mt-3 w-full px-4 py-2 rounded-md text-sm font-medium transition ${
              isInCart(movie.id)
                ? "bg-gray-400 cursor-not-allowed text-white"
                : "bg-red-600 hover:bg-red-700 text-white"
            }`}
          >
            {adding
              ? "Adding..."
              : isInCart(movie.id)
              ? "In Cart"
              : "Add to Cart"}
          </button>
        )}
      </div>
    </div>
  );
}

export default MovieCard;
