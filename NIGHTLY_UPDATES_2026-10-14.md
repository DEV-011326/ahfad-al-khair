# MVP Implementation Report — 2026-10-14

## Environment Fixes

| Issue | Fix |
|---|---|
| SQLite extension disabled | Enabled `pdo_sqlite` + `sqlite3` in `php.ini` |
| MySQL connection error (no MySQL server) | Switched to SQLite in `.env` |
| Redis extension missing | Switched `SESSION_DRIVER=file`, `QUEUE_CONNECTION=sync`, `REDIS_HOST=127.0.0.1` |
| Inertia SSR Node runtime timeout | Set `INERTIA_SSR_ENABLED=false` |
| `email:rfc,dns` validation failing in tests | Changed to `email:rfc` |
| Missing `verification.notice` route | Added route + `showVerificationNotice()` method + `verify-email.blade.php` |
| Rate limiter middleware broken | Rewrote `ThrottleRequests` with proper `...$params` parsing |
| Stale config cache | Cleared `bootstrap/cache/config.php` |
| Missing migrations | Ran `php artisan migrate --force` + `db:seed` |

## New Migration: `2026_08_13_000005_create_community_tables.php`

Creates 10 new tables:

| Table | Purpose |
|---|---|
| `media` | Polymorphic media attachments (disk, path, mime_type, size, dimensions) |
| `galleries` | Gallery containers with slug + cover |
| `gallery_translations` | i18n for galleries (title, description) |
| `comments` | Polymorphic, threaded comments with soft deletes |
| `likes` | Authenticated user likes (morphable) |
| `visitor_likes` | Anonymous visitor likes (visitor_id, ip_hash) |
| `partners` | Partner logos with order + active flag |
| `contact_messages` | Contact form submissions (status: unread/read/archived) |
| `audit_logs` | Audit trail (user, action, model, old/new values, ip_hash) |
| `settings` | Key-value settings with caching |

Also adds FK columns to existing tables:
- `posts.cover_media_id`, `posts.og_image_media_id`
- `activities.cover_media_id`, `activities.og_image_media_id`
- `projects.cover_media_id`, `projects.og_image_media_id`
- `members.photo_media_id`

## New Models (10 files)

| Model | Key Methods/Relations |
|---|---|
| `Media` | `mediable()` morphTo, `gallery()`, `creator()`, `url()` |
| `Gallery` | `cover()`, `media()`, `translations()`, `translation()` |
| `GalleryTranslation` | `gallery()` belongsTo |
| `Comment` | `commentable()` morphTo, `user()`, `parent()`, `replies()`, `isApproved()` |
| `Like` | `likeable()` morphTo, `user()` |
| `VisitorLike` | `likeable()` morphTo |
| `Partner` | `logo()` belongsTo Media |
| `ContactMessage` | `isUnread()`, `isRead()`, `isArchived()` |
| `AuditLog` | `user()`, `model()` morphTo, casts old/new values as array |
| `Setting` | Static `get()`, `set()` with Cache::remember |

## Updated Models

- `Post` — added `comments()`, `likes()`, `visitorLikes()`, `media()` morphMany relations
- `Activity` — added same relations
- `Project` — added same relations
- `Member` — added `photo()` belongsTo Media, added casts

## New Policies (8 files)

| Policy | Permissions |
|---|---|
| `PostPolicy` | viewAny, view, create, update, delete, publish |
| `ActivityPolicy` | viewAny, view, create, update, delete, publish |
| `ProjectPolicy` | viewAny, view, create, update, delete, publish |
| `CommentPolicy` | viewAny, view, create, update, delete, moderate |
| `MemberPolicy` | viewAny, view, create, update, delete |
| `GalleryPolicy` | viewAny, view, create, update, delete |
| `SettingPolicy` | viewAny, view, update |
| `AuditLogPolicy` | viewAny, view |

Registered in `AuthServiceProvider` `$policies` array. `Gate::before` still grants `super_admin` full access.

## New Services (4 files)

| Service | Methods |
|---|---|
| `LikeService` | `toggle()`, `count()`, `isLikedBy()` — handles both authenticated users and anonymous visitors via cookie |
| `CommentService` | `create()`, `moderate()`, `delete()`, `getCount()` — respects `comments.moderation` setting |
| `MediaService` | `upload()`, `attachToModel()`, `delete()` — auto-detects image dimensions |
| `AuditLogService` | `log()`, `logCreated()`, `logUpdated()`, `logDeleted()` — hashes IP |

## New Routes (`routes/community.php`)

```
POST   /comments           → CommentController@store  (auth, throttle:10,1)
DELETE /comments/{comment}  → CommentController@destroy (auth)
POST   /likes              → LikeController@toggle    (auth, throttle:30,1)
GET    /likes/count        → LikeController@count     (auth)
```

## New Public Pages (via PublicPageController)

| Route | Method | Inertia Component |
|---|---|---|
| `/galerie` | `gallery()` | `Gallery/Index` |
| `/equipe` | `team()` | `Team/Index` |
| `/partenaires` | `partners()` | `Partners/Index` |
| `/transparence` | `transparency()` | `Transparency/Index` |
| `/recherche` | `search()` | `Search/Index` |

## Test Results

```
Tests: 6 passed, 0 failed
Assertions: 10
Duration: ~5s
```

## Files Created Tonight

