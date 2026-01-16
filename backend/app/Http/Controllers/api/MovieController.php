<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Movie;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class MovieController extends Controller
{
    /**
     * Display all movies for authenticated user
     */
    public function index()
    {
        // Optimized: Select only needed columns
        $movies = auth()->user()
            ->movies()
            ->select('id', 'user_id', 'title', 'poster', 'rating', 'created_at', 'updated_at')
            ->latest()
            ->get();
            
        return response()->json([
            'movies' => $movies,
        ], 200);
    }

    /**
     * Create a new movie
     */
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'title' => 'required|string|max:255',
                'poster' => 'nullable|url',
            ]);

            $movie = auth()->user()->movies()->create([
                'title' => $validated['title'],
                'poster' => $validated['poster'] ?? null,
            ]);

            return response()->json([
                'message' => 'Movie created successfully',
                'movie' => $movie,
            ], 201);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $e->errors(),
            ], 422);
        }
    }

    /**
     * Display a specific movie
     */
    public function show(Movie $movie)
    {
        if ($movie->user_id !== auth()->id()) {
            return response()->json([
                'message' => 'Unauthorized',
            ], 403);
        }

        return response()->json([
            'movie' => $movie,
        ], 200);
    }

    /**
     * Update a specific movie
     */
    public function update(Request $request, Movie $movie)
    {
        if ($movie->user_id !== auth()->id()) {
            return response()->json([
                'message' => 'Unauthorized',
            ], 403);
        }

        try {
            $validated = $request->validate([
                'title' => 'required|string|max:255',
                'poster' => 'nullable|url',
            ]);

            $movie->update([
                'title' => $validated['title'],
                'poster' => $validated['poster'] ?? $movie->poster,
            ]);

            return response()->json([
                'message' => 'Movie updated successfully',
                'movie' => $movie,
            ], 200);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $e->errors(),
            ], 422);
        }
    }

    /**
     * Delete a specific movie
     */
    public function destroy(Movie $movie)
    {
        if ($movie->user_id !== auth()->id()) {
            return response()->json([
                'message' => 'Unauthorized',
            ], 403);
        }

        $movie->delete();

        return response()->json([
            'message' => 'Movie deleted successfully',
        ], 200);
    }
}
