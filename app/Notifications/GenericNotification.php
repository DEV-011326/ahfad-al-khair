<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class GenericNotification extends Notification
{
    use Queueable;

    public function __construct(protected string $message) {}

    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): \Illuminate\Mail\Mailable
    {
        return new \Illuminate\Mail\Mailable()
            ->subject('Ahfad Al Khair Notification')
            ->view('emails.generic', ['message' => $this->message]);
    }

    public function toArray(object $notifiable): array
    {
        return ['message' => $this->message];
    }
}