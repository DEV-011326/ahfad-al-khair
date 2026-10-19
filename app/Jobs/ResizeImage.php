<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class ResizeImage implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public function __construct(protected string $path, protected int $width, protected int $height) {}

    public function handle(): void
    {
        $image = @imagecreatefromstring(file_get_contents($this->path));

        if ($image === false) {
            return;
        }

        $originalWidth = imagesx($image);
        $originalHeight = imagesy($image);

        $resized = imagecreatetruecolor($this->width, $this->height);
        imagecopyresampled(
            $resized,
            $image,
            0, 0, 0, 0,
            $this->width,
            $this->height,
            $originalWidth,
            $originalHeight
        );

        $success = match (mime_content_type($this->path)) {
            'image/png' => imagepng($resized, $this->path),
            'image/gif' => imagegif($resized, $this->path),
            default => imagejpeg($resized, $this->path, 85),
        };

        imagedestroy($image);
        imagedestroy($resized);

        if (! $success) {
            \Illuminate\Support\Facades\Log::error("Failed to resize image: {$this->path}");
        }
    }
}