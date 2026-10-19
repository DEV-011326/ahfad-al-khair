<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\PostRequest;
use App\Models\Post;
use App\Services\PostService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class PostController extends Controller
{
    public function __construct(protected PostService $postService) {}

    public function index(): Response
    {
        $this->authorize('viewAny', Post::class);

        $posts = Post::with(['author', 'category', 'translations'])
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Posts/Index', [
            'posts' => $posts,
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', Post::class);

        return Inertia::render('Admin/Posts/Create', [
            'categories' => \App\Models\PostCategory::all(),
            'users' => \App\Models\User::all(),
            'media' => \App\Models\Media::all(),
        ]);
    }

    public function store(PostRequest $request): RedirectResponse
    {
        $this->authorize('create', Post::class);

        $this->postService->create($request->validated());

        return redirect()->route('admin.posts.index')->with('success', 'Post created successfully.');
    }

    public function edit(Post $post): Response
    {
        $this->authorize('update', $post);

        return Inertia::render('Admin/Posts/Edit', [
            'post' => $post->load('translations'),
            'categories' => \App\Models\PostCategory::all(),
            'users' => \App\Models\User::all(),
            'media' => \App\Models\Media::all(),
        ]);
    }

    public function update(PostRequest $request, Post $post): RedirectResponse
    {
        $this->authorize('update', $post);

        $this->postService->update($post, $request->validated());

        return redirect()->route('admin.posts.index')->with('success', 'Post updated successfully.');
    }

    public function destroy(Post $post): RedirectResponse
    {
        $this->authorize('delete', $post);

        $post->delete();

        return redirect()->route('admin.posts.index')->with('success', 'Post deleted successfully.');
    }

    public function publish(Post $post): RedirectResponse
    {
        $this->authorize('publish', $post);

        $this->postService->publish($post);

        return redirect()->route('admin.posts.index')->with('success', 'Post published successfully.');
    }
}