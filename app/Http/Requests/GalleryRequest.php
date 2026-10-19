<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rule;

class GalleryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $galleryId = $this->route('gallery')?->id;

        return [
            'slug' => ['required', 'string', 'max:255', Rule::unique('galleries', 'slug')->ignore($galleryId)],
            'cover_media_id' => ['nullable', 'integer', 'exists:media,id'],
            'order' => ['nullable', 'integer', 'min:0'],
            ...$this->localeRules([
                'title' => ['required', 'string', 'max:255'],
                'description' => ['nullable', 'string'],
            ]),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    protected function localeRules(array $fields): array
    {
        $rules = [
            'translations' => ['required', 'array'],
            'translations.ar' => ['required', 'array'],
            'translations.fr' => ['required', 'array'],
        ];

        foreach (['ar', 'fr'] as $locale) {
            foreach ($fields as $field => $fieldRules) {
                $rules["translations.$locale.$field"] = $fieldRules;
            }
        }

        return $rules;
    }
}