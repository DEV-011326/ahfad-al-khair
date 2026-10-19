<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use App\Models\Comment;
use App\Models\Post;
use App\Models\Project;
use App\Services\CommentService;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CommentController extends Controller
{
    public function __construct(protected CommentService $commentService) {}

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'commentable_type' => ['required', 'string'],
            'commentable_id' => ['required', 'integer'],
            'body' => ['required', 'string', 'max:2000'],
            'parent_id' => ['nullable', 'integer'],
        ]);

        $model = $this->resolveModel($validated['commentable_type'], $validated['commentable_id']);

        if ($model === null) {
            return back()->withErrors(['body' => 'Content not found.']);
        }

        $user = $request->user();

        if ($user === null) {
            return back()->with('error', 'You must be logged in to comment.');
        }

        $this->authorize('create', Comment::class);

        $this->commentService->create(
            $user,
            $model,
            $validated['body'],
            $validated['parent_id'] ?? null
        );

        return back()->with('success', 'Comment submitted for moderation.');
    }

    public function destroy(Comment $comment): RedirectResponse
    {
        $this->authorize('delete', $comment);

        $this->commentService->delete($comment);

        return back()->with('success', 'Comment deleted.');
    }

    protected function resolveModel(string $type, int $id): ?\Illuminate\Database\Eloquent\Model
    {
        $map = [
            'App\Models\Post' => Post::class,
            'App\Models\Activity' => Activity::class,
            'App\Models\Project' => Project::class,
        ];

        $class = $map[$type] ?? null;

        if ($class === null) {
            return null;
        }

        return $class::find($id);
    }
}