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
        return Inertia::render('Admin/Dashboard');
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