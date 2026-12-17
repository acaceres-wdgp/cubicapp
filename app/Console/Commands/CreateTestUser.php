<?php

namespace App\Console\Commands;

use App\Enums\TeamRole;
use App\Models\Team;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class CreateTestUser extends Command
{
    protected $signature = 'app:create-test-user
                            {email=test@example.com : The email address}
                            {--password=password : The password}
                            {--name=Test User : The user name}
                            {--super-admin : Make the user a super admin}';

    protected $description = 'Create a test user with a personal team (works without Faker)';

    public function handle(): int
    {
        $email = $this->argument('email');

        if (User::where('email', $email)->exists()) {
            $this->error("User {$email} already exists.");

            return self::FAILURE;
        }

        $user = User::create([
            'name' => $this->option('name'),
            'email' => $email,
            'password' => Hash::make($this->option('password')),
            'email_verified_at' => now(),
            'is_super_admin' => $this->option('super-admin'),
        ]);

        $slug = str($user->name)->slug();

        $team = Team::create([
            'name' => $user->name."'s Team",
            'slug' => $slug->isEmpty() ? 'team-'.$user->id : $slug,
            'is_personal' => true,
        ]);

        $team->members()->attach($user, [
            'role' => TeamRole::Owner->value,
        ]);

        $user->update(['current_team_id' => $team->id]);

        $this->info("User created: {$email} / {$this->option('password')}");

        if ($this->option('super-admin')) {
            $this->info('User is a super admin — can access /admin');
        }

        return self::SUCCESS;
    }
}
