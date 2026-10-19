# دليل المطورين - نظام RBAC و Authentication

## البنية الأمنية

### 1. المستخدمون والأدوار (Users & Roles)

#### الأدوار المتاحة:
- **super_admin**: لديه جميع الصلاحيات
- **admin**: يمكن إدارة المستخدمين والمحتوى
- **editor**: يمكن إنشاء وتعديل المحتوى
- **member**: عضو في المنظمة (وصول محدود)
- **user**: مستخدم عادي

### 2. الصلاحيات (Permissions)

#### تصنيفات الصلاحيات:
```
Posts: view, create, update, delete, publish
Activities: view, create, update, delete, publish
Projects: view, create, update, delete, publish
Members: view, create, update, delete
Comments: view, moderate, delete
Media: upload, delete
Users: view, manage
Roles: manage
Permissions: manage
Settings: manage
Reports: view
Audit Logs: view
```

### 3. التحقق من الصلاحيات (Authorization)

#### في الـ Controllers:
```php
// فحص الصلاحية قبل تنفيذ العملية
$this->authorize('update', $user);

// أو فحص مباشر
if ($user->cannot('posts.publish')) {
    abort(403, 'Unauthorized');
}
```

#### في الـ Blade Templates (for display only):
```blade
@can('posts.create')
    <!-- عرض زر الإنشاء -->
@endcan
```

**ملاحظة مهمة:** الـ frontend لا يعتمد على الصلاحيات. جميع الفحوصات الحقيقية في Backend!

### 4. المصادقة (Authentication)

#### تسجيل الدخول:
```php
POST /login
- email: البريد الإلكتروني
- password: كلمة المرور
- remember: نعم/لا
```

#### التسجيل:
```php
POST /register
- name: الاسم
- email: البريد الإلكتروني
- password: كلمة المرور
- password_confirmation: تأكيد كلمة المرور
```

#### تسجيل الخروج:
```php
POST /logout
```

### 5. التحقق من البريد الإلكتروني (Email Verification)

- يتم إرسال بريد تحقق تلقائياً عند التسجيل
- يجب التحقق من البريد للوصول إلى الـ dashboard
- الرابط يكون صالحاً لـ 24 ساعة
- يمكن إعادة إرسال البريد من صفحة التحقق

### 6. المصادقة الثنائية (2FA)

#### المتطلبات:
- إلزامي للـ admin و super_admin
- اختياري للأدوار الأخرى

#### الحقول في Database:
- `two_factor_secret`: السر المشفر
- `two_factor_recovery_codes`: رموز الاسترجاع
- `two_factor_confirmed_at`: تاريخ تفعيل 2FA

### 7. Rate Limiting (تحديد المحاولات)

#### الحدود المطبقة:
- Login: 10 محاولات / دقيقة واحدة
- Register: 10 محاولات / دقيقة واحدة
- Email verification: 6 محاولات / دقيقة واحدة

### 8. الحماية من الهجمات

#### حماية كلمات المرور:
- تشفير تلقائي عند الحفظ (bcrypt)
- لا تُخزن كلمات المرور نصية
- تحقق من قوة كلمة المرور عند التسجيل

#### حماية الجلسات (Sessions):
- إعادة توليد معرف الجلسة عند تسجيل الدخول
- إلغاء الجلسة عند تسجيل الخروج
- إلغاء الجلسة عند فشل 2FA

#### حماية Mass Assignment:
```php
// ✗ خطير - لا تفعل هذا
$user->update($request->all());

// ✓ آمن - المسموح فقط
$user->update($request->validated());
```

جميع الـ Models لديها قائمة `$fillable` محدودة و `$guarded` للحقول الحساسة.

#### حماية CSRF:
- تلقائية في جميع الطلبات POST
- يتم التحقق من Token تلقائياً

#### حماية SQL Injection:
- استخدام Eloquent ORM بدلاً من Raw SQL
- جميع الاستعلامات معاملة

#### حماية XSS:
- استخدام Blade Templating
- جميع البيانات معالجة افتراضياً

## الاستخدام العملي

### إنشاء مستخدم جديد:
```php
$user = User::create([
    'name' => 'أحمد',
    'email' => 'ahmed@example.com',
    'password' => 'SecurePassword123!', // سيتم تشفيره تلقائياً
]);

// إضافة دور
$user->assignRole('editor');

// التحقق من الصلاحية
if ($user->hasPermissionTo('posts.publish')) {
    // يمكن نشر المقالات
}
```

### فحص الصلاحيات:
```php
// في الـ Controller
$this->authorize('update', $post); // استخدام Policy

// في النموذج
if ($user->hasRole('admin')) {
    // ...
}

if ($user->hasPermissionTo('users.manage')) {
    // ...
}
```

### إضافة صلاحية لدور:
```php
$role = Role::where('name', 'editor')->first();
$role->givePermissionTo('posts.delete');
```

## الاختبارات

### تشغيل الاختبارات:
```bash
php artisan test
php artisan test tests/Feature/AuthAndAuthorizationTest.php
```

### الاختبارات الموجودة:
- ✓ 23 test cases شاملة
- ✓ تغطي Authentication و Authorization
- ✓ تغطي Email Verification
- ✓ تغطي 2FA
- ✓ تغطي Rate Limiting

## المراقبة والتدقيق

### السجلات:
```php
// سيتم إنشاء audit_logs لكل عملية تعديل
// بما في ذلك من فعلها وماذا فعل وخصائص القديم والجديد
```

### السجلات الأمنية:
- محاولات الدخول الفاشلة
- تفعيل/تعطيل 2FA
- تغيير الأدوار والصلاحيات

## الأفضليات الأمنية

### ✅ تم تطبيقه:
1. Password hashing (bcrypt)
2. Mass assignment protection
3. Session invalidation
4. CSRF protection
5. SQL injection prevention
6. XSS protection
7. Rate limiting
8. 2FA for admins
9. Email verification
10. Authorization enforcement

### ⚠️ نقاط يجب الانتباه لها:
1. جميع الفحوصات يجب أن تكون في Backend
2. لا تثق بـ Frontend للفحوصات الأمنية
3. تحقق دائماً من الصلاحيات في الـ Controller
4. استخدم Policies بدلاً من Role checks

## التكامل مع Filament (Optional)

إذا تم استخدام Filament لاحقاً:
- سيستخدم نفس الـ Policies
- سيستخدم نفس الـ Models
- سيستخدم نفس Authorization
- لا حاجة لـ separate authentication

## الدعم والمساعدة

للمزيد من المعلومات:
- [Laravel Authorization](https://laravel.com/docs/policies)
- [Laravel Authentication](https://laravel.com/docs/authentication)
- [Architecture Document](architecture.md)
- [Implementation Report](IMPLEMENTATION_REPORT.md)
