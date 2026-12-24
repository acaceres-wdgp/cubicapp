<?php

use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\LocaleController;
use App\Http\Middleware\EnsureSuperAdmin;
use Illuminate\Support\Facades\Route;

// Language switch (guests and authenticated users).
Route::put('locale', LocaleController::class)->name('locale.update');

// Public website (design v3).
Route::inertia('nosotros', 'public/nosotros')->name('public.nosotros');
Route::inertia('como-funciona', 'public/como-funciona')->name('public.como-funciona');
Route::inertia('contacto', 'public/contacto')->name('public.contacto');
Route::inertia('preguntas-frecuentes', 'public/preguntas-frecuentes')->name('public.faqs');

// Platform (design v3). Pages use demo data until phase 2.
Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('proyectos', 'proyectos/index')->name('proyectos.index');

    Route::redirect('proyectos/{project}', '/proyectos/{project}/resumen')->name('proyectos.show');

    foreach (['resumen', 'certificaciones', 'expediente', 'organizaciones', 'etiquetas', 'informacion'] as $tab) {
        Route::get("proyectos/{project}/{$tab}", fn (string $project) => inertia("proyectos/{$tab}", ['projectId' => $project]))
            ->name("proyectos.{$tab}");
    }

    Route::inertia('carrito', 'carrito')->name('carrito');
    Route::inertia('usuarios', 'usuarios/index')->name('usuarios.index');
    Route::inertia('usuarios/roles', 'usuarios/roles')->name('usuarios.roles');
    Route::inertia('usuarios/invitaciones', 'usuarios/invitaciones')->name('usuarios.invitaciones');

    Route::inertia('facturacion', 'facturacion/balance')->name('facturacion.balance');
    Route::inertia('facturacion/historial', 'facturacion/historial')->name('facturacion.historial');
    // The v3 balance page became the Balance tab of Facturación.
    Route::redirect('balance', '/facturacion')->name('balance');
    Route::inertia('ayuda', 'ayuda')->name('ayuda');
    Route::inertia('ajustes', 'ajustes')->name('ajustes');
    Route::inertia('perfil', 'perfil')->name('perfil');
});

// Super admin panel: sees every tenant.
Route::prefix('admin')
    ->name('admin.')
    ->middleware(['auth', 'verified', EnsureSuperAdmin::class])
    ->group(function () {
        Route::get('/', AdminDashboardController::class)->name('dashboard');
    });
