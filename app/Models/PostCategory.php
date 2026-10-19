<?php

namespace App\Models;

use App\Models\Concerns\HasLocalizedTranslation;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PostCategory extends Model
{
    use HasFactory, HasLocalizedTranslation;

    protected $fillable = ['slug', 'order'];

    /**
     * @return HasMany<PostCategoryTranslation, $this>
     */
    public function translations(): HasMany
    {
        return $this->hasMany(PostCategoryTranslation::class);
    }

    /**
     * @return HasMany<Post, $this>
     */
    public function posts(): HasMany
    {
        return $this->hasMany(Post::class, 'category_id');
    }
}
