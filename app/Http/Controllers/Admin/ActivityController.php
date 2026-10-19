<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ActivityRequest;
use App\Models\Activity;
use App\Services\ActivityService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ActivityController extends Controller
{
    public function __construct(protected ActivityService $activityService) {}

    public function index(): Response
    {
        $this->authorize('viewAny', Activity::class);

        $activities = Activity::with(['category', 'project', 'creator', 'translations'])
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Activities/Index', [
            'activities' => $activities,
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', Activity::class);

        return Inertia::render('Admin/Activities/Create', [
            'categories' => \App\Models\ActivityCategory::all(),
            'projects' => \App\Models\Project::all(),
            'users' => \App\Models\User::all(),
            'media' => \App\Models\Media::all(),
        ]);
    }

    public function store(ActivityRequest $request): RedirectResponse
    {
        $this->authorize('create', Activity::class);

        $this->activityService->create($request->validated());

        return redirect()->route('admin.activities.index')->with('success', 'Activity created successfully.');
    }

    public function edit(Activity $activity): Response
    {
        $this->authorize('update', $activity);

        return Inertia::render('Admin/Activities/Edit', [
            'activity' => $activity->load('translations'),
            'categories' => \App\Models\ActivityCategory::all(),
            'projects' => \App\Models\Project::all(),
            'users' => \App\Models\User::all(),
            'media' => \App\Models\Media::all(),
        ]);
    }

    public function update(ActivityRequest $request, Activity $activity): RedirectResponse
    {
        $this->authorize('update', $activity);

        $this->activityService->update($activity, $request->validated());

        return redirect()->route('admin.activities.index')->with('success', 'Activity updated successfully.');
    }

    public function destroy(Activity $activity): RedirectResponse
    {
        $this->authorize('delete', $activity);

        $activity->delete();

        return redirect()->route('admin.activities.index')->with('success', 'Activity deleted successfully.');
    }

    public function publish(Activity $activity): RedirectResponse
    {
        $this->authorize('publish', $activity);

        $activity->update(['status' => 'published', 'published_at' => now()]);

        return redirect()->route('admin.activities.index')->with('success', 'Activity published successfully.');
    }
}