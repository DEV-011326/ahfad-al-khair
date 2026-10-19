<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Role extends Model
{
    /** @use HasFactory<UserFactory> */
    use HasFactory;

    protected $fillable = ['name', 'guard_name'];

    protected $guarded = ['id', 'created_at', 'updated_at'];

    /**
     * @return BelongsToMany<User, $this>
     */
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'role_user');
    }

    /**
     * @return BelongsToMany<Permission, $this>
     */
    public function permissions(): BelongsToMany
    {
        return $this->belongsToMany(Permission::class, 'permission_role');
    }

    public function givePermissionTo(Permission|string $permission): self
    {
        $permissionModel = $permission instanceof Permission ? $permission : Permission::firstOrCreate([
            'name' => $permission,
            'guard_name' => 'web',
        ]);

        if (! $this->permissions()->where('permissions.id', $permissionModel->id)->exists()) {
            $this->permissions()->attach($permissionModel->id);
        }

        return $this;
    }
}
