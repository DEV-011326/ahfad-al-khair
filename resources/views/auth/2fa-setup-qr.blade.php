<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Two-Factor Setup - QR Code</title>
</head>
<body>
    <h1>Scan QR Code with Authenticator App</h1>

    @if ($errors->any())
        <div style="color: red;">
            @foreach ($errors->all() as $error)
                <p>{{ $error }}</p>
            @endforeach
        </div>
    @endif

    <p>Secret key: <code>{{ $secret }}</code></p>

    <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data={{ urlencode($otpAuthUrl) }}" alt="QR Code">

    <h3>Verify Setup</h3>
    <form method="POST" action="/2fa/confirm">
        @csrf
        <input type="text" name="code" placeholder="6-digit code" maxlength="6" required>
        <button type="submit">Confirm & Enable 2FA</button>
    </form>

    <a href="/2fa/setup">Back</a>
</body>
</html>
