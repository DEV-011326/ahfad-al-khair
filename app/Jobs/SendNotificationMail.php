<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class SendNotificationMail implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public function __construct(protected string $to, protected string $subject, protected string $body) {}

    public function handle(): void
    {
        \Illuminate\Support\Facades\Mail::raw($this->body, function ($message) {
            $message->to($this->to)->subject($this->subject);
        });
    }
}