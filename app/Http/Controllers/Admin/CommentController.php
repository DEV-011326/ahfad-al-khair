<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\CommentRequest;
use App\Models\Comment;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CommentController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Comment::class);

        $comments = Comment::with(['user', 'commentable'])
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Comments/Index', [
            'comments' => $comments,
        ]);
    }

    public function update(CommentRequest $request, Comment $comment): RedirectResponse
    {
        $this->authorize('moderate', $comment);

        $comment->update(['status' => $request->validated('status')]);

        return back()->with('success', 'Comment status updated.');
    }

    public function destroy(Comment $comment): RedirectResponse
    {
        $this->authorize('delete', $comment);

        $comment->delete();

        return back()->with('success', 'Comment deleted.');
    }
}