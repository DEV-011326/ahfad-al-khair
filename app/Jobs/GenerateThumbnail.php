<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class GenerateThumbnail implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public function __construct(protected string $path) {}

    public function handle(): void
    {
        $thumbnailWidth = 150;
        $thumbnailHeight = 150;

        $image = @imagecreatefromstring(file_get_contents($this->path));

        if ($image === false) {
            return;
        }

        $originalWidth = imagesx($image);
        $originalHeight = imagesy($image);

        $thumbnail = imagecreatetruecolor($thumbnailWidth, $thumbnailHeight);

        if ($originalWidth > $originalHeight) {
            $ratio = $thumbnailHeight / $originalHeight;
            $newWidth = (int) ($originalWidth * $ratio);
            $offsetX = (int) (($thumbnailWidth - $newWidth) / 2);
            imagecopyresampled(
                $thumbnail, $image,
                $offsetX, 0, 0, 0,
                $newWidth, $thumbnailHeight,
                $originalWidth, $originalHeight
            );
        } else {
            $ratio = $thumbnailWidth / $originalWidth;
            $newHeight = (int) ($originalHeight * $ratio);
            $offsetY = (int) (($thumbnailHeight - $newHeight) / 2);
            imagecopyresampled(
                $thumbnail, $image,
                0, $offsetY, 0, 0,
                $thumbnailWidth, $newHeight,
                $originalWidth, $originalHeight
            );
        }

        $pathInfo = pathinfo($this->path);
        $thumbPath = $pathInfo['dirname'] . '/' . $pathInfo['filename'] . '_thumb.' . $pathInfo['extension'];

        $success = match (mime_content_type($this->path)) {
            'image/png' => imagepng($thumbnail, $thumbPath),
            'image/gif' => imagegif($thumbnail, $thumbPath),
            default => imagejpeg($thumbnail, $thumbPath, 85),
        };

        imagedestroy($image);
        imagedestroy($thumbnail);

        if (! $success) {
            \Illuminate\Support\Facades\Log::error("Failed to generate thumbnail: {$this->path}");
        }
    }
}