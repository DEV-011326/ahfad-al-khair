<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $user = $request->user();
        $locale = $request->query('locale', $request->session()->get('locale', 'ar'));
        $locale = in_array($locale, ['ar', 'fr'], true) ? $locale : 'ar';
        $request->session()->put('locale', $locale);
        app()->setLocale($locale);

        return array_merge(parent::share($request), [
            'locale' => $locale,
            'auth' => [
                'user' => $user ? [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'roles' => $user->roles()->pluck('name')->toArray(),
                ] : null,
            ],
        ]);
    }
}
