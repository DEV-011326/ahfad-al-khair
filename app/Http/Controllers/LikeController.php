<?php

namespace App\Http\Controllers;

use App\Services\LikeService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;

class LikeController extends Controller
{
    public function __construct(protected LikeService $likeService) {}

    public function toggle(Request $request): JsonResponse|RedirectResponse
    {
        $validated = $request->validate([
            'likeable_type' => ['required', 'string'],
            'likeable_id' => ['required', 'integer'],
        ]);

        $model = $this->resolveModel($validated['likeable_type'], $validated['likeable_id']);

        if ($model === null) {
            return response()->json(['error' => 'Content not found.'], 404);
        }

        $result = $this->likeService->toggle($model);

        if ($request->wantsJson()) {
            return response()->json($result);
        }

        return back()->with('like', $result);
    }

    public function count(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'likeable_type' => ['required', 'string'],
            'likeable_id' => ['required', 'integer'],
        ]);

        $model = $this->resolveModel($validated['likeable_type'], $validated['likeable_id']);

        if ($model === null) {
            return response()->json(['count' => 0]);
        }

        return response()->json([
            'count' => $this->likeService->count($model),
            'liked' => $this->likeService->isLikedBy($request->user(), $model),
        ]);
    }

    protected function resolveModel(string $type, int $id): ?\Illuminate\Database\Eloquent\Model
    {
        $map = [
            'App\Models\Post' => \App\Models\Post::class,
            'App\Models\Activity' => \App\Models\Activity::class,
            'App\Models\Project' => \App\Models\Project::class,
        ];

        $class = $map[$type] ?? null;

        if ($class === null) {
            return null;
        }

        return $class::find($id);
    }
}