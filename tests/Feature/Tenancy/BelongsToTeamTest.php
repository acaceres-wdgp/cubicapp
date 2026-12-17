<?php

use App\Concerns\BelongsToTeam;
use App\Enums\TeamRole;
use App\Models\Team;
use App\Models\User;
use App\Tenancy\CurrentTeam;
use App\Tenancy\TeamScope;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class TenancyTestNote extends Model
{
    use BelongsToTeam;

    protected $table = 'tenancy_test_notes';

    protected $guarded = [];
}

beforeEach(function () {
    Schema::dropIfExists('tenancy_test_notes');
    Schema::create('tenancy_test_notes', function (Blueprint $table) {
        $table->id();
        $table->foreignId('team_id')->constrained()->cascadeOnDelete();
        $table->string('body');
        $table->timestamps();
    });
});

it('assigns the current team when creating a record', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $note = TenancyTestNote::create(['body' => 'hola']);

    expect($note->team_id)->toBe($user->current_team_id)
        ->and($note->team->is($user->currentTeam))->toBeTrue();
});

it('only returns records of the current team', function () {
    $alice = User::factory()->create();
    $bob = User::factory()->create();

    app(CurrentTeam::class)->runAs($alice->currentTeam, fn () => TenancyTestNote::create(['body' => 'alice']));
    app(CurrentTeam::class)->runAs($bob->currentTeam, fn () => TenancyTestNote::create(['body' => 'bob']));

    $this->actingAs($alice);

    expect(TenancyTestNote::pluck('body')->all())->toBe(['alice']);
});

it('follows the user when switching teams', function () {
    $user = User::factory()->create();
    $otherTeam = Team::factory()->create();
    $otherTeam->members()->attach($user, ['role' => TeamRole::Member->value]);

    TenancyTestNote::create(['body' => 'other team', 'team_id' => $otherTeam->id]);

    $this->actingAs($user);
    expect(TenancyTestNote::count())->toBe(0);

    $user->switchTeam($otherTeam);
    expect(TenancyTestNote::count())->toBe(1);
});

it('restores the previous context after runAs', function () {
    $team = Team::factory()->create();
    $context = app(CurrentTeam::class);

    $insideId = $context->runAs($team, fn () => $context->id());

    expect($insideId)->toBe($team->id)
        ->and($context->id())->toBeNull();
});

it('keeps the explicit context for the whole request lifecycle', function () {
    $team = Team::factory()->create();

    app(CurrentTeam::class)->set($team);

    expect(app(CurrentTeam::class)->id())->toBe($team->id);
});

it('applies no filter without a team context', function () {
    $teamA = Team::factory()->create();
    $teamB = Team::factory()->create();
    TenancyTestNote::create(['body' => 'a', 'team_id' => $teamA->id]);
    TenancyTestNote::create(['body' => 'b', 'team_id' => $teamB->id]);

    expect(TenancyTestNote::count())->toBe(2);
});

it('lets trusted code bypass the scope explicitly', function () {
    $user = User::factory()->create();
    $otherTeam = Team::factory()->create();
    TenancyTestNote::create(['body' => 'other', 'team_id' => $otherTeam->id]);

    $this->actingAs($user);

    expect(TenancyTestNote::count())->toBe(0)
        ->and(TenancyTestNote::withoutGlobalScope(TeamScope::class)->count())->toBe(1);
});
