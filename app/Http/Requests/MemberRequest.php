<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rule;

class MemberRequest extends FormRequest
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
        $memberId = $this->route('member')?->id;

        return [
            'user_id' => ['required', 'integer', 'exists:users,id', Rule::unique('members', 'user_id')->ignore($memberId)],
            'membership_number' => ['required', 'string', 'max:50', Rule::unique('members', 'membership_number')->ignore($memberId)],
            'position' => ['required', 'string', 'max:255'],
            'joined_at' => ['required', 'date'],
            'status' => ['required', Rule::in(['active', 'inactive', 'suspended'])],
            'bio' => ['nullable', 'string', 'max:2000'],
            'photo_media_id' => ['nullable', 'integer', 'exists:media,id'],
        ];
    }
}