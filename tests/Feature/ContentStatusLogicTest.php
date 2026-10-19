<?php

use App\Enums\ContentStatus;
use App\Models\Activity;
use App\Models\Post;
use App\Models\Project;
use App\Models\User;
use App\Services\ActivityService;
use App\Services\PostService;
use App\Services\ProjectService;
use InvalidArgumentException;

it('publishes draft posts and sets published_at', function (): void {
    $user = User::factory()->create();
    $post = Post::create([
        'slug' => 'draft-post',
        'author_id' => $user->id,
        'status' => ContentStatus::Draft,
    ]);

    app(PostService::class)->publish($post);

    expect($post->fresh())
        ->status->toBe(ContentStatus::Published)
        ->published_at->not->toBeNull();
});

it('moves published projects back to draft and clears published_at', function (): void {
    $user = User::factory()->create();
    $project = Project::create([
        'slug' => 'published-project',
        'created_by' => $user->id,
        'status' => ContentStatus::Published,
        'published_at' => now(),
    ]);

    app(ProjectService::class)->moveToDraft($project);

    expect($project->fresh())
        ->status->toBe(ContentStatus::Draft)
        ->published_at->toBeNull();
});

it('does not publish archived activities', function (): void {
    $user = User::factory()->create();
    $activity = Activity::create([
        'slug' => 'archived-activity',
        'created_by' => $user->id,
        'beneficiaries_count' => 12,
        'status' => ContentStatus::Archived,
    ]);

    app(ActivityService::class)->publish($activity);
})->throws(InvalidArgumentException::class, 'Archived content cannot be published.');

it('does not move archived posts back to draft', function (): void {
    $user = User::factory()->create();
    $post = Post::create([
        'slug' => 'archived-post',
        'author_id' => $user->id,
        'status' => ContentStatus::Archived,
    ]);

    app(PostService::class)->moveToDraft($post);
})->throws(InvalidArgumentException::class, 'Archived content cannot be moved back to draft.');
