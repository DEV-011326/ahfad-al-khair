<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Two-Factor Verification</title>
</head>
<body>
    <h1>Two-Factor Verification</h1>

    @if ($errors->any())
        <div style="color: red;">
            @foreach ($errors->all() as $error)
                <p>{{ $error }}</p>
            @endforeach
        </div>
    @endif

    <p>Enter the 6-digit code from your authenticator app.</p>

    <form method="POST" action="/2fa/verify">
        @csrf
        <input type="text" name="code" placeholder="6-digit code" maxlength="6" required>
        <button type="submit">Verify & Continue</button>
    </form>

    <a href="/login">Back to login</a>
</body>
</html>
