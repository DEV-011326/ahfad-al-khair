<?php

namespace App\Services;

use App\Enums\ContentStatus;
use App\Models\Activity;
use App\Models\ActivityTranslation;
use Illuminate\Database\Eloquent\Model;
use InvalidArgumentException;

class ActivityService
{
    public function create(array $data): Activity
    {
        $translations = $data['translations'] ?? [];

        unset($data['translations']);

        $activity = Activity::create($data);

        foreach ($translations as $locale => $fields) {
            $activity->translations()->create(array_merge(['locale' => $locale], $fields));
        }

        return $activity;
    }

    public function update(Model $activity, array $data): Activity
    {
        $translations = $data['translations'] ?? [];

        unset($data['translations']);

        $activity->update($data);

        foreach ($translations as $locale => $fields) {
            ActivityTranslation::updateOrCreate(
                ['activity_id' => $activity->id, 'locale' => $locale],
                $fields
            );
        }

        return $activity->fresh();
    }

    public function publish(Activity $activity): Activity
    {
        if ($activity->status === ContentStatus::Archived) {
            throw new InvalidArgumentException('Archived content cannot be published.');
        }

        $activity->update(['status' => 'published', 'published_at' => now()]);

        return $activity->fresh();
    }
}