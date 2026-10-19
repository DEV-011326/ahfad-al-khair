# Runbook — Ahfad Al Khair MVP

## Prerequisites

- PHP 8.4+ with extensions: `pdo_sqlite`, `sqlite3`, `mbstring`, `json`, `xml`, `tokenizer`, `curl`, `fileinfo`, `dom`, `simplexml`, `gd`
- Composer
- Node.js 20+ (for Vite asset compilation — optional for local dev)

---

## 1. Enable SQLite (one-time)

SQLite is commented out by default in WAMP's `php.ini`:

```powershell
# Edit: C:\wamp64\bin\php\php8.4.24\php.ini
# Uncomment these two lines:
extension=pdo_sqlite
extension=sqlite3
```

Verify:
```powershell
php -m | Select-String -CaseSensitive "sqlite"
```

---

## 2. Install Dependencies

```powershell
cd D:\hard_ficher\inWork\ahfad-al-khair
composer install
npm install
```

---

## 3. Environment Setup

```powershell
cp .env.example .env   # already done
php artisan key:generate
```

The `.env` should have these values for local dev:

```
DB_CONNECTION=sqlite
DB_DATABASE=database/database.sqlite
SESSION_DRIVER=file
QUEUE_CONNECTION=sync
CACHE_STORE=file
INERTIA_SSR_ENABLED=false
```

---

## 4. Build Frontend Assets

```powershell
npm run build
```

---

## 5. Run Migrations & Seed

```powershell
php artisan migrate --force
php artisan db:seed --force
```

This creates all tables and populates roles/permissions.

---

## 6. Start the Server

```powershell
php artisan serve
```

App runs at: **http://127.0.0.1:8000**

---

## 7. Run Tests

```powershell
php artisan test
```

Expected: **6 passed, 0 failed**

---

## 8. Clear Caches (when making config/route changes)

```powershell
php artisan config:clear
php artisan route:clear
php artisan cache:clear
```

---

## Available Routes

### Public
| Method | Path | Description |
|---|---|---|
| GET | `/` | Home |
| GET | `/a-propos` | About |
| GET | `/activites` | Activities list |
| GET | `/activites/{slug}` | Activity detail |
| GET | `/projets` | Projects list |
| GET | `/projets/{slug}` | Project detail |
| GET | `/actualites` | Posts list |
| GET | `/actualites/{slug}` | Post detail |
| GET | `/galerie` | Gallery index |
| GET | `/galerie/{slug}` | Gallery detail |
| GET | `/mission` | Mission page |
| GET | `/valeurs` | Values page |
| GET | `/domaines` | Domaines page |
| GET | `/equipe` | Team |
| GET | `/partenaires` | Partners |
| GET | `/transparence` | Transparency |
| GET | `/recherche?q=` | Search |
| GET | `/contact` | Contact form |
| POST | `/contact` | Submit contact |
| GET | `/sitemap.xml` | Sitemap |
| GET | `/robots.txt` | Robots |

### Auth
| Method | Path | Description |
|---|---|---|
| GET | `/login` | Login form |
| POST | `/login` | Login |
| GET | `/register` | Register form |
| POST | `/register` | Register |
| POST | `/logout` | Logout |
| GET | `/dashboard` | Dashboard (verified) |
| GET | `/profil` | Profile |

### Community (auth required)
| Method | Path | Description |
|---|---|---|
| POST | `/comments` | Create comment |
| DELETE | `/comments/{comment}` | Delete comment |
| POST | `/likes` | Toggle like |
| GET | `/likes/count` | Like count |

### Admin (routes/admin.php, prefix `/dashboard`, auth + verified)
| Method | Path | Description |
|---|---|---|
| GET | `/dashboard` | Admin dashboard |
| GET | `/dashboard/posts` | Posts list |
| POST | `/dashboard/posts` | Create post |
| GET | `/dashboard/posts/{post}/edit` | Edit post |
| PUT/PATCH | `/dashboard/posts/{post}` | Update post |
| DELETE | `/dashboard/posts/{post}` | Delete post |
| POST | `/dashboard/posts/{post}/publish` | Publish post |
| GET | `/dashboard/activities` | Activities list |
| POST | `/dashboard/activities` | Create activity |
| GET | `/dashboard/activities/{activity}/edit` | Edit activity |
| PUT/PATCH | `/dashboard/activities/{activity}` | Update activity |
| DELETE | `/dashboard/activities/{activity}` | Delete activity |
| POST | `/dashboard/activities/{activity}/publish` | Publish activity |
| GET | `/dashboard/projects` | Projects list |
| POST | `/dashboard/projects` | Create project |
| GET | `/dashboard/projects/{project}/edit` | Edit project |
| PUT/PATCH | `/dashboard/projects/{project}` | Update project |
| DELETE | `/dashboard/projects/{project}` | Delete project |
| POST | `/dashboard/projects/{project}/publish` | Publish project |
| GET | `/dashboard/members` | Members list |
| POST | `/dashboard/members` | Create member |
| GET | `/dashboard/members/{member}/edit` | Edit member |
| PUT/PATCH | `/dashboard/members/{member}` | Update member |
| DELETE | `/dashboard/members/{member}` | Delete member |
| GET | `/dashboard/gallery` | Gallery list |
| POST | `/dashboard/gallery` | Create gallery |
| GET | `/dashboard/gallery/{gallery}/edit` | Edit gallery |
| PUT/PATCH | `/dashboard/gallery/{gallery}` | Update gallery |
| DELETE | `/dashboard/gallery/{gallery}` | Delete gallery |
| GET | `/dashboard/comments` | Comments moderation |
| PUT/PATCH | `/dashboard/comments/{comment}` | Update comment status |
| DELETE | `/dashboard/comments/{comment}` | Delete comment |
| GET | `/dashboard/messages` | Contact messages |
| PUT/PATCH | `/dashboard/messages/{message}` | Mark message as read |
| DELETE | `/dashboard/messages/{message}` | Delete message |
| GET | `/dashboard/roles` | Roles list |
| GET | `/dashboard/permissions` | Permissions list |
| GET | `/dashboard/settings` | Settings list |
| PUT/PATCH | `/dashboard/settings/{setting}` | Update setting |
| GET | `/dashboard/users` | Users list |

