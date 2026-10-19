<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Two-Factor Setup</title>
</head>
<body>
    <h1>Two-Factor Authentication Setup</h1>

    @if ($errors->any())
        <div style="color: red;">
            @foreach ($errors->all() as $error)
                <p>{{ $error }}</p>
            @endforeach
        </div>
    @endif

    <form method="POST" action="/2fa/setup">
        @csrf
        <p>Enable two-factor authentication for your account.</p>
        <button type="submit" name="confirm" value="true">Set up 2FA</button>
    </form>

    <a href="/dashboard">Cancel</a>
</body>
</html>
