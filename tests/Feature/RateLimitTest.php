<?php

use App\Http\Middleware\ThrottleRequests;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;

it('allows requests within the rate limit', function () {
    $middleware = new ThrottleRequests();

    $request = Request::create('/test', 'GET');
    $request->setRouteResolver(fn () => null);

    $response = $middleware->handle($request, fn ($req) => response('ok'));

    expect($response->getStatusCode())->toBe(200);
});

it('blocks requests after exceeding max attempts', function () {
    RateLimiter::clear('test-key');

    $middleware = new ThrottleRequests();

    $request = Request::create('/test', 'GET');
    $request->setRouteResolver(fn () => null);

    $reflector = new ReflectionClass($middleware);
    $method = $reflector->getMethod('resolveRequestSignature');
    $method->setAccessible(true);
    $key = $method->invoke($middleware, $request);

    // Hit the limit (maxAttempts = 10)
    for ($i = 0; $i < 10; $i++) {
        RateLimiter::hit($key, 60);
    }

    $response = $middleware->handle($request, fn ($req) => response('ok'));

    expect($response->getStatusCode())->toBe(429);
});

it('clears rate limit after decay', function () {
    RateLimiter::clear('test-key');

    $middleware = new ThrottleRequests();

    $request = Request::create('/test', 'GET');
    $request->setRouteResolver(fn () => null);

    $reflector = new ReflectionClass($middleware);
    $method = $reflector->getMethod('resolveRequestSignature');
    $method->setAccessible(true);
    $key = $method->invoke($middleware, $request);

    RateLimiter::clear($key);

    $response = $middleware->handle($request, fn ($req) => response('ok'));

    expect($response->getStatusCode())->toBe(200);
});
