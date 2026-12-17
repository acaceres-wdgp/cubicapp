<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->withoutVite();
});

it('stores the chosen locale in the session for guests', function () {
    $this->from('/')
        ->put(route('locale.update'), ['locale' => 'en'])
        ->assertRedirect('/')
        ->assertSessionHas('locale', 'en');
});

it('saves the chosen locale on the authenticated user', function () {
    $user = User::factory()->create(['locale' => 'es']);

    $this->actingAs($user)
        ->from('/')
        ->put(route('locale.update'), ['locale' => 'en'])
        ->assertRedirect('/');

    expect($user->fresh()->locale)->toBe('en');
});

it('rejects unsupported locales', function () {
    $this->from('/')
        ->put(route('locale.update'), ['locale' => 'fr'])
        ->assertSessionHasErrors('locale');
});

it('applies the user locale and shares translations with React', function (string $locale) {
    $user = User::factory()->create(['locale' => $locale]);

    $this->actingAs($user)
        ->get(route('dashboard', ['current_team' => $user->currentTeam->slug]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('locale', $locale)
            ->where('supportedLocales', ['es', 'en'])
            ->has('translations'),
        );
})->with(['es', 'en']);
