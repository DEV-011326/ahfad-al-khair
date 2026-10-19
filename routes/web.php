<?php

use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\RoleController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Auth\LoginRegisterController;
use App\Http\Controllers\PublicPageController;
use App\Http\Controllers\SeoController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [PublicPageController::class, 'home'])->name('home');
Route::get('/a-propos', [PublicPageController::class, 'about'])->name('about');
Route::get('/activites', [PublicPageController::class, 'activities'])->name('activities.index');
Route::get('/activites/{slug}', [PublicPageController::class, 'activityShow'])->name('activities.show');
Route::get('/projets', [PublicPageController::class, 'projects'])->name('projects.index');
Route::get('/projets/{slug}', [PublicPageController::class, 'projectShow'])->name('projects.show');
Route::get('/actualites', [PublicPageController::class, 'posts'])->name('posts.index');
Route::get('/actualites/{slug}', [PublicPageController::class, 'postShow'])->name('posts.show');
Route::get('/galerie', [PublicPageController::class, 'gallery'])->name('gallery.index');
Route::get('/galerie/{slug}', [PublicPageController::class, 'galleryShow'])->name('gallery.show');
Route::get('/mission', [PublicPageController::class, 'mission'])->name('mission');
Route::get('/valeurs', [PublicPageController::class, 'valeurs'])->name('valeurs');
Route::get('/domaines', [PublicPageController::class, 'domaines'])->name('domaines');
Route::get('/equipe', [PublicPageController::class, 'team'])->name('team');
Route::get('/partenaires', [PublicPageController::class, 'partners'])->name('partners');
Route::get('/transparence', [PublicPageController::class, 'transparency'])->name('transparency');
Route::get('/contact', [PublicPageController::class, 'contact'])->name('contact');
Route::post('/contact', [PublicPageController::class, 'submitContact'])->middleware('throttle:5,1')->name('contact.submit');
Route::get('/recherche', [PublicPageController::class, 'search'])->name('search');
Route::get('/sitemap.xml', [SeoController::class, 'sitemap'])->name('sitemap');
Route::get('/robots.txt', [SeoController::class, 'robots'])->name('robots');

Route::middleware('guest')->group(function (): void {
    Route::get('/login', [LoginRegisterController::class, 'showLoginForm'])->name('login');
    Route::post('/login', [LoginRegisterController::class, 'login'])->middleware('throttle:10,1')->name('login.post');
    Route::get('/register', [LoginRegisterController::class, 'showRegistrationForm'])->name('register');
    Route::post('/register', [LoginRegisterController::class, 'register'])->middleware('throttle:10,1')->name('register.post');
});

Route::middleware('auth')->group(function (): void {
    Route::post('/logout', [LoginRegisterController::class, 'logout'])->name('logout');
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard');
    })->middleware('verified');

    Route::get('/email/verify', [LoginRegisterController::class, 'showVerificationNotice'])->name('verification.notice');
    Route::get('/email/verify/{id}/{hash}', [LoginRegisterController::class, 'verify'])
        ->middleware(['signed', 'throttle:6,1'])
        ->name('verification.verify');

    Route::get('/profil', [LoginRegisterController::class, 'profile'])->name('profile');

Route::controller(\App\Http\Controllers\Auth\TwoFactorController::class)->group(function (): void {
    Route::get('/2fa/setup', 'showSetup')->name('2fa.setup');
    Route::post('/2fa/setup', 'setup')->name('2fa.setup.post');
    Route::get('/2fa/setup/show', 'showSetupQr')->name('2fa.setup.show');
    Route::post('/2fa/confirm', 'confirm')->name('2fa.confirm');
    Route::get('/2fa/verify', 'showVerify')->name('2fa.verify');
    Route::post('/2fa/verify', 'verify')->name('2fa.verify.post');
});
});

require __DIR__.'/community.php';
require __DIR__.'/admin.php';
