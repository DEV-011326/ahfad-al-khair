<?php

namespace App\Services;

use App\Enums\ContentStatus;
use App\Models\Project;
use Illuminate\Database\Eloquent\Model;
use InvalidArgumentException;

class ProjectService
{
    public function create(array $data): Project
    {
        return Project::create($data);
    }

    public function update(Model $project, array $data): Project
    {
        $project->update($data);

        return $project->fresh();
    }

    public function moveToDraft(Project $project): Project
    {
        if ($project->status === ContentStatus::Archived) {
            throw new InvalidArgumentException('Archived content cannot be moved back to draft.');
        }

        $project->update(['status' => 'draft', 'published_at' => null]);

        return $project->fresh();
    }
}