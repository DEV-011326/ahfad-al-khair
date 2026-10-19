<?php

namespace App\Services;

use App\Enums\ContentStatus;
use App\Models\Post;
use App\Models\PostTranslation;
use Illuminate\Database\Eloquent\Model;
use InvalidArgumentException;

class PostService
{
    public function create(array $data): Post
    {
        $translations = $data['translations'] ?? [];

        unset($data['translations']);

        $post = Post::create($data);

        foreach ($translations as $locale => $fields) {
            $post->translations()->create(array_merge(['locale' => $locale], $fields));
        }

        return $post;
    }

    public function update(Model $post, array $data): Post
    {
        $translations = $data['translations'] ?? [];

        unset($data['translations']);

        $post->update($data);

        foreach ($translations as $locale => $fields) {
            PostTranslation::updateOrCreate(
                ['post_id' => $post->id, 'locale' => $locale],
                $fields
            );
        }

        return $post->fresh();
    }

    public function publish(Post $post): Post
    {
        if ($post->status === ContentStatus::Archived) {
            throw new InvalidArgumentException('Archived content cannot be published.');
        }

        $post->update(['status' => 'published', 'published_at' => now()]);

        return $post->fresh();
    }

    public function moveToDraft(Post $post): Post
    {
        if ($post->status === ContentStatus::Archived) {
            throw new InvalidArgumentException('Archived content cannot be moved back to draft.');
        }

        $post->update(['status' => 'draft', 'published_at' => null]);

        return $post->fresh();
    }
}