<?php

namespace App\Policies;

use App\Models\Role;
use App\Models\User;

class RolePolicy
{
    /**
     * Determine if the given user can view any roles (list view).
     * Only super_admin can manage roles.
     */
    public function viewAny(User $user): bool
    {
        return $user->hasPermissionTo('roles.manage');
    }

    /**
     * Determine if the given user can view a specific role.
     * Only super_admin can manage roles.
     */
    public function view(User $user, Role $role): bool
    {
        return $user->hasPermissionTo('roles.manage');
    }

    /**
     * Determine if the given user can create a new role.
     * Only super_admin can manage roles.
     */
    public function create(User $user): bool
    {
        return $user->hasPermissionTo('roles.manage');
    }

    /**
     * Determine if the given user can update a role.
     * Only super_admin can manage roles.
     * Cannot modify core roles (super_admin, admin, editor, member, user).
     */
    public function update(User $user, Role $role): bool
    {
        if (in_array($role->name, ['super_admin', 'admin', 'editor', 'member', 'user'])) {
            return false;
        }

        return $user->hasPermissionTo('roles.manage');
    }

    /**
     * Determine if the given user can delete a role.
     * Only super_admin can manage roles.
     * Cannot delete core roles.
     */
    public function delete(User $user, Role $role): bool
    {
        if (in_array($role->name, ['super_admin', 'admin', 'editor', 'member', 'user'])) {
            return false;
        }

        return $user->hasPermissionTo('roles.manage');
    }
}
