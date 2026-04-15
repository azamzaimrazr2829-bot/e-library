<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\WishlistController;
use App\Http\Controllers\WelcomeController;


Route::get('/', [WelcomeController::class, 'index'])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/koleksi', fn() => inertia('koleksi'))->name('koleksi');
});

Route::middleware(['auth'])->group(function () {
    Route::post('/wishlist', [WishlistController::class, 'store']);
    Route::delete('/wishlist/{book_id}', [WishlistController::class, 'destroy']);
});

Route::get('/wishlist', [WishlistController::class, 'index'])->name('wishlist');
Route::post('/wishlist', [WishlistController::class, 'store'])->name('wishlist.store');
Route::delete('/wishlist/{book_id}', [WishlistController::class, 'destroy'])->name('wishlist.destroy');

Route::get('/reader/{book_id}', [DashboardController::class, 'reader'])
    ->middleware('auth')
    ->name('reader');

require __DIR__.'/settings.php';




