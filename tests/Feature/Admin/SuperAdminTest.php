<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->withoutVite();
});

it('redirects guests to the login page', function () {
    $this->get(route('admin.dashboard'))->assertRedirect(route('login'));
});

it('forbids users who are not super admins', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('admin.dashboard'))
        ->assertForbidden();
});

it('shows every team to a super admin', function () {
    $admin = User::factory()->create(['is_super_admin' => true]);
    User::factory()->count(2)->create();

    $this->actingAs($admin)
        ->get(route('admin.dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/dashboard')
            ->where('stats.teams', 3)
            ->where('stats.users', 3)
            ->has('teams', 3)
            ->where('isSuperAdmin', true),
        );
});

it('shares isSuperAdmin as false for regular users', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get(route('dashboard', ['current_team' => $user->currentTeam->slug]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->where('isSuperAdmin', false));
});

it('grants super admin access with the artisan command', function () {
    $user = User::factory()->create();

    $this->artisan('app:make-super-admin', ['email' => $user->email])->assertSuccessful();

    expect($user->fresh()->is_super_admin)->toBeTrue();
});

it('revokes super admin access with the artisan command', function () {
    $user = User::factory()->create(['is_super_admin' => true]);

    $this->artisan('app:make-super-admin', ['email' => $user->email, '--revoke' => true])->assertSuccessful();

    expect($user->fresh()->is_super_admin)->toBeFalse();
});

it('fails when the user does not exist', function () {
    $this->artisan('app:make-super-admin', ['email' => 'nobody@example.com'])->assertFailed();
});
