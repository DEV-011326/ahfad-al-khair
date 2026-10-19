# جمعية أحفاد الخير — Architecture & Design Document

## 1. Analysis Summary

Requirements decompose into three coupled systems sharing one Laravel monolith:
- Public multilingual (AR/FR) content site, guest-accessible.
- Community layer: guest likes, authenticated comments, moderation.
- Admin/management layer: RBAC-driven CRUD, members, media, audit, reports.

Core risks to design against: frontend-only authorization (rejected — backend policies are the only source of truth), naive guest-like tracking via localStorage alone (rejected), flat title_ar/title_fr columns for large content (rejected in favor of translation tables), N+1 queries on card/list pages (mitigated via eager loading + service layer).

## 2. Final Architecture

Monolith: Laravel 13 + Inertia.js + React 19.2 + TypeScript, single deploy unit. No separate REST API/SPA split — no architectural driver justifies the added complexity (no third-party consumers, no mobile app in scope).

```
Browser
  |
  Inertia (React/TS pages, SSR off initially)
  |
Laravel 13 (routes/web.php, routes/admin.php)
  |
  Controllers (thin) -> Form Requests (validation) -> Services (business logic) -> Models
  |
  Policies/Gates (authorization, enforced server-side unconditionally)
  |
MySQL 8 (source of truth) + Redis (cache, queue, session)
  |
Filament (separate panel at /admin, own guard, Filament Resources map to same Models/Policies)
```

Filament is used only for the internal admin panel; the public Inertia app never talks to Filament directly — they share Models, Policies, and the Services layer.

## 3. Database Schema (core tables)

```
users
  id, name, email, email_verified_at, password, role_id (FK, nullable use pivot instead),
  locale_pref, two_factor_secret, two_factor_recovery_codes, two_factor_confirmed_at,
  created_at, updated_at, deleted_at

roles
  id, name (super_admin|admin|editor|member|user), guard_name, created_at, updated_at

permissions
  id, name (e.g. posts.create), guard_name, created_at, updated_at

role_user (pivot: role_id, user_id)
permission_role (pivot: permission_id, role_id)

members
  id, user_id (FK, unique), membership_number (unique), position,
  joined_at, status (active|inactive|suspended), bio, photo_media_id, created_at, updated_at

posts
  id, slug (unique), category_id (FK), author_id (FK users),
  cover_media_id, status (draft|published|archived), published_at,
  seo_title, seo_description, canonical_url, og_image_media_id,
  created_at, updated_at, deleted_at

post_translations
  id, post_id (FK), locale (ar|fr), title, excerpt, content, created_at, updated_at
  unique(post_id, locale)

post_categories / post_category_translations  (same pattern: id/slug + translations table)

activities
  id, slug (unique), category_id (FK activity_categories), project_id (FK projects, nullable),
  date, location, beneficiaries_count, status (draft|published|archived),
  cover_media_id, created_by (FK users), published_at,
  seo_title, seo_description, created_at, updated_at, deleted_at

activity_translations
  id, activity_id (FK), locale, title, description, objectives, results, created_at, updated_at
  unique(activity_id, locale)

activity_categories / activity_category_translations

projects
  id, slug (unique), start_date, end_date, status (planned|active|completed|archived),
  cover_media_id, created_by (FK users), created_at, updated_at, deleted_at

project_translations
  id, project_id (FK), locale, title, description, objectives, created_at, updated_at
  unique(project_id, locale)

comments
  id, commentable_type, commentable_id, user_id (FK, not nullable — comments require auth),
  parent_id (nullable, self-referencing), body,
  status (pending|approved|rejected|spam), created_at, updated_at, deleted_at

likes
  id, likeable_type, likeable_id, user_id (FK), created_at
  unique(user_id, likeable_type, likeable_id)

visitor_likes
  id, likeable_type, likeable_id, visitor_id (uuid, from signed cookie),
  ip_hash (sha256 + app salt, not raw IP), created_at
  unique(visitor_id, likeable_type, likeable_id)

media
  id, mediable_type, mediable_id, gallery_id (nullable FK), disk, path,
  mime_type, size, width, height, caption, alt_text, "order",
  created_by (FK users), created_at, updated_at

galleries
  id, slug (unique), cover_media_id, "order", created_at, updated_at

gallery_translations
  id, gallery_id (FK), locale, title, description

partners
  id, name, logo_media_id, url, "order", created_at, updated_at

contact_messages
  id, name, email, subject, message, status (unread|read|archived),
  ip_hash, created_at, updated_at

notifications  (Laravel's default database notifications table)

audit_logs
  id, user_id (nullable, FK), action, model_type, model_id,
  old_values (json), new_values (json), ip_address_hash, user_agent, created_at

settings
  id, key (unique), value (json), created_at, updated_at
```

Relationship notes:
- `posts`, `activities`, `projects`, `galleries` each have a `*_translations` table (locale-keyed) rather than duplicated `_ar`/`_fr` columns — scales to more locales without schema change.
- `projects hasMany activities` (nullable FK on activities, a project groups activities but activities can stand alone).
- `comments` and `likes`/`visitor_likes` use polymorphic `commentable`/`likeable` so the same mechanism serves posts, activities, and projects without duplicating tables.
- `media` is polymorphic (`mediable_type`/`mediable_id`) plus an optional `gallery_id` for album membership — one media system, not per-model image columns.
- `members.user_id` is unique and nullable-absent — a `members` row always implies a backing `users` row; a `users` row does not imply a `members` row (guest → registered user → official member is enforced by presence/absence of rows, not a status enum on `users`).

