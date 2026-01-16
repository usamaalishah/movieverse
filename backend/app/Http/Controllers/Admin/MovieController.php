<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Movie;
use Illuminate\Http\Request;

class MovieController extends Controller
{
    /**
     * Display a listing of the movies.
     */
    public function index()
    {
        // Optimized: Select only needed columns and eager load user
        $movies = Movie::with(['user:id,name,email'])
            ->select('id', 'user_id', 'title', 'poster', 'rating', 'created_at', 'updated_at')
            ->latest()
            ->paginate(15);

        return view('admin.movies.index', compact('movies'));
    }

    /**
     * Show the form for creating a new movie.
     */
    public function create()
    {
        return view('admin.movies.create');
    }

    /**
     * Store a newly created movie in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'poster' => ['required', 'url'],
            'rating' => ['nullable', 'numeric', 'min:0', 'max:5'],
        ]);

        Movie::create([
            'user_id' => auth()->id(),
            'title' => $validated['title'],
            'poster' => $validated['poster'],
            'rating' => $validated['rating'] ?? null,
        ]);

        return redirect()
            ->route('admin.movies.index')
            ->with('success', 'Movie created successfully.');
    }

    /**
     * Show the form for editing the specified movie.
     */
    public function edit(Movie $movie)
    {
        return view('admin.movies.edit', compact('movie'));
    }

    /**
     * Update the specified movie in storage.
     */
    public function update(Request $request, Movie $movie)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'poster' => ['required', 'url'],
            'rating' => ['nullable', 'numeric', 'min:0', 'max:5'],
        ]);

        $movie->update($validated);

        return redirect()
            ->route('admin.movies.index')
            ->with('success', 'Movie updated successfully.');
    }

    /**
     * Remove the specified movie from storage.
     */
    public function destroy(Movie $movie)
    {
        $movie->delete();

        return redirect()
            ->route('admin.movies.index')
            ->with('success', 'Movie deleted successfully.');
    }
}

