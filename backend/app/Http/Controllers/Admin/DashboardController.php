<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Movie;
use App\Models\Order;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    /**
     * Display the admin dashboard.
     */
    public function index()
    {
        // Optimized: Use single query with conditional aggregation instead of multiple queries
        $orderStats = Order::selectRaw('
            COUNT(*) as total_orders,
            SUM(CASE WHEN status = ? THEN 1 ELSE 0 END) as pending_orders
        ', ['pending'])
            ->first();

        $stats = [
            'total_users' => User::count(),
            'total_movies' => Movie::count(),
            'total_orders' => $orderStats->total_orders,
            'pending_orders' => $orderStats->pending_orders,
        ];

        return view('admin.dashboard', compact('stats'));
    }
}

