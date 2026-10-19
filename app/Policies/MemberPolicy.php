<?php

namespace App\Policies;

use App\Models\Member;
use App\Models\User;

class MemberPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermissionTo('members.view');
    }

    public function view(User $user, Member $member): bool
    {
        if ($user->hasPermissionTo('members.view')) {
            return true;
        }

        return $user->id === $member->user_id;
    }

    public function create(User $user): bool
    {
        return $user->hasPermissionTo('members.create');
    }

    public function update(User $user, Member $member): bool
    {
        if ($user->hasPermissionTo('members.update')) {
            return true;
        }

        return $user->id === $member->user_id;
    }

    public function delete(User $user, Member $member): bool
    {
        return $user->hasPermissionTo('members.delete');
    }
}