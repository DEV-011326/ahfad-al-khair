<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ActivityCategoryTranslation extends Model
{
    protected $fillable = ['locale', 'name', 'description'];

    /**
     * @return BelongsTo<ActivityCategory, $this>
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(ActivityCategory::class, 'activity_category_id');
    }
}
