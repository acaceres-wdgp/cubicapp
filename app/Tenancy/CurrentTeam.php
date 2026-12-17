<?php

namespace App\Tenancy;

use App\Models\Team;
use Closure;
use Illuminate\Support\Facades\Auth;

/**
 * Resolves the team (tenant) that the current request, job or command works for.
 *
 * Registered as a scoped singleton in AppServiceProvider, so the context is
 * reset between requests and queued jobs.
 */
class CurrentTeam
{
    protected ?int $overrideId = null;

    /**
     * The current team id: an explicit override first, then the authenticated user's current team.
     */
    public function id(): ?int
    {
        if ($this->overrideId !== null) {
            return $this->overrideId;
        }

        return Auth::user()?->current_team_id;
    }

    /**
     * Set the team explicitly (e.g. at the start of a queued job). Pass null to clear it.
     */
    public function set(?Team $team): void
    {
        $this->overrideId = $team?->id;
    }

    /**
     * Run the callback as the given team, restoring the previous context afterwards.
     *
     * @template TReturn
     *
     * @param  Closure(): TReturn  $callback
     * @return TReturn
     */
    public function runAs(Team $team, Closure $callback): mixed
    {
        $previous = $this->overrideId;
        $this->overrideId = $team->id;

        try {
            return $callback();
        } finally {
            $this->overrideId = $previous;
        }
    }
}
