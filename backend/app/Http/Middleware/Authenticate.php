<?php

namespace App\Http\Middleware;

use Illuminate\Auth\Middleware\Authenticate as Middleware;
use Illuminate\Http\Request;

class Authenticate extends Middleware
{
    /**
     * Get the path the user should be redirected to when they are not authenticated.
     */
    protected function redirectTo(Request $request): ?string
    {
        // If it's an admin route, redirect to admin login
        if ($request->is('admin/*')) {
            return route('admin.login');
        }

        // For API routes, return null (no redirect)
        if ($request->expectsJson()) {
            return null;
        }

        // Default redirect (for other web routes)
        return route('admin.login');
    }
}
