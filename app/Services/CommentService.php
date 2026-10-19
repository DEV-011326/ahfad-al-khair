<?php

namespace App\Services;

use App\Models\Comment;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

class CommentService
{
    public function create(User $user, Model $commentable, string $body, ?int $parentId = null): Comment
    {
        $moderationEnabled = (bool) \App\Models\Setting::get('comments.moderation', false);

        return Comment::create([
            'user_id' => $user->id,
            'commentable_type' => $commentable->getMorphClass(),
            'commentable_id' => $commentable->id,
            'parent_id' => $parentId,
            'body' => $body,
            'status' => $moderationEnabled ? 'pending' : 'approved',
            'ip_address' => request()->ip(),
            'user_agent' => request()->userAgent(),
        ]);
    }

    public function moderate(Comment $comment, string $status): Comment
    {
        if (! in_array($status, ['approved', 'rejected', 'spam'], true)) {
            throw new \InvalidArgumentException("Invalid status: {$status}");
        }

        $comment->update(['status' => $status]);

        return $comment->fresh();
    }

    public function delete(Comment $comment): void
    {
        $comment->delete();
    }

    public function getCount(Model $commentable): int
    {
        return Comment::where('commentable_type', $commentable->getMorphClass())
            ->where('commentable_id', $commentable->id)
            ->where('status', 'approved')
            ->count();
    }
}