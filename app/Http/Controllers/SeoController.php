<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use App\Models\Post;
use App\Models\Project;
use Illuminate\Http\Response;

class SeoController extends Controller
{
    public function sitemap(): Response
    {
        $staticUrls = [
            route('home'),
            route('about'),
            route('activities.index'),
            route('projects.index'),
            route('posts.index'),
            route('contact'),
        ];

        $urls = collect($staticUrls)
            ->map(fn (string $url): array => ['loc' => $url, 'lastmod' => now()->toDateString()])
            ->merge(Post::query()->published()->select(['slug', 'updated_at'])->get()
                ->map(fn (Post $post): array => ['loc' => route('posts.show', $post), 'lastmod' => $post->updated_at->toDateString()]))
            ->merge(Activity::query()->published()->select(['slug', 'updated_at'])->get()
                ->map(fn (Activity $activity): array => ['loc' => route('activities.show', $activity), 'lastmod' => $activity->updated_at->toDateString()]))
            ->merge(Project::query()->published()->select(['slug', 'updated_at'])->get()
                ->map(fn (Project $project): array => ['loc' => route('projects.show', $project), 'lastmod' => $project->updated_at->toDateString()]));

        return response()
            ->view('sitemap', ['urls' => $urls])
            ->header('Content-Type', 'application/xml');
    }

    public function robots(): Response
    {
        $body = "User-agent: *\nAllow: /\nSitemap: ".route('sitemap')."\n";

        return response($body, 200)->header('Content-Type', 'text/plain');
    }
}