## 4. Roles & Permissions Matrix

| Permission | super_admin | admin | editor | member | user |
|---|---|---|---|---|---|
| posts.view/create/update/delete/publish | ✓ | ✓ | ✓ (no delete others') | view only | — |
| activities.* / projects.* | ✓ | ✓ | create/update, no delete | view only | — |
| members.* | ✓ | ✓ | — | view own | — |
| comments.moderate/delete | ✓ | ✓ | ✓ | — | own comment only |
| media.upload/delete | ✓ | ✓ | ✓ | — | — |
| users.view/manage | ✓ | view only | — | — | — |
| roles.manage / permissions.manage | ✓ | — | — | — | — |
| settings.manage | ✓ | — | — | — | — |
| reports.view / audit_logs.view | ✓ | view only | — | — | — |

Enforcement: every mutating controller action resolves through a Policy (`PostPolicy::update($user, $post)` etc.), never a raw `role === 'admin'` check. Permissions are DB rows checked via `$user->can('posts.publish')`, roles are containers of permissions, not the check itself — so granting `editor` a one-off `activities.delete` doesn't require touching code.

## 5. Routes (grouped)

```
Public (routes/web.php) — no auth middleware
  GET  /                          Home
  GET  /a-propos, /mission, /valeurs, /domaines
  GET  /activites, /activites/{slug}
  GET  /projets, /projets/{slug}
  GET  /actualites, /actualites/{slug}
  GET  /galerie, /galerie/{slug}
  GET  /equipe, /partenaires, /transparence
  GET  /contact
  POST /contact                    throttle:contact
  POST /likes/{type}/{id}          guest-or-auth, throttle:likes
  DELETE /likes/{type}/{id}
  GET  /recherche

Auth-gated (auth middleware)
  POST /comments                   auth, throttle:comments
  PATCH/DELETE /comments/{comment} auth + CommentPolicy
  GET/PATCH /profil

routes/admin.php (prefix /dashboard, middleware: auth, verified)
  Resource routes for posts, activities, projects, members, users,
  gallery, comments (moderation), messages, roles, permissions, settings
  each wrapped by its Policy — no ad-hoc role string checks in controllers.

/admin (Filament panel, separate guard/session, mirrors same policies)
```

## 6. Models

```
User            hasOne Member, belongsToMany Role, hasMany Post/Comment/Like/AuditLog
Role            belongsToMany User, belongsToMany Permission
Permission      belongsToMany Role
Member          belongsTo User
Post            belongsTo Category/User(author), hasMany PostTranslation, morphMany Comment/Like/Media
PostTranslation belongsTo Post
Activity        belongsTo ActivityCategory, belongsTo Project (nullable), hasMany ActivityTranslation, morphMany Comment/Like/Media
Project         hasMany Activity, hasMany ProjectTranslation, morphMany Media
Comment         belongsTo User, morphTo commentable, hasMany Comment (replies, self-referencing)
Like            belongsTo User, morphTo likeable
VisitorLike     morphTo likeable (no User relation)
Media           morphTo mediable, belongsTo Gallery (nullable)
Gallery         hasMany Media, hasMany GalleryTranslation
Partner         —
ContactMessage  —
AuditLog        belongsTo User (nullable)
Setting         key-value, cached in Redis on read
```

## 7. Policies

`PostPolicy`, `ActivityPolicy`, `ProjectPolicy`, `CommentPolicy`, `MemberPolicy`, `UserPolicy`, `GalleryPolicy`, `RolePolicy`, `SettingPolicy`, `AuditLogPolicy`. Each method (`view`, `create`, `update`, `delete`, `publish`, `moderate`) checks a specific permission via `$user->can('resource.action')`, plus ownership checks where relevant (`CommentPolicy::update` also requires `$comment->user_id === $user->id` unless `comments.moderate`). `LikeController`/`CommentController` never receive a `role` parameter from the client — the acting user/visitor is always resolved server-side from the session/guard.

## 8. Services

```
PostService          create/update/publish, delegates translations, dispatches PublishScheduledPost
ActivityService       create/update, links to Project, beneficiary count validation
ProjectService
LikeService           resolveActor(User|VisitorIdentity) -> toggle -> returns authoritative count
                       enforces unique(user_id|visitor_id, likeable) at the DB constraint level too
VisitorIdentityService issues/reads signed visitor_id cookie, computes ip_hash, backs rate limiting
CommentService         create (auto pending if moderation setting on), moderate transitions
MediaService           validate MIME/extension/size -> store -> dispatch ResizeImage/GenerateThumbnail jobs
AuditLogService        ->log($user, $action, $model, $old, $new) called from model observers
ReportService          aggregates real DB counts for homepage stats (never hardcoded numbers)
NotificationService    wraps Laravel Notifications for the events listed in §31 of the spec
```

Jobs: `ResizeImage`, `GenerateThumbnail`, `SendNotificationMail`, `GenerateReport`, `PublishScheduledPost` — all queued via Redis, none run inline on the request cycle.

## 9. Next Step — Phase 1

This container has no network access, so `composer create-project` / `npm create` cannot run here. Phase 1 (project bootstrap: Laravel 13 skeleton, Inertia+React+TS+Tailwind wiring, migrations for the schema above, RoleSeeder/PermissionSeeder) needs to run in an environment with package-registry access — either your local machine or a sandbox with network enabled. I can generate the actual migration files, model stubs, and seeders as source files here for you to drop into a scaffolded project; say so and specify which Phase 1 files to generate first.