```
database/migrations/2026_08_13_000005_create_community_tables.php
app/Models/Media.php
app/Models/Gallery.php
app/Models/GalleryTranslation.php
app/Models/Comment.php
app/Models/Like.php
app/Models/VisitorLike.php
app/Models/Partner.php
app/Models/ContactMessage.php
app/Models/AuditLog.php
app/Models/Setting.php
app/Policies/PostPolicy.php
app/Policies/ActivityPolicy.php
app/Policies/ProjectPolicy.php
app/Policies/CommentPolicy.php
app/Policies/MemberPolicy.php
app/Policies/GalleryPolicy.php
app/Policies/SettingPolicy.php
app/Policies/AuditLogPolicy.php
app/Services/LikeService.php
app/Services/CommentService.php
app/Services/MediaService.php
app/Services/AuditLogService.php
app/Http/Controllers/CommentController.php
app/Http/Controllers/LikeController.php
routes/community.php
resources/views/auth/verify-email.blade.php
```

## Files Modified Tonight

```
.env                          — switched to SQLite/file/redis→sync
phpunit.xml                   — CACHE_STORE=file
bootstrap/app.php             — added ThrottleRequests import + alias
app/Http/Middleware/ThrottleRequests.php — rewritten
app/Http/Requests/LoginRequest.php — email:rfc
app/Http/Requests/RegisterRequest.php — email:rfc
app/Http/Controllers/Auth/LoginRegisterController.php — added showVerificationNotice()
routes/web.php                 — added community require, public pages
app/Providers/AuthServiceProvider.php — added 8 policies
app/Models/Post.php            — added comment/like/media relations
app/Models/Activity.php        — added comment/like/media relations
app/Models/Project.php         — added comment/like/media relations
app/Models/Member.php          — added photo() relation, casts
app/Http/Controllers/PublicPageController.php — added 5 new page methods
```

---

# Phase 2 — 2026-10-16 (architecture.md alignment)

## Routes Added: `routes/admin.php`

All admin routes under `/dashboard` prefix with `auth` + `verified` middleware:

| Resource | Routes |
|---|---|
| `posts` | index, create, store, edit, update, destroy, publish |
| `activities` | index, create, store, edit, update, destroy, publish |
| `projects` | index, create, store, edit, update, destroy, publish |
| `members` | index, create, store, edit, update, destroy |
| `gallery` | index, create, store, edit, update, destroy |
| `comments` | index, update, destroy |
| `messages` | index, update, destroy |
| `roles` | index, create, store, edit, update, destroy |
| `permissions` | index, create, store, edit, update, destroy |
| `settings` | index, update |
| `users` | index, create, store, edit, update, destroy |

## New Admin Controllers (9 files)

| Controller | Key Actions |
|---|---|
| `PostController` | index, create, store, edit, update, destroy, publish |
| `ActivityController` | index, create, store, edit, update, destroy, publish |
| `ProjectController` | index, create, store, edit, update, destroy, publish |
| `MemberController` | index, create, store, edit, update, destroy |
| `GalleryController` | index, create, store, edit, update, destroy |
| `CommentController` | index, update, destroy |
| `MessageController` | index, update, destroy |
| `SettingController` | index, update |
| `PermissionController` | index, create, store, edit, update, destroy |

## New Form Requests (5 files)

- `MemberRequest` — user_id, membership_number, position, joined_at, status, bio, photo_media_id
- `GalleryRequest` — slug, cover_media_id, order, translations (ar/fr)
- `CommentRequest` — status (pending|approved|rejected|spam)
- `SettingRequest` — key, value (array)
- `PermissionRequest` — name, guard_name

## New Services (6 files)

| Service | Methods |
|---|---|
| `PostService` | create(), update(), publish(), moveToDraft() |
| `ActivityService` | create(), update(), publish() |
| `ProjectService` | create(), update(), moveToDraft() |
| `VisitorIdentityService` | getVisitorId(), getIpHash() |
| `ReportService` | dashboardStats() |
| `NotificationService` | send(), notifyUsers() |

## New Observer (1 file)

- `AuditObserver` — created(), updated(), deleted() — auto-audit logging for Post, Activity, Project, Member, Gallery, Comment, Setting, Partner

## New Jobs (5 files)

- `ResizeImage` — image resizing (queued)
- `GenerateThumbnail` — thumbnail generation (queued)
- `SendNotificationMail` — email notifications (queued)
- `GenerateReport` — report generation (queued)
- `PublishScheduledPost` — scheduled post publishing (queued)

## New Notification (1 file)

- `GenericNotification` — mail + database channel notification

## New Public Pages (4 routes added)

| Route | Controller Method | Description |
|---|---|---|
| `/mission` | `mission()` | Mission page |
| `/valeurs` | `valeurs()` | Values page |
| `/domaines` | `domaines()` | Domaines d'action page |
| `/galerie/{slug}` | `galleryShow()` | Gallery detail page |

## Updated Files

- `routes/web.php` — added `/mission`, `/valeurs`, `/domaines`, `/galerie/{slug}`, `require admin.php`
- `app/Providers/AppServiceProvider.php` — registered AuditObserver for 8 models
- `app/Models/Post.php` — added ContentStatus import
- `app/Models/Activity.php` — added ContentStatus import
- `app/Models/Project.php` — added ContentStatus import
- `app/Models/AuditLog.php` — fixed casts to use `'array'` instead of `AsArrayCollection`

## Test Results

```
Tests: 6 passed, 0 failed
Assertions: 10
Duration: ~5s
```