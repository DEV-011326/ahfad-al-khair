<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;

class ThrottleRequests
{
    /**
     * Handle an incoming request.
     *
     * @param  array<string, mixed>  $parameters
     */
    public function handle(Request $request, Closure $next, ...$params): mixed
    {
        $maxAttempts = 10;
        $decayMinutes = 1;

        if (count($params) >= 1) {
            $maxAttempts = (int) $params[0];
        }
        if (count($params) >= 2) {
            $decayMinutes = (int) $params[1];
        }

        $key = $this->resolveRequestSignature($request);

        if (RateLimiter::tooManyAttempts($key, $maxAttempts)) {
            return response('Too many requests.', 429);
        }

        RateLimiter::hit($key, $decayMinutes * 60);

        return $next($request);
    }

    /**
     * Resolve the request signature for rate limiting.
     */
    protected function resolveRequestSignature(Request $request): string
    {
        return sha1(implode('|', [
            $request->ip(),
            $request->route()?->getName() ?? $request->path(),
        ]));
    }
}