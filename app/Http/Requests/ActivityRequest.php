<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ActivityRequest extends FormRequest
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
        $activityId = $this->route('activity')?->id;

        return [
            'slug' => ['required', 'string', 'max:255', Rule::unique('activities', 'slug')->ignore($activityId)],
            'category_id' => ['nullable', 'integer', 'exists:activity_categories,id'],
            'project_id' => ['nullable', 'integer', 'exists:projects,id'],
            'date' => ['nullable', 'date'],
            'location' => ['nullable', 'string', 'max:255'],
            'beneficiaries_count' => ['required', 'integer', 'min:0'],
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
                'results' => ['nullable', 'string'],
            ]),
        ];
    }
}
