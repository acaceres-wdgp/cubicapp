<?php

namespace App\Tenancy;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Scope;

/**
 * Limits every query of a tenant model to the current team.
 *
 * Without a team context (console, seeders, jobs that did not call
 * CurrentTeam::set/runAs) no filter is applied.
 */
class TeamScope implements Scope
{
    /**
     * @param  Builder<Model>  $builder
     */
    public function apply(Builder $builder, Model $model): void
    {
        $teamId = app(CurrentTeam::class)->id();

        if ($teamId !== null) {
            $builder->where($model->qualifyColumn('team_id'), $teamId);
        }
    }
}
