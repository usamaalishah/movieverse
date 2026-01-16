<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;

class OrderController extends Controller
{
    use ApiResponse;

    /**
     * Get user's orders
     */
    public function index(): JsonResponse
    {
        // Optimized: Select only needed columns and eager load relationships
        $orders = Order::where('user_id', auth()->id())
            ->with([
                'items:id,order_id,movie_id',
                'items.movie:id,title,poster,rating'
            ])
            ->select('id', 'user_id', 'total', 'status', 'payment_status', 'created_at', 'updated_at')
            ->latest()
            ->get();

        return $this->successResponse($orders, 'Orders retrieved successfully');
    }

    /**
     * Get single order details
     */
    public function show(Order $order): JsonResponse
    {
        // Ensure user can only view their own orders
        if ($order->user_id !== auth()->id()) {
            return $this->errorResponse('Unauthorized', [], 403);
        }

        // Optimized: Eager load with specific columns
        $order->load([
            'items:id,order_id,movie_id',
            'items.movie:id,title,poster,rating',
            'user:id,name,email'
        ]);

        return $this->successResponse($order, 'Order retrieved successfully');
    }
}

