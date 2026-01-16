<?php

namespace App\Http\View\Composers;

use App\Models\Order;
use Illuminate\View\View;

class AdminHeaderComposer
{
    /**
     * Bind data to the view.
     */
    public function compose(View $view): void
    {
        // Cache pending orders count for 5 minutes to avoid query on every page load
        $pendingOrdersCount = cache()->remember('admin_pending_orders_count', 300, function () {
            return Order::where('status', 'pending')->count();
        });

        $view->with('pendingOrdersCount', $pendingOrdersCount);
    }
}

