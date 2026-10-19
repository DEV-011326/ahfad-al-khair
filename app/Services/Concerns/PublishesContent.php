<?php

namespace App\Services\Concerns;

use App\Enums\ContentStatus;
use Illuminate\Database\Eloquent\Model;
use InvalidArgumentException;

trait PublishesContent
{
    public function publish(Model $model): Model
    {
        if ($model->status === ContentStatus::Archived) {
            throw new InvalidArgumentException('Archived content cannot be published.');
        }

        $model->forceFill([
            'status' => ContentStatus::Published,
            'published_at' => $model->published_at ?? now(),
        ])->save();

        return $model->refresh();
    }

    public function moveToDraft(Model $model): Model
    {
        if ($model->status === ContentStatus::Archived) {
            throw new InvalidArgumentException('Archived content cannot be moved back to draft.');
        }

        $model->forceFill([
            'status' => ContentStatus::Draft,
            'published_at' => null,
        ])->save();

        return $model->refresh();
    }

    public function archive(Model $model): Model
    {
        $model->forceFill([
            'status' => ContentStatus::Archived,
        ])->save();

        return $model->refresh();
    }
}
