<?php

use App\Http\Controllers\Admin\ActivityController;
use App\Http\Controllers\Admin\CommentController as AdminCommentController;
use App\Http\Controllers\Admin\GalleryController;
use App\Http\Controllers\Admin\MemberController;
use App\Http\Controllers\Admin\MessageController;
use App\Http\Controllers\Admin\PermissionController;
use App\Http\Controllers\Admin\PostController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\Admin\RoleController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\UserController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::middleware(['auth', 'verified'])->prefix('dashboard')->name('admin.')->group(function (): void {
Route::get('/', function () {
    $locale = request()->query('locale', request()->session()->get('locale', 'ar'));
    $locale = in_array($locale, ['ar', 'fr'], true) ? $locale : 'ar';
    request()->session()->put('locale', $locale);
    app()->setLocale($locale);

    return Inertia::render('Admin/Dashboard', [
        'locale' => $locale,
        'stats' => [
            'members' => \App\Models\Member::where('status', 'active')->count(),
            'activities' => \App\Models\Activity::count(),
            'projects' => \App\Models\Project::count(),
            'posts' => \App\Models\Post::count(),
            'beneficiaries' => \App\Models\Activity::sum('beneficiaries_count'),
            'pendingComments' => \App\Models\Comment::where('status', 'pending')->count(),
            'unreadMessages' => \App\Models\ContactMessage::where('status', 'unread')->count(),
        ],
        'systemStatus' => [
            'database' => true,
            'cache' => true,
            'queue' => true,
            'storage' => true,
        ],
    ]);
})->name('index');

    Route::resource('posts', PostController::class)->except(['show']);
    Route::resource('activities', ActivityController::class)->except(['show']);
    Route::resource('projects', ProjectController::class)->except(['show']);
    Route::resource('members', MemberController::class)->except(['show']);
    Route::resource('gallery', GalleryController::class)->except(['show']);
    Route::resource('comments', AdminCommentController::class)->only(['index', 'update', 'destroy']);
    Route::resource('messages', MessageController::class)->only(['index', 'update', 'destroy']);
    Route::resource('roles', RoleController::class)->except(['show']);
    Route::resource('permissions', PermissionController::class)->except(['show']);
    Route::resource('settings', SettingController::class)->only(['index', 'update']);
    Route::resource('users', UserController::class)->except(['show']);
});