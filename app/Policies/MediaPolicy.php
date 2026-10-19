<?php

namespace App\Policies;

use App\Models\User;

class MediaPolicy
{
    public function upload(User $user): bool
    {
        return $user->hasPermissionTo('media.upload');
    }

    public function delete(User $user): bool
    {
        return $user->hasPermissionTo('media.delete');
    }
}