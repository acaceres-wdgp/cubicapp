<?php

namespace App\Concerns;

use App\Models\Team;
use App\Tenancy\CurrentTeam;
use App\Tenancy\TeamScope;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Use on every model whose data belongs to a tenant (team).
 * The table needs a `team_id` column: $table->foreignId('team_id')->constrained()->cascadeOnDelete();
 */
trait BelongsToTeam
{
    public static function bootBelongsToTeam(): void
    {
        static::addGlobalScope(new TeamScope);

        static::creating(function (Model $model): void {
            if (empty($model->getAttribute('team_id'))) {
                $model->setAttribute('team_id', app(CurrentTeam::class)->id());
            }
        });
    }

    /**
     * @return BelongsTo<Team, $this>
     */
    public function team(): BelongsTo
    {
        return $this->belongsTo(Team::class);
    }
}
