import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import StripeCheckout from "../components/payment/StripeCheckout";
import Navbar from "../components/layout/Navbar";

function Checkout() {
  const { cartItems, loading: cartLoading, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    // Only redirect if cart has finished loading AND is empty
    // Don't redirect while cart is still loading
    if (cartLoading === false && cartItems.length === 0) {
      navigate("/dashboard");
    }
  }, [user, cartItems, cartLoading, navigate]);

  if (cartLoading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
          <p className="text-gray-600 dark:text-gray-400">Loading your cart...</p>
        </div>
      </>
    );
  }

  if (cartItems.length === 0) {
    return null;
  }

  const totalAmount = cartItems.length * 9.99;

  const handlePaymentSuccess = async (order) => {
    try {
      setPaymentSuccess(true);
      setError(null);
      
      // Clear cart after successful payment
      await clearCart();
      
      // Navigate to order detail page
      setTimeout(() => {
        navigate(`/orders/${order.id}`, { replace: true });
      }, 1500);
    } catch (err) {
      console.error("Error handling payment success:", err);
      // Even if cart clearing fails, navigate to order page
      if (order?.id) {
        navigate(`/orders/${order.id}`, { replace: true });
      }
    }
  };

  const handlePaymentError = (errorMsg) => {
    setError(errorMsg);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-white dark:bg-gray-900 py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Checkout
          </h1>

          {paymentSuccess ? (
            <div className="bg-green-100 dark:bg-green-900 border border-green-400 dark:border-green-600 text-green-700 dark:text-green-300 px-4 py-3 rounded mb-4">
              Payment successful! Redirecting to order details...
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Payment Section */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Payment Details
                </h2>
                {error && (
                  <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 px-4 py-3 rounded mb-4">
                    {error}
                  </div>
                )}
                <StripeCheckout
                  onSuccess={handlePaymentSuccess}
                  onError={handlePaymentError}
                />
              </div>

              {/* Order Summary */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Order Summary
                </h2>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 space-y-4">
                  <div className="space-y-3">
                    {cartItems.map((movie) => (
                      <div
                        key={movie.id}
                        className="flex items-center space-x-4 border-b border-gray-200 dark:border-gray-700 pb-3"
                      >
                        <img
                          src={movie.poster || "https://picsum.photos/80/120"}
                          alt={movie.title}
                          className="w-16 h-24 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {movie.title}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            $9.99
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white">
                      <span>Total:</span>
                      <span>${totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Checkout;

