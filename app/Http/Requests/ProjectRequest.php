<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ProjectRequest extends FormRequest
{
    use ContentTranslationRules;

    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $projectId = $this->route('project')?->id;

        return [
            'slug' => ['required', 'string', 'max:255', Rule::unique('projects', 'slug')->ignore($projectId)],
            'start_date' => ['nullable', 'date'],
            'end_date' => ['nullable', 'date', 'after_or_equal:start_date'],
            'status' => ['required', Rule::in(['draft', 'published', 'archived'])],
            'cover_media_id' => ['nullable', 'integer'],
            'cover_image_url' => ['nullable', 'url', 'max:2048'],
            'created_by' => ['required', 'integer', 'exists:users,id'],
            'seo_title' => ['nullable', 'string', 'max:255'],
            'seo_description' => ['nullable', 'string', 'max:500'],
            'canonical_url' => ['nullable', 'url', 'max:2048'],
            'og_image_media_id' => ['nullable', 'integer'],
            'og_image_url' => ['nullable', 'url', 'max:2048'],
            ...$this->localeRules([
                'title' => ['required', 'string', 'max:255'],
                'description' => ['nullable', 'string'],
                'objectives' => ['nullable', 'string'],
            ]),
        ];
    }
}
