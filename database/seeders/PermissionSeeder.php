<?php

namespace Database\Seeders;

use App\Models\Permission;
use Illuminate\Database\Seeder;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $permissions = [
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
        ];

        foreach ($permissions as $permissionName) {
            Permission::firstOrCreate([
                'name' => $permissionName,
                'guard_name' => 'web',
            ]);
        }
    }
}
