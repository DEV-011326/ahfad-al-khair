<?php

namespace App\Policies;

use App\Models\Comment;
use App\Models\User;

class CommentPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermissionTo('comments.view');
    }

    public function view(User $user, Comment $comment): bool
    {
        return $user->hasPermissionTo('comments.view');
    }

    public function create(User $user): bool
    {
        return true; // Authenticated users can comment
    }

    public function update(User $user, Comment $comment): bool
    {
        if ($user->hasPermissionTo('comments.moderate')) {
            return true;
        }

        return $user->id === $comment->user_id;
    }

    public function delete(User $user, Comment $comment): bool
    {
        if ($user->hasPermissionTo('comments.delete')) {
            return true;
        }

        return $user->id === $comment->user_id;
    }

    public function moderate(User $user, Comment $comment): bool
    {
        return $user->hasPermissionTo('comments.moderate');
    }
}