<?php

namespace App\Http\Requests;

trait ContentTranslationRules
{
    /**
     * @return array<string, list<string>>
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
