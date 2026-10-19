# Contributing to Ahfad Al Khair

This repository uses Laravel 13 with Sail, Inertia, and React. The security model is backend-first: authorization is enforced in policies and middleware, not in React or Blade templates.

## Local Setup with Sail

Use Sail to run the application locally and execute tests:

```bash
./vendor/bin/sail up -d
./vendor/bin/sail artisan key:generate
./vendor/bin/sail artisan migrate --force
./vendor/bin/sail artisan db:seed
```

## Running Tests

```bash
./vendor/bin/sail artisan test
```

## Style and Static Checks

The project uses Laravel Pint and PHPStan:

```bash
./vendor/bin/pint --test
./vendor/bin/phpstan analyse --memory-limit=1G
```

## What to Edit

- `app/Models`: Eloquent models and RBAC helpers
- `app/Policies`: authorization rules
- `database/migrations`: schema changes
- `database/seeders`: RBAC seed data
- `app/Http/Middleware`: auth/2FA enforcement
- `tests/Feature`: functional authorization tests

## Important Security Notes

- Passwords must always be hashed with Laravel's built-in hashing.
- Sessions must be invalidated on logout.
- All authorization decisions must happen in backend policies or middleware.
- `RolePermissionSeeder` defines the permission matrix for `super_admin`, `admin`, `editor`, `member`, and `user`.
