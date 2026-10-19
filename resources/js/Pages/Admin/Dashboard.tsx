import { Head, usePage } from '@inertiajs/react'
import {
    Activity,
    AlertTriangle,
    BarChart3,
    CheckCircle2,
    FolderKanban,
    Mail,
    MessageSquare,
    Newspaper,
    Shield,
    TrendingUp,
    UsersRound,
    XCircle,
} from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@/Pages/components/AdminLayout'

type Props = {
    locale?: 'ar' | 'fr'
    stats: {
        members: number
        activities: number
        projects: number
        posts: number
        beneficiaries: number
        pendingComments: number
        unreadMessages: number
    }
    systemStatus?: {
        database: boolean
        cache: boolean
        queue: boolean
        storage: boolean
    }
}

export default function Dashboard(props: Props) {
    const { locale: sharedLocale } = usePage<{ locale: string }>().props
    const locale = sharedLocale || props.locale || 'ar'
    const isAr = locale === 'ar'
    const stats = props.stats
    const systemStatus = props.systemStatus || {
        database: true,
        cache: true,
        queue: true,
        storage: true,
    }

    const t = (fr: string, ar: string) => (isAr ? ar : fr)

    const statCards = [
        { label: t('Membres actifs', 'الأعضاء النشطون'), value: stats.members, icon: UsersRound, href: '/dashboard/members', color: 'bg-[#e8f1e5] text-[#1f7a4d]' },
        { label: t('Activités', 'الأنشطة'), value: stats.activities, icon: Activity, href: '/dashboard/activities', color: 'bg-[#e8f1e5] text-[#1f7a4d]' },
        { label: t('Projets', 'المشاريع'), value: stats.projects, icon: FolderKanban, href: '/dashboard/projects', color: 'bg-[#e8f1e5] text-[#1f7a4d]' },
        { label: t('Actualités', 'الأخبار'), value: stats.posts, icon: Newspaper, href: '/dashboard/posts', color: 'bg-[#e8f1e5] text-[#1f7a4d]' },
        { label: t('Bénéficiaires', 'المستفيدون'), value: stats.beneficiaries, icon: TrendingUp, color: 'bg-[#f0f7ee] text-[#17643e]' },
        { label: t('Commentaires en attente', 'تعليقات في الانتظار'), value: stats.pendingComments, icon: MessageSquare, href: '/dashboard/comments', color: 'bg-[#f0f7ee] text-[#17643e]' },
        { label: t('Messages non lus', 'رسائل غير مقروءة'), value: stats.unreadMessages, icon: Mail, href: '/dashboard/messages', color: 'bg-[#f0f7ee] text-[#17643e]' },
    ]

    const quickActions = [
        { label: t('Nouvel article', 'مقال جديد'), href: '/dashboard/posts/create', icon: Newspaper },
        { label: t('Nouvelle activité', 'نشاط جديد'), href: '/dashboard/activities/create', icon: Activity },
        { label: t('Nouveau projet', 'مشروع جديد'), href: '/dashboard/projects/create', icon: FolderKanban },
        { label: t('Nouveau membre', 'عضو جديد'), href: '/dashboard/members/create', icon: UsersRound },
        { label: t('Nouvelle permission', 'صلاحية جديدة'), href: '/dashboard/permissions/create', icon: Shield },
        { label: t('Nouveau rôle', 'دور جديد'), href: '/dashboard/roles/create', icon: Shield },
    ]

    const systemItems = [
        { label: t('Base de données', 'قاعدة البيانات'), status: systemStatus.database },
        { label: t('Cache', 'الذاكرة المؤقتة'), status: systemStatus.cache },
        { label: t('Queue', 'طابور المهام'), status: systemStatus.queue },
        { label: t('Stockage', 'التخزين'), status: systemStatus.storage },
    ]

    const features = [
        { label: t('Authentification', 'المصادقة'), status: true },
        { label: t('RBAC (Roles/Permissions)', 'RBAC (الأدوار/الصلاحيات)'), status: true },
        { label: t('CRUD Posts/Activities/Projects', 'CRUD المقالات/الأنشطة/المشاريع'), status: true },
        { label: t('Membres', 'الأعضاء'), status: true },
        { label: t('Galerie', 'المعرض'), status: true },
        { label: t('Commentaires', 'التعليقات'), status: true },
        { label: t('Likes (guest + auth)', 'الإعجابات (ضيف + مصادق)'), status: true },
        { label: t('Messages de contact', 'رسائل الاتصال'), status: true },
        { label: t('Paramètres', 'الإعدادات'), status: true },
        { label: t('Audit Logs', 'سجلات التدقيق'), status: true },
        { label: t('Notifications', 'الإشعارات'), status: true },
        { label: t('2FA (admin)', '2FA (المسؤول)'), status: true },
        { label: t('Jobs (Resize/Thumbnail)', 'Jobs (تصغير/صورة مصغرة)'), status: true },
        { label: t('Recherche', 'البحث'), status: true },
        { label: t('SEO (sitemap/robots)', 'SEO (sitemap/robots)'), status: true },
        { label: t('i18n (AR/FR)', 'i18n (AR/FR)'), status: true },
    ]

    return (
        <AdminLayout>
            <Head title={t('Dashboard', 'لوحة التحكم')} />
            <div className="mb-6">
                <h1 className="text-3xl font-black">{t('Tableau de bord', 'لوحة التحكم')}</h1>
                <p className="text-[#657462]">{t('Vue d’ensemble de l’association Ahfad Al-Khair.', 'نظرة عامة على جمعية أحفاد الخير.')}</p>
            </div>

            {/* Stats cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-8">
                {statCards.map((card) => (
                    <div
                        key={card.label}
                        className={`rounded-xl border border-[#dfe7dc] bg-white p-5 ${card.href ? 'hover:shadow-md cursor-pointer transition-all' : ''}`}
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <div className={`flex h-10 w-10 items-center justify-center rounded-md ${card.color}`}>
                                <card.icon className="h-5 w-5" />
                            </div>
                            <span className="text-sm font-medium text-[#425243]">{card.label}</span>
                        </div>
                        <div className="text-3xl font-black">{card.value}</div>
                        {card.href && (
                            <Link href={card.href} className="mt-2 inline-block text-xs text-[#1f7a4d] hover:underline">
                                {t('Voir →', 'عرض →')}
                            </Link>
                        )}
                    </div>
                ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2 mb-8">
                {/* Quick actions */}
                <div className="rounded-xl border border-[#dfe7dc] bg-white p-6">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <BarChart3 className="h-5 w-5 text-[#1f7a4d]" />
                        {t('Actions rapides', 'إجراءات سريعة')}
                    </h2>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {quickActions.map((action) => (
                            <Link
                                key={action.href}
                                href={action.href}
                                className="flex items-center gap-3 rounded-lg border border-[#dfe7dc] bg-[#f8faf7] p-4 hover:bg-[#e9f1e7] transition-colors"
                            >
                                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#e9f1e7] text-[#1f7a4d]">
                                    <action.icon className="h-5 w-5" />
                                </div>
                                <span className="text-sm font-medium text-[#425243]">{action.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* System status */}
                <div className="rounded-xl border border-[#dfe7dc] bg-white p-6">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Shield className="h-5 w-5 text-[#1f7a4d]" />
                        {t('État du système', 'حالة النظام')}
                    </h2>
                    <div className="space-y-3">
                        {systemItems.map((item) => (
                            <div key={item.label} className="flex items-center justify-between rounded-lg bg-[#f8faf7] px-4 py-3">
                                <span className="text-sm font-medium text-[#425243]">{item.label}</span>
                                <div className="flex items-center gap-2">
                                    {item.status ? (
                                        <>
                                            <CheckCircle2 className="h-4 w-4 text-[#1f7a4d]" />
                                            <span className="text-xs font-medium text-[#1f7a4d]">{t('Opérationnel', 'يعمل')}</span>
                                        </>
                                    ) : (
                                        <>
                                            <XCircle className="h-4 w-4 text-red-500" />
                                            <span className="text-xs font-medium text-red-500">{t('Erreur', 'خطأ')}</span>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Feature status */}
            <div className="rounded-xl border border-[#dfe7dc] bg-white p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-[#1f7a4d]" />
                    {t('État des fonctionnalités', 'حالة الميزات')}
                </h2>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feat) => (
                        <div key={feat.label} className="flex items-center gap-2 rounded-lg bg-[#f8faf7] px-3 py-2">
                            {feat.status ? (
                                <CheckCircle2 className="h-4 w-4 text-[#1f7a4d] flex-shrink-0" />
                            ) : (
                                <XCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                            )}
                            <span className="text-sm text-[#425243]">{feat.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </AdminLayout>
    )
}
