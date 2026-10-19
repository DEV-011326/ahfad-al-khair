<?php

namespace App\Services;

use Illuminate\Http\Request;

class VisitorIdentityService
{
    public function __construct(protected Request $request) {}

    public function getVisitorId(): string
    {
        $cookie = $this->request->cookie('visitor_id');

        if ($cookie !== null && strlen($cookie) === 64) {
            return $cookie;
        }

        return hash('sha256', ($this->request->ip() ?? '') . random_bytes(16));
    }

    public function getIpHash(): string
    {
        return hash('sha256', ($this->request->ip() ?? '') . config('app.key'));
    }
}