<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('post_categories', function (Blueprint $table): void {
            $table->id();
            $table->string('slug')->unique();
            $table->unsignedInteger('order')->default(0);
            $table->timestamps();
        });

        Schema::create('post_category_translations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('post_category_id')->constrained()->cascadeOnDelete();
            $table->string('locale', 5);
            $table->string('name');
            $table->text('description')->nullable();
            $table->timestamps();
            $table->unique(['post_category_id', 'locale']);
        });

        Schema::create('posts', function (Blueprint $table): void {
            $table->id();
            $table->string('slug')->unique();
            $table->foreignId('category_id')->nullable()->constrained('post_categories')->nullOnDelete();
            $table->foreignId('author_id')->constrained('users')->cascadeOnDelete();
            $table->unsignedBigInteger('cover_media_id')->nullable();
            $table->string('cover_image_url')->nullable();
            $table->string('status')->default('draft')->index();
            $table->timestamp('published_at')->nullable()->index();
            $table->string('seo_title')->nullable();
            $table->text('seo_description')->nullable();
            $table->string('canonical_url')->nullable();
            $table->unsignedBigInteger('og_image_media_id')->nullable();
            $table->string('og_image_url')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('post_translations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('post_id')->constrained()->cascadeOnDelete();
            $table->string('locale', 5);
            $table->string('title');
            $table->text('excerpt')->nullable();
            $table->longText('content');
            $table->timestamps();
            $table->unique(['post_id', 'locale']);
        });

        Schema::create('activity_categories', function (Blueprint $table): void {
            $table->id();
            $table->string('slug')->unique();
            $table->unsignedInteger('order')->default(0);
            $table->timestamps();
        });

        Schema::create('activity_category_translations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('activity_category_id')->constrained()->cascadeOnDelete();
            $table->string('locale', 5);
            $table->string('name');
            $table->text('description')->nullable();
            $table->timestamps();
            $table->unique(['activity_category_id', 'locale']);
        });

        Schema::create('projects', function (Blueprint $table): void {
            $table->id();
            $table->string('slug')->unique();
            $table->date('start_date')->nullable();
            $table->date('end_date')->nullable();
            $table->string('status')->default('draft')->index();
            $table->unsignedBigInteger('cover_media_id')->nullable();
            $table->string('cover_image_url')->nullable();
            $table->foreignId('created_by')->constrained('users')->cascadeOnDelete();
            $table->timestamp('published_at')->nullable()->index();
            $table->string('seo_title')->nullable();
            $table->text('seo_description')->nullable();
            $table->string('canonical_url')->nullable();
            $table->unsignedBigInteger('og_image_media_id')->nullable();
            $table->string('og_image_url')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('project_translations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('project_id')->constrained()->cascadeOnDelete();
            $table->string('locale', 5);
            $table->string('title');
            $table->text('description')->nullable();
            $table->longText('objectives')->nullable();
            $table->timestamps();
            $table->unique(['project_id', 'locale']);
        });

        Schema::create('activities', function (Blueprint $table): void {
            $table->id();
            $table->string('slug')->unique();
            $table->foreignId('category_id')->nullable()->constrained('activity_categories')->nullOnDelete();
            $table->foreignId('project_id')->nullable()->constrained()->nullOnDelete();
            $table->date('date')->nullable()->index();
            $table->string('location')->nullable();
            $table->unsignedInteger('beneficiaries_count')->default(0);
            $table->string('status')->default('draft')->index();
            $table->unsignedBigInteger('cover_media_id')->nullable();
            $table->string('cover_image_url')->nullable();
            $table->foreignId('created_by')->constrained('users')->cascadeOnDelete();
            $table->timestamp('published_at')->nullable()->index();
            $table->string('seo_title')->nullable();
            $table->text('seo_description')->nullable();
            $table->string('canonical_url')->nullable();
            $table->unsignedBigInteger('og_image_media_id')->nullable();
            $table->string('og_image_url')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('activity_translations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('activity_id')->constrained()->cascadeOnDelete();
            $table->string('locale', 5);
            $table->string('title');
            $table->longText('description')->nullable();
            $table->longText('objectives')->nullable();
            $table->longText('results')->nullable();
            $table->timestamps();
            $table->unique(['activity_id', 'locale']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('activity_translations');
        Schema::dropIfExists('activities');
        Schema::dropIfExists('project_translations');
        Schema::dropIfExists('projects');
        Schema::dropIfExists('activity_category_translations');
        Schema::dropIfExists('activity_categories');
        Schema::dropIfExists('post_translations');
        Schema::dropIfExists('posts');
        Schema::dropIfExists('post_category_translations');
        Schema::dropIfExists('post_categories');
    }
};
