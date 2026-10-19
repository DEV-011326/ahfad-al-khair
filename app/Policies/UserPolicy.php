<?php

namespace App\Policies;

use App\Models\User;

class UserPolicy
{
    /**
     * Determine if the given user can view any users (list view).
     * Only super_admin and admin can view the user list.
     */
    public function viewAny(User $user): bool
    {
        return $user->hasPermissionTo('users.view') || $user->hasPermissionTo('users.manage');
    }

    /**
     * Determine if the given user can view another user's details.
     * Users can view their own profile; admins can view any user.
     */
    public function view(User $user, User $model): bool
    {
        if ($user->id === $model->id) {
            return true;
        }

        return $user->hasPermissionTo('users.view') || $user->hasPermissionTo('users.manage');
    }

    /**
     * Determine if the given user can create a new user.
     * Only super_admin and admin can create users.
     */
    public function create(User $user): bool
    {
        return $user->hasPermissionTo('users.manage');
    }

    /**
     * Determine if the given user can update a user.
     * Users can update their own profile; only super_admin can update others.
     */
    public function update(User $user, User $model): bool
    {
        if ($user->id === $model->id) {
            return true; // Users can always update their own profile
        }

        return $user->hasPermissionTo('users.manage');
    }

    /**
     * Determine if the given user can delete a user.
     * Only super_admin can delete users.
     */
    public function delete(User $user, User $model): bool
    {
        // Prevent self-deletion
        if ($user->id === $model->id) {
            return false;
        }

        return $user->hasPermissionTo('users.manage');
    }
}
