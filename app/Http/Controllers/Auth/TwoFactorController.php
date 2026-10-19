<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

class TwoFactorController extends Controller
{
    public function showSetup(Request $request): View|RedirectResponse
    {
        $user = $request->user();

        if (! $user || ! ($user->hasRole('admin') || $user->hasRole('super_admin'))) {
            return redirect('/dashboard');
        }

        if ($user->two_factor_confirmed_at) {
            return redirect('/dashboard');
        }

        return view('auth.two-factor-setup', ['user' => $user]);
    }

    public function setup(Request $request): RedirectResponse
    {
        $user = $request->user();

        if (! $user || ! ($user->hasRole('admin') || $user->hasRole('super_admin'))) {
            return redirect('/dashboard');
        }

        if ($user->two_factor_confirmed_at) {
            return redirect('/dashboard');
        }

        $request->validate([
            'confirm' => ['required', 'boolean'],
        ]);

        $secret = Str::random(32);
        $base32Secret = $this->toBase32($secret);

        $request->session()->put('2fa_setup_secret', $base32Secret);
        $request->session()->put('2fa_setup_user_id', $user->id);

        return redirect('/2fa/setup/show');
    }

    public function showSetupQr(Request $request): View
    {
        $user = $request->user();
        $secret = $request->session()->get('2fa_setup_secret');

        if (! $user || ! $secret) {
            return redirect('/2fa/setup');
        }

        $otpAuthUrl = 'otpauth://totp/' . urlencode('Ahfad Al Khair:' . $user->email) .
            '?secret=' . $secret .
            '&issuer=' . urlencode('Ahfad Al Khair');

        return view('auth.two-factor-setup-qr', [
            'user' => $user,
            'secret' => $secret,
            'otpAuthUrl' => $otpAuthUrl,
        ]);
    }

    public function confirm(Request $request): RedirectResponse
    {
        $user = $request->user();

        if (! $user || ! ($user->hasRole('admin') || $user->hasRole('super_admin'))) {
            return redirect('/dashboard');
        }

        if ($user->two_factor_confirmed_at) {
            return redirect('/dashboard');
        }

        $request->validate([
            'code' => ['required', 'string', 'size:6'],
        ]);

        $secret = $request->session()->get('2fa_setup_secret');

        if (! $secret) {
            return back()->withErrors(['code' => 'No setup session found. Please start over.']);
        }

        $now = now();
        $currentCode = $this->generateTotp($secret, $now);
        $previousCode = $this->generateTotp($secret, $now->copy()->subMinute());

        if ($request->code !== $currentCode && $request->code !== $previousCode) {
            return back()->withErrors(['code' => 'Invalid verification code.']);
        }

        $user->update([
            'two_factor_secret' => $secret,
            'two_factor_confirmed_at' => now(),
        ]);

        $request->session()->forget('2fa_setup_secret');
        $request->session()->forget('2fa_setup_user_id');

        return redirect('/dashboard')->with('success', 'Two-factor authentication is now active.');
    }

    public function showVerify(Request $request): View|RedirectResponse
    {
        $user = $request->user();

        if (! $user) {
            return redirect('/login');
        }

        if ($user->two_factor_confirmed_at || ! ($user->hasRole('admin') || $user->hasRole('super_admin'))) {
            return redirect('/dashboard');
        }

        $pendingUserId = $request->session()->get('2fa_pending_user_id');

        if (! $pendingUserId || $pendingUserId !== $user->id) {
            return redirect('/login');
        }

        return view('auth.two-factor-verify', ['user' => $user]);
    }

    public function verify(Request $request): RedirectResponse
    {
        $user = $request->user();

        if (! $user) {
            return redirect('/login');
        }

        $pendingUserId = $request->session()->get('2fa_pending_user_id');

        if (! $pendingUserId || $pendingUserId !== $user->id) {
            return redirect('/login');
        }

        $request->validate([
            'code' => ['required', 'string', 'size:6'],
        ]);

        $secret = $user->two_factor_secret;

        if (! $secret) {
            return redirect('/login');
        }

        $now = now();
        $currentCode = $this->generateTotp($secret, $now);
        $previousCode = $this->generateTotp($secret, $now->copy()->subMinute());

        if ($request->code !== $currentCode && $request->code !== $previousCode) {
            return back()->withErrors(['code' => 'Invalid verification code.']);
        }

        $request->session()->forget('2fa_pending_user_id');

        return redirect('/dashboard');
    }

    protected function toBase32(string $data): string
    {
        $base32Chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
        $bits = '';
        $result = '';

        for ($i = 0; $i < strlen($data); $i++) {
            $bits .= str_pad(decbin(ord($data[$i])), 8, '0', STR_PAD_LEFT);
        }

        for ($i = 0; $i < strlen($bits); $i += 5) {
            $chunk = substr($bits, $i, 5);
            if (strlen($chunk) < 5) {
                $chunk = str_pad($chunk, 5, '0');
            }
            $result .= $base32Chars[bindec($chunk)];
        }

        return $result;
    }

    protected function generateTotp(string $secret, \DateTimeInterface $time): string
    {
        $timeStep = (int) floor($time->getTimestamp() / 30);
        $secret = base64_encode($this->base32Decode($secret));

        $packedTime = pack('N*', 0) . pack('N*', $timeStep);
        $hash = hash_hmac('sha1', $packedTime, base64_decode($secret), true);

        $offset = ord(substr($hash, -1)) & 0x0F;
        $binary = substr($hash, $offset, 4);
        $value = unpack('N', $binary)[1] & 0x7FFFFFFF;

        return str_pad((string) ($value % 1000000), 6, '0', STR_PAD_LEFT);
    }

    protected function base32Decode(string $data): string
    {
        $base32Chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
        $bits = '';
        $result = '';

        for ($i = 0; $i < strlen($data); $i++) {
            $pos = strpos($base32Chars, $data[$i]);
            if ($pos === false) {
                continue;
            }
            $bits .= str_pad(decbin($pos), 5, '0', STR_PAD_LEFT);
        }

        for ($i = 0; $i < strlen($bits); $i += 8) {
            $chunk = substr($bits, $i, 8);
            if (strlen($chunk) < 8) {
                break;
            }
            $result .= chr(bindec($chunk));
        }

        return $result;
    }
}
