<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\AsArrayCollection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\Relations\MorphTo;

class Media extends Model
{
    use HasFactory;

    protected $fillable = [
        'mediable_type',
        'mediable_id',
        'gallery_id',
        'disk',
        'path',
        'mime_type',
        'size',
        'width',
        'height',
        'caption',
        'alt_text',
        'order',
        'created_by',
    ];

    protected $casts = [
        'size' => 'integer',
        'width' => 'integer',
        'height' => 'integer',
        'order' => 'integer',
    ];

    public function mediable(): MorphTo
    {
        return $this->morphTo();
    }

    public function gallery()
    {
        return $this->belongsTo(Gallery::class);
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function url(): string
    {
        return '/storage/'.$this->path;
    }
}