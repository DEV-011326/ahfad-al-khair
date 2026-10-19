<?php

namespace App\Models;

use App\Models\Concerns\HasLocalizedTranslation;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ActivityCategory extends Model
{
    use HasFactory, HasLocalizedTranslation;

    protected $fillable = ['slug', 'order'];

    /**
     * @return HasMany<ActivityCategoryTranslation, $this>
     */
    public function translations(): HasMany
    {
        return $this->hasMany(ActivityCategoryTranslation::class);
    }

    /**
     * @return HasMany<Activity, $this>
     */
    public function activities(): HasMany
    {
        return $this->hasMany(Activity::class, 'category_id');
    }
}
