import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { stripeAPI } from "../../services/api";
import { useTheme } from "../../context/ThemeContext";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || "");

function CheckoutForm({ onSuccess, onError }) {
  const stripe = useStripe();
  const elements = useElements();
  const { theme } = useTheme();
  const [processing, setProcessing] = useState(false);
  const [clientSecret, setClientSecret] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!stripe || !elements) {
      const errorMsg = "Stripe is not loaded. Please refresh the page.";
      setError(errorMsg);
      onError(errorMsg);
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      const errorMsg = "Card element not found. Please refresh the page.";
      setError(errorMsg);
      onError(errorMsg);
      return;
    }

    setProcessing(true);

    try {
      let secretToUse = clientSecret;

      // Create payment intent if not already created
      if (!secretToUse) {
        try {
          const intentResponse = await stripeAPI.createPaymentIntent();
          secretToUse = intentResponse.data.data.client_secret;
          setClientSecret(secretToUse);
        } catch (intentError) {
          const errorMsg = intentError.response?.data?.message || "Failed to initialize payment. Please try again.";
          setError(errorMsg);
          onError(errorMsg);
          setProcessing(false);
          return;
        }
      }

      // Confirm payment with Stripe (this will validate the card)
      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(secretToUse, {
        payment_method: {
          card: cardElement,
        },
      });

      if (stripeError) {
        // Card validation failed or payment failed
        const errorMsg = stripeError.message || "Payment failed. Please check your card details.";
        setError(errorMsg);
        onError(errorMsg);
        setProcessing(false);
        return;
      }

      if (paymentIntent && paymentIntent.status === "succeeded") {
        // Payment succeeded, now confirm on backend and create order
        try {
          const confirmResponse = await stripeAPI.confirmPayment(paymentIntent.id);
          
          if (confirmResponse.data.success && confirmResponse.data.data) {
            // Success - don't set processing to false, let onSuccess handle it
            onSuccess(confirmResponse.data.data);
            // onSuccess will handle navigation, so we don't set processing to false here
          } else {
            throw new Error(confirmResponse.data.message || "Order creation failed");
          }
        } catch (backendError) {
          const errorMsg = backendError.response?.data?.message || backendError.message || "Payment succeeded but order creation failed. Please contact support.";
          setError(errorMsg);
          onError(errorMsg);
          setProcessing(false);
        }
      } else {
        const errorMsg = "Payment was not successful. Please try again.";
        setError(errorMsg);
        onError(errorMsg);
        setProcessing(false);
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || "Payment failed. Please try again.";
      setError(errorMsg);
      onError(errorMsg);
      setProcessing(false);
    }
  };

  const cardElementOptions = {
    style: {
      base: {
        color: theme === "dark" ? "#e5e7eb" : "#111827",
        fontFamily: '"Inter", system-ui, sans-serif',
        fontSize: "16px",
        "::placeholder": {
          color: theme === "dark" ? "#9ca3af" : "#6b7280",
        },
      },
      invalid: {
        color: "#ef4444",
      },
    },
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 px-4 py-3 rounded text-sm">
          {error}
        </div>
      )}
      <div className="p-4 border border-gray-300 dark:border-gray-600 rounded-md">
        <CardElement options={cardElementOptions} />
      </div>
      <button
        type="submit"
        disabled={!stripe || !elements || processing}
        className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-md font-medium transition disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {processing ? "Processing Payment..." : "Pay Now"}
      </button>
    </form>
  );
}

function StripeCheckout({ onSuccess, onError }) {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm onSuccess={onSuccess} onError={onError} />
    </Elements>
  );
}

export default StripeCheckout;

