<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $matrix = [
            'super_admin' => [
                'posts.view',
                'posts.create',
                'posts.update',
                'posts.delete',
                'posts.publish',
                'activities.view',
                'activities.create',
                'activities.update',
                'activities.delete',
                'activities.publish',
                'projects.view',
                'projects.create',
                'projects.update',
                'projects.delete',
                'projects.publish',
                'members.view',
                'members.create',
                'members.update',
                'members.delete',
                'comments.view',
                'comments.moderate',
                'comments.delete',
                'media.upload',
                'media.delete',
                'users.view',
                'users.manage',
                'roles.manage',
                'permissions.manage',
                'settings.manage',
                'reports.view',
                'audit_logs.view',
            ],
            'admin' => [
                'posts.view',
                'posts.create',
                'posts.update',
                'posts.delete',
                'posts.publish',
                'activities.view',
                'activities.create',
                'activities.update',
                'activities.delete',
                'activities.publish',
                'projects.view',
                'projects.create',
                'projects.update',
                'projects.delete',
                'projects.publish',
                'members.view',
                'members.create',
                'members.update',
                'members.delete',
                'comments.view',
                'comments.moderate',
                'comments.delete',
                'media.upload',
                'media.delete',
                'users.view',
                'reports.view',
                'audit_logs.view',
            ],
            'editor' => [
                'posts.view',
                'posts.create',
                'posts.update',
                'posts.publish',
                'activities.view',
                'activities.create',
                'activities.update',
                'projects.view',
                'projects.create',
                'projects.update',
                'comments.view',
                'comments.moderate',
                'comments.delete',
                'media.upload',
                'media.delete',
            ],
            'member' => [
                'posts.view',
                'activities.view',
                'projects.view',
                'members.view',
                'comments.view',
            ],
            'user' => [
                'comments.view',
            ],
        ];

        foreach ($matrix as $roleName => $permissionNames) {
            $role = Role::firstOrCreate([
                'name' => $roleName,
                'guard_name' => 'web',
            ]);

            $permissionIds = Permission::query()
                ->whereIn('name', $permissionNames)
                ->pluck('id')
                ->all();

            $role->permissions()->sync($permissionIds);
        }

        // Create default super_admin user
        User::firstOrCreate(
            ['email' => 'super@example.com'],
            [
                'name' => 'Super Admin',
                'password' => Hash::make('SuperAdmin123!'),
                'email_verified_at' => now(),
                'two_factor_confirmed_at' => now(),
            ]
        )->assignRole('super_admin');
    }
}
