<?php

namespace App\Policies;

use App\Models\Gallery;
use App\Models\User;

class GalleryPolicy
{
    public function viewAny(User $user): bool
    {
        return true; // Public galleries
    }

    public function view(User $user, Gallery $gallery): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return $user->hasPermissionTo('media.upload');
    }

    public function update(User $user, Gallery $gallery): bool
    {
        return $user->hasPermissionTo('media.upload');
    }

    public function delete(User $user, Gallery $gallery): bool
    {
        return $user->hasPermissionTo('media.delete');
    }
}