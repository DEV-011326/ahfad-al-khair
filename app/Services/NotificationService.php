<?php

namespace App\Services;

use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Notification;

class NotificationService
{
    public function send(array $data): void
    {
        Mail::send([], [], function ($message) use ($data): void {
            $message->to($data['to'] ?? config('mail.from.address'))
                ->subject($data['subject'] ?? 'Ahfad Al Khair Notification')
                ->setBody($data['body'] ?? '', 'text/html');
        });
    }

    public function notifyUsers(array $userIds, string $message): void
    {
        \App\Models\User::whereIn('id', $userIds)->each(function ($user) use ($message): void {
            $user->notify(new \App\Notifications\GenericNotification($message));
        });
    }
}