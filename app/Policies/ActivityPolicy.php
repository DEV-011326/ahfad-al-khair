<?php

namespace App\Policies;

use App\Models\Activity;
use App\Models\User;

class ActivityPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermissionTo('activities.view');
    }

    public function view(User $user, Activity $activity): bool
    {
        return $user->hasPermissionTo('activities.view');
    }

    public function create(User $user): bool
    {
        return $user->hasPermissionTo('activities.create');
    }

    public function update(User $user, Activity $activity): bool
    {
        if ($user->hasPermissionTo('activities.update')) {
            return true;
        }

        return $user->id === $activity->created_by && $user->hasPermissionTo('activities.create');
    }

    public function delete(User $user, Activity $activity): bool
    {
        return $user->hasPermissionTo('activities.delete');
    }

    public function publish(User $user, Activity $activity): bool
    {
        return $user->hasPermissionTo('activities.publish');
    }
}