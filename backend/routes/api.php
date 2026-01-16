<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\api\AuthController;
use App\Http\Controllers\api\MovieController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Public Auth Routes
Route::post('/signup', [AuthController::class, 'signup']);
Route::post('/login', [AuthController::class, 'login']);

// Protected Routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth routes
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Movie routes
    Route::apiResource('/movies', MovieController::class);

    // Cart routes
    Route::get('/cart', [\App\Http\Controllers\api\CartController::class, 'index']);
    Route::post('/cart/{movie}', [\App\Http\Controllers\api\CartController::class, 'store']);
    Route::delete('/cart/{movie}', [\App\Http\Controllers\api\CartController::class, 'destroy']);
    Route::delete('/cart', [\App\Http\Controllers\api\CartController::class, 'clear']);

    // Order routes
    Route::get('/orders', [\App\Http\Controllers\api\OrderController::class, 'index']);
    Route::get('/orders/{order}', [\App\Http\Controllers\api\OrderController::class, 'show']);

    // Stripe payment routes
    Route::post('/stripe/create-payment-intent', [\App\Http\Controllers\api\StripeController::class, 'createPaymentIntent']);
    Route::post('/stripe/confirm-payment', [\App\Http\Controllers\api\StripeController::class, 'confirmPayment']);
});
