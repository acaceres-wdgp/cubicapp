<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Team;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Central panel for the super admin: sees every tenant, outside any team scope.
 */
class AdminDashboardController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('admin/dashboard', [
            'stats' => [
                'teams' => Team::count(),
                'users' => User::count(),
            ],
            'teams' => Team::query()
                ->withCount('members')
                ->latest()
                ->limit(50)
                ->get(['id', 'name', 'slug', 'is_personal', 'created_at']),
        ]);
    }
}
