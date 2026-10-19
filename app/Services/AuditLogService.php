<?php

namespace App\Services;

use App\Models\AuditLog;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;

class AuditLogService
{
    public function __construct(protected Request $request) {}

    public function log(
        ?int $userId,
        string $action,
        ?Model $model = null,
        ?array $oldValues = null,
        ?array $newValues = null
    ): AuditLog {
        return AuditLog::create([
            'user_id' => $userId,
            'action' => $action,
            'model_type' => $model?->getMorphClass(),
            'model_id' => $model?->id,
            'old_values' => $oldValues,
            'new_values' => $newValues,
            'ip_address_hash' => $this->hashIp(),
            'user_agent' => $this->request->userAgent(),
        ]);
    }

    public function logCreated(?int $userId, Model $model): AuditLog
    {
        return $this->log($userId, 'created', $model, null, $model->getAttributes());
    }

    public function logUpdated(?int $userId, Model $model, array $oldValues): AuditLog
    {
        return $this->log($userId, 'updated', $model, $oldValues, $model->getAttributes());
    }

    public function logDeleted(?int $userId, Model $model): AuditLog
    {
        return $this->log($userId, 'deleted', $model, $model->getAttributes(), null);
    }

    protected function hashIp(): string
    {
        return hash('sha256', ($this->request->ip() ?? '') . config('app.key'));
    }
}