<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class EnsureTwoFactor
{
    public function handle(Request $request, Closure $next): mixed
    {
        $user = Auth::user();

        if ($user && ($user->hasRole('admin') || $user->hasRole('super_admin')) && ! $user->two_factor_confirmed_at) {
            Auth::logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            abort(403, 'Two-factor authentication is required for this account.');
        }

        return $next($request);
    }
}
