import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import ThemeToggle from "../common/ThemeToggle";
import CartSidebar from "../cart/CartSidebar";

function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [cartOpen, setCartOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <nav className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-6 py-4 flex justify-between items-center shadow-md dark:shadow-lg border-b border-gray-200 dark:border-gray-700 transition-colors">
        <h1 className="text-xl font-bold text-red-600">
          {import.meta.env.VITE_APP_NAME || "MovieVerse"}
        </h1>

        <div className="flex items-center space-x-4">
          <ThemeToggle />

          {user && (
            <>
              <button
                onClick={() => navigate("/orders")}
                className="text-sm hover:text-red-600 transition"
              >
                Orders
              </button>
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <span className="text-sm">{user.email}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
      {cartOpen && <CartSidebar onClose={() => setCartOpen(false)} />}
    </>
  );
}

export default Navbar;
