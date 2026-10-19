<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        $this->call(PermissionSeeder::class);
        $this->call(RoleSeeder::class);

        $superAdmin = User::query()->where('email', 'super@example.com')->first();
        if ($superAdmin !== null) {
            $superAdmin->assignRole('super_admin');
        }
    }
}
