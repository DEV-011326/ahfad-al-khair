<?php

namespace App\Observers;

use App\Models\AuditLog;
use Illuminate\Database\Eloquent\Model;

class AuditObserver
{
    public function created(Model $model): void
    {
        AuditLog::create([
            'user_id' => auth()->id(),
            'action' => 'created',
            'model_type' => $model->getMorphClass(),
            'model_id' => $model->id,
            'new_values' => $model->getAttributes(),
            'ip_address_hash' => hash('sha256', (request()->ip() ?? '') . config('app.key')),
            'user_agent' => request()->userAgent(),
        ]);
    }

    public function updated(Model $model): void
    {
        AuditLog::create([
            'user_id' => auth()->id(),
            'action' => 'updated',
            'model_type' => $model->getMorphClass(),
            'model_id' => $model->id,
            'old_values' => $model->getOriginal(),
            'new_values' => $model->getAttributes(),
            'ip_address_hash' => hash('sha256', (request()->ip() ?? '') . config('app.key')),
            'user_agent' => request()->userAgent(),
        ]);
    }

    public function deleted(Model $model): void
    {
        AuditLog::create([
            'user_id' => auth()->id(),
            'action' => 'deleted',
            'model_type' => $model->getMorphClass(),
            'model_id' => $model->id,
            'old_values' => $model->getAttributes(),
            'ip_address_hash' => hash('sha256', (request()->ip() ?? '') . config('app.key')),
            'user_agent' => request()->userAgent(),
        ]);
    }
}