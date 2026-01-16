<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\AdminAuthController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\MovieController as AdminMovieController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\OrderController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::get('/', function () {
    return view('welcome');
});

// Admin authentication & dashboard routes
Route::prefix('admin')->group(function () {
    // Admin login routes (accessible to everyone, but controller will handle redirects)
    Route::get('login', [AdminAuthController::class, 'showLoginForm'])->name('admin.login');
    Route::post('login', [AdminAuthController::class, 'login'])->name('admin.login.submit');

    // Admin-only routes (require authentication AND admin role)
    Route::middleware(['auth', 'admin'])->group(function () {
        Route::get('/', [DashboardController::class, 'index'])->name('admin.dashboard');
        Route::post('logout', [AdminAuthController::class, 'logout'])->name('admin.logout');

        // Movie management (CRUD) for admin panel
        Route::resource('movies', AdminMovieController::class)
            ->except(['show'])
            ->names([
                'index' => 'admin.movies.index',
                'create' => 'admin.movies.create',
                'store' => 'admin.movies.store',
                'edit' => 'admin.movies.edit',
                'update' => 'admin.movies.update',
                'destroy' => 'admin.movies.destroy',
            ]);
        // User management (CRUD) for admin panel
        Route::resource('users', UserController::class)
            ->except(['show'])
            ->names([
                'index' => 'admin.users.index',
                'create' => 'admin.users.create',
                'store' => 'admin.users.store',
                'edit' => 'admin.users.edit',
                'update' => 'admin.users.update',
                'destroy' => 'admin.users.destroy',
            ]);

        // Order management for admin panel
        Route::get('orders', [OrderController::class, 'index'])->name('admin.orders.index');
        Route::get('orders/{order}', [OrderController::class, 'show'])->name('admin.orders.show');
        Route::get('orders/{order}/invoice', [OrderController::class, 'downloadInvoice'])->name('admin.orders.invoice');
        Route::post('orders/{order}/status', [OrderController::class, 'updateStatus'])->name('admin.orders.updateStatus');
        Route::delete('orders/{order}', [OrderController::class, 'destroy'])->name('admin.orders.destroy');
    });
});


