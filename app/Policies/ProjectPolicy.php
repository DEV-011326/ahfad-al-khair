<?php

namespace App\Policies;

use App\Models\Project;
use App\Models\User;

class ProjectPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermissionTo('projects.view');
    }

    public function view(User $user, Project $project): bool
    {
        return $user->hasPermissionTo('projects.view');
    }

    public function create(User $user): bool
    {
        return $user->hasPermissionTo('projects.create');
    }

    public function update(User $user, Project $project): bool
    {
        if ($user->hasPermissionTo('projects.update')) {
            return true;
        }

        return $user->id === $project->created_by && $user->hasPermissionTo('projects.create');
    }

    public function delete(User $user, Project $project): bool
    {
        return $user->hasPermissionTo('projects.delete');
    }

    public function publish(User $user, Project $project): bool
    {
        return $user->hasPermissionTo('projects.publish');
    }
}