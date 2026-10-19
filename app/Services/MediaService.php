<?php

namespace App\Services;

use App\Jobs\GenerateThumbnail;
use App\Jobs\ResizeImage;
use App\Models\Media;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Bus;
use Illuminate\Support\Facades\Storage;

class MediaService
{
    public function upload(UploadedFile $file, ?int $parentId = null, ?string $disk = null): Media
    {
        $disk ??= config('filesystems.default');
        $path = $file->store('media', $disk);

        return Media::create([
            'mediable_type' => null,
            'mediable_id' => null,
            'disk' => $disk,
            'path' => $path,
            'mime_type' => $file->getMimeType(),
            'size' => $file->getSize(),
            'width' => $this->getImageDimension($file)?->width,
            'height' => $this->getImageDimension($file)?->height,
            'created_by' => auth()->id(),
        ]);
    }

    public function processImage(Media $media): void
    {
        $disk = config('filesystems.default');
        $path = Storage::disk($disk)->path($media->path);

        if (! file_exists($path)) {
            return;
        }

        Bus::dispatchChain([
            new ResizeImage($media->path, 800, 600),
            new GenerateThumbnail($media->path),
        ]);
    }

    public function attachToModel(Media $media, $model): Media
    {
        $media->update([
            'mediable_type' => $model->getMorphClass(),
            'mediable_id' => $model->id,
        ]);

        return $media->fresh();
    }

    public function delete(Media $media): bool
    {
        \Illuminate\Support\Facades\Storage::disk($media->disk)->delete($media->path);

        return $media->delete();
    }

    protected function getImageDimension(UploadedFile $file): ?object
    {
        if (! str_starts_with($file->getMimeType() ?? '', 'image/')) {
            return null;
        }

        $dimensions = @getimagesize($file->getRealPath());

        if ($dimensions === false) {
            return null;
        }

        return (object) ['width' => $dimensions[0], 'height' => $dimensions[1]];
    }
}