<?php

use App\Http\Controllers\CommentController;
use App\Http\Controllers\LikeController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->group(function (): void {
    Route::post('/comments', [CommentController::class, 'store'])->name('comments.store')->middleware('throttle:10,1');
    Route::delete('/comments/{comment}', [CommentController::class, 'destroy'])->name('comments.destroy');

    Route::post('/likes', [LikeController::class, 'toggle'])->name('likes.toggle')->middleware('throttle:30,1');
    Route::get('/likes/count', [LikeController::class, 'count'])->name('likes.count');
});