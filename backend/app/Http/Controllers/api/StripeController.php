<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Order;
use App\Models\OrderItem;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Stripe\Stripe;
use Stripe\PaymentIntent;

class StripeController extends Controller
{
    use ApiResponse;

    public function __construct()
    {
        Stripe::setApiKey(env('STRIPE_SECRET_KEY'));
    }

    /**
     * Create a Stripe payment intent
     */
    public function createPaymentIntent(Request $request): JsonResponse
    {
        $user = auth()->user();
        
        // Optimized: Count cart items without loading all data
        $cartCount = $user->cartItems()->count();
        
        if ($cartCount === 0) {
            return $this->errorResponse('Cart is empty', [], 400);
        }

        // Calculate total amount (assuming $9.99 per movie)
        $totalAmount = $cartCount * 9.99;
        $amountInCents = (int)($totalAmount * 100);

        try {
            $paymentIntent = PaymentIntent::create([
                'amount' => $amountInCents,
                'currency' => 'usd',
                'metadata' => [
                    'user_id' => $user->id,
                ],
            ]);

            return $this->successResponse([
                'client_secret' => $paymentIntent->client_secret,
                'amount' => $totalAmount,
            ], 'Payment intent created successfully');
        } catch (\Exception $e) {
            return $this->errorResponse('Failed to create payment intent: ' . $e->getMessage(), [], 500);
        }
    }

    /**
     * Confirm payment and create order
     */
    public function confirmPayment(Request $request): JsonResponse
    {
        $request->validate([
            'payment_intent_id' => 'required|string',
        ]);

        $user = auth()->user();
        
        // Optimized: Load cart items with only needed columns
        $cartItems = $user->cartItems()
            ->select('id', 'user_id', 'movie_id')
            ->get();

        if ($cartItems->isEmpty()) {
            return $this->errorResponse('Cart is empty', [], 400);
        }

        try {
            // Retrieve payment intent from Stripe
            $paymentIntent = PaymentIntent::retrieve($request->payment_intent_id);

            // Check if payment was successful
            if ($paymentIntent->status !== 'succeeded') {
                return $this->errorResponse('Payment not completed', [], 400);
            }

            DB::beginTransaction();

            // Calculate total amount
            $totalAmount = $cartItems->count() * 9.99;

            // Create order
            $order = Order::create([
                'user_id' => $user->id,
                'total' => $totalAmount,
                'status' => 'pending',
                'payment_status' => 'succeeded',
                'stripe_payment_intent_id' => $paymentIntent->id,
                'stripe_customer_id' => $paymentIntent->customer ?? null,
            ]);

            // Create order items (optimized: bulk insert instead of loop)
            // Note: order_items table doesn't have quantity/price columns
            $orderItems = $cartItems->map(function ($cartItem) use ($order) {
                return [
                    'order_id' => $order->id,
                    'movie_id' => $cartItem->movie_id,
                    'created_at' => now(),
                    'updated_at' => now(),
                ];
            })->toArray();
            
            OrderItem::insert($orderItems);

            // Clear cart
            $user->cartItems()->delete();

            DB::commit();

            // Clear admin pending orders cache since new order was created
            cache()->forget('admin_pending_orders_count');

            // Optimized: Eager load with specific columns
            $order->load([
                'items:id,order_id,movie_id',
                'items.movie:id,title,poster,rating',
                'user:id,name,email'
            ]);

            return $this->successResponse($order, 'Payment confirmed and order created successfully');
        } catch (\Exception $e) {
            DB::rollBack();
            return $this->errorResponse('Payment confirmation failed: ' . $e->getMessage(), [], 500);
        }
    }
}

