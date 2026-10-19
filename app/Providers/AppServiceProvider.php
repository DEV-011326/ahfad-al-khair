<?php

namespace App\Providers;

use App\Models\Activity;
use App\Models\AuditLog;
use App\Models\Comment;
use App\Models\Gallery;
use App\Models\Member;
use App\Observers\AuditObserver;
use App\Models\Partner;
use App\Models\Post;
use App\Models\Project;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Post::observe(AuditObserver::class);
        Activity::observe(AuditObserver::class);
        Project::observe(AuditObserver::class);
        Member::observe(AuditObserver::class);
        Gallery::observe(AuditObserver::class);
        Comment::observe(AuditObserver::class);
        Setting::observe(AuditObserver::class);
        Partner::observe(AuditObserver::class);
    }
}