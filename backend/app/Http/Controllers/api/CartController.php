<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Http\Resources\MovieResource;
use App\Models\Cart;
use App\Models\Movie;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CartController extends Controller
{
    use ApiResponse;

    /**
     * Get user's cart items
     */
    public function index(): JsonResponse
    {
        // Optimized: Use select to fetch only needed columns and eager load movie
        $cartItems = auth()->user()
            ->cartItems()
            ->with(['movie' => function ($query) {
                $query->select('id', 'title', 'poster', 'rating', 'user_id', 'created_at', 'updated_at');
            }])
            ->select('id', 'user_id', 'movie_id', 'created_at', 'updated_at')
            ->get();
        
        $movies = $cartItems->pluck('movie')->filter();

        return $this->successResponse(
            MovieResource::collection($movies),
            'Cart items retrieved successfully'
        );
    }

    /**
     * Add movie to cart
     */
    public function store(Request $request, $movieId): JsonResponse
    {
        try {
            $user = auth()->user();
            
            // Find the movie (optimized: select only needed columns)
            $movie = Movie::select('id', 'title', 'poster', 'rating', 'user_id', 'created_at', 'updated_at')
                ->findOrFail($movieId);

            // Check if movie already in cart (optimized: use exists() instead of first())
            $exists = Cart::where('user_id', $user->id)
                ->where('movie_id', $movie->id)
                ->exists();

            if ($exists) {
                return $this->errorResponse('Movie already in cart', [], 400);
            }

            // Add to cart
            Cart::create([
                'user_id' => $user->id,
                'movie_id' => $movie->id,
            ]);

            return $this->successResponse(
                new MovieResource($movie),
                'Movie added to cart successfully',
                201
            );
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return $this->errorResponse('Movie not found', [], 404);
        } catch (\Exception $e) {
            return $this->errorResponse('Failed to add movie to cart: ' . $e->getMessage(), [], 500);
        }
    }

    /**
     * Remove movie from cart
     */
    public function destroy($movieId): JsonResponse
    {
        try {
            // Optimized: Delete directly without fetching first
            $deleted = Cart::where('user_id', auth()->id())
                ->where('movie_id', $movieId)
                ->delete();

            if (!$deleted) {
                return $this->errorResponse('Movie not found in cart', [], 404);
            }

            return $this->successResponse(
                null,
                'Movie removed from cart successfully'
            );
        } catch (\Exception $e) {
            return $this->errorResponse('Failed to remove movie from cart: ' . $e->getMessage(), [], 500);
        }
    }

    /**
     * Clear entire cart
     */
    public function clear(): JsonResponse
    {
        auth()->user()->cartItems()->delete();

        return $this->successResponse(
            null,
            'Cart cleared successfully'
        );
    }
}