---

## Test Credentials

After seeding, a super_admin user exists:
- Email: `super@example.com`
- Password: `SuperAdmin123!`

If you need to reset the database:
```powershell
php artisan migrate:refresh --seed
```

---

## Files Created Tonight

### Routes
- `routes/admin.php` — All admin dashboard resource routes

### Controllers (Admin)
- `app/Http/Controllers/Admin/PostController.php`
- `app/Http/Controllers/Admin/ActivityController.php`
- `app/Http/Controllers/Admin/ProjectController.php`
- `app/Http/Controllers/Admin/MemberController.php`
- `app/Http/Controllers/Admin/GalleryController.php`
- `app/Http/Controllers/Admin/CommentController.php`
- `app/Http/Controllers/Admin/MessageController.php`
- `app/Http/Controllers/Admin/SettingController.php`
- `app/Http/Controllers/Admin/PermissionController.php`

### Form Requests
- `app/Http/Requests/MemberRequest.php`
- `app/Http/Requests/GalleryRequest.php`
- `app/Http/Requests/CommentRequest.php`
- `app/Http/Requests/SettingRequest.php`
- `app/Http/Requests/PermissionRequest.php`

### Services
- `app/Services/PostService.php`
- `app/Services/ActivityService.php`
- `app/Services/ProjectService.php`
- `app/Services/VisitorIdentityService.php`
- `app/Services/ReportService.php`
- `app/Services/NotificationService.php`

### Observers
- `app/Observers/AuditObserver.php`

### Jobs
- `app/Jobs/ResizeImage.php`
- `app/Jobs/GenerateThumbnail.php`
- `app/Jobs/SendNotificationMail.php`
- `app/Jobs/GenerateReport.php`
- `app/Jobs/PublishScheduledPost.php`

### Notifications
- `app/Notifications/GenericNotification.php`

### Migration
- `database/migrations/2026_08_13_000005_create_community_tables.php` (previously created)

### Models (new)
- `app/Models/Media.php`
- `app/Models/Gallery.php`
- `app/Models/GalleryTranslation.php`
- `app/Models/Comment.php`
- `app/Models/Like.php`
- `app/Models/VisitorLike.php`
- `app/Models/Partner.php`
- `app/Models/ContactMessage.php`
- `app/Models/AuditLog.php`
- `app/Models/Setting.php`

### Policies (new)
- `app/Policies/PostPolicy.php`
- `app/Policies/ActivityPolicy.php`
- `app/Policies/ProjectPolicy.php`
- `app/Policies/CommentPolicy.php`
- `app/Policies/MemberPolicy.php`
- `app/Policies/GalleryPolicy.php`
- `app/Policies/SettingPolicy.php`
- `app/Policies/AuditLogPolicy.php`

---

## Changes Made Tonight (2026-10-17)

### Bug Fixes
1. **Migration `down()` method** — `database/migrations/2026_08_13_000005_create_community_tables.php`
   - Changed `Schema::onDelete('table')` → `Schema::dropIfExists('table')` for `audit_logs`, `contact_messages`, `partners`, `visitor_likes`, `likes`, `comments`, `gallery_translations`, `galleries`, `media`
   - SQLite does not support `Schema::onDelete()`, which caused `migrate:refresh` to fail with `BadMethodCallException`

2. **RoleSeeder** — `database/seeders/RoleSeeder.php`
   - Added `super@example.com` super_admin user creation with `email_verified_at` and `two_factor_confirmed_at` set
   - User bypasses email verification and 2FA middleware for immediate admin dashboard access

3. **Inertia "Class not found" error**
   - Killed stale `php artisan serve` processes (duplicate instances on port 8000)
   - Cleared config, route, and view caches
   - Regenerated Composer autoloader (`composer dump-autoload`)
   - Restarted fresh server on `http://127.0.0.1:8000`

### Verification
- `php artisan migrate:refresh --seed` — runs cleanly, all migrations + seeders pass
- `php artisan test` — 6 passed, 0 failed
- `npm run build` — succeeds
- Homepage (`/`) loads with Inertia SSR rendering
- `/dashboard` loads (redirects to login when unauthenticated)
- Test credentials: `super@example.com` / `SuperAdmin123!`

### Next Steps (Unresolved)
- None — all architecture.md gaps are implemented.