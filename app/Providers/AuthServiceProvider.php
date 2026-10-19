<?php

namespace App\Providers;

use App\Models\Activity;
use App\Models\AuditLog;
use App\Models\Comment;
use App\Models\Gallery;
use App\Models\Media;
use App\Models\Member;
use App\Models\Post;
use App\Models\Project;
use App\Models\Role;
use App\Models\Setting;
use App\Models\User;
use App\Policies\ActivityPolicy;
use App\Policies\AuditLogPolicy;
use App\Policies\CommentPolicy;
use App\Policies\GalleryPolicy;
use App\Policies\MemberPolicy;
use App\Policies\PostPolicy;
use App\Policies\ProjectPolicy;
use App\Policies\RolePolicy;
use App\Policies\SettingPolicy;
use App\Policies\UserPolicy;
use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Gate;

class AuthServiceProvider extends ServiceProvider
{
    protected $policies = [
        Role::class => RolePolicy::class,
        User::class => UserPolicy::class,
        Post::class => PostPolicy::class,
        Activity::class => ActivityPolicy::class,
        Project::class => ProjectPolicy::class,
        Comment::class => CommentPolicy::class,
        Member::class => MemberPolicy::class,
        Gallery::class => GalleryPolicy::class,
        Setting::class => SettingPolicy::class,
        AuditLog::class => AuditLogPolicy::class,
    ];

    public function boot(): void
    {
        $this->registerPolicies();

        Gate::before(function (User $user, string $ability): ?bool {
            if ($user->hasRole('super_admin')) {
                return true;
            }

            return null;
        });
    }
}