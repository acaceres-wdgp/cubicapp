<?php

use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\LocaleController;
use App\Http\Middleware\EnsureSuperAdmin;
use Illuminate\Support\Facades\Route;

// Language switch (guests and authenticated users).
Route::put('locale', LocaleController::class)->name('locale.update');

// Super admin panel: sees every tenant.
Route::prefix('admin')
    ->name('admin.')
    ->middleware(['auth', 'verified', EnsureSuperAdmin::class])
    ->group(function () {
        Route::get('/', AdminDashboardController::class)->name('dashboard');
    });
