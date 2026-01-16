<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserIsAdmin
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Allow access to login routes without role check
        if ($request->is('admin/login') || $request->routeIs('admin.login') || $request->routeIs('admin.login.submit')) {
            return $next($request);
        }

        // Check if user is authenticated
        // Note: 'auth' middleware should have already checked this, but double-check for safety
        if (!auth()->check()) {
            return redirect()->route('admin.login')
                ->with('error', 'Please login to access the admin panel.');
        }

        // Check if user is an admin (role = 1)
        if (!auth()->user()->isAdmin()) {
            // Logout the non-admin user and redirect to login
            auth()->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();
            
            return redirect()->route('admin.login')
                ->with('error', 'Unauthorized! Only administrators can access this panel.');
        }

        return $next($request);
    }
}
