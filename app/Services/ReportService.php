<?php

namespace App\Services;

use App\Models\Activity;
use App\Models\Post;
use App\Models\Project;

class ReportService
{
    public function dashboardStats(): array
    {
        return [
            'members' => \App\Models\Member::where('status', 'active')->count(),
            'activities' => Activity::query()->published()->count(),
            'projects' => Project::query()->published()->count(),
            'posts' => Post::query()->published()->count(),
            'beneficiaries' => Activity::query()->published()->sum('beneficiaries_count'),
            'pendingComments' => \App\Models\Comment::where('status', 'pending')->count(),
            'unreadMessages' => \App\Models\ContactMessage::where('status', 'unread')->count(),
        ];
    }
}