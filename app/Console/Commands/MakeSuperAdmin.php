<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;

class MakeSuperAdmin extends Command
{
    protected $signature = 'app:make-super-admin
                            {email : Email of an existing user}
                            {--revoke : Remove super admin access instead of granting it}';

    protected $description = 'Grant (or revoke) super admin access to an existing user';

    public function handle(): int
    {
        $user = User::where('email', $this->argument('email'))->first();

        if ($user === null) {
            $this->error("No user found with email [{$this->argument('email')}]. Register the user first.");

            return self::FAILURE;
        }

        $grant = ! $this->option('revoke');

        $user->forceFill(['is_super_admin' => $grant])->save();

        $this->info($grant
            ? "{$user->email} is now a super admin."
            : "{$user->email} is no longer a super admin.");

        return self::SUCCESS;
    }
}
