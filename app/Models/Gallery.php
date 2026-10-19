<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\AsArrayCollection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Gallery extends Model
{
    use HasFactory;

    protected $fillable = ['slug', 'cover_media_id', 'order'];

    protected $casts = ['order' => 'integer'];

    public function cover(): HasOne
    {
        return $this->hasOne(Media::class, 'cover_media_id');
    }

    public function media(): HasMany
    {
        return $this->hasMany(Media::class)->orderBy('order');
    }

    public function translations(): HasMany
    {
        return $this->hasMany(GalleryTranslation::class);
    }

    public function translation(?string $locale = null): ?GalleryTranslation
    {
        $locale ??= app()->getLocale();

        return $this->translations()
            ->where('locale', $locale)
            ->first()
            ?? $this->translations()
                ->where('locale', config('app.fallback_locale', 'ar'))
                ->first();
    }
}