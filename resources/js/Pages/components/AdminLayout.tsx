import { Head, Link, usePage } from '@inertiajs/react'
import { Activity, BarChart3, Calendar, CreditCard, FolderKanban, GalleryHorizontal, Globe2, Home, LayoutDashboard, LogOut, Mail, MessageCircle, Newspaper, Settings, ShieldAlert, User, UsersRound } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

type NavItem = {
    label: string
    href: string
    icon: React.ElementType
    badge?: string | number
}

const navLabels: Record<string, { ar: string; fr: string }> = {
    'Tableau de bord': { ar: 'لوحة التحكم', fr: 'Tableau de bord' },
    'Actualités': { ar: 'الأخبار', fr: 'Actualités' },
    'Activités': { ar: 'الأنشطة', fr: 'Activités' },
    'Projets': { ar: 'المشاريع', fr: 'Projets' },
    'Membres': { ar: 'الأعضاء', fr: 'Membres' },
    'Galerie': { ar: 'المعرض', fr: 'Galerie' },
    'Commentaires': { ar: 'التعليقات', fr: 'Commentaires' },
    'Messages': { ar: 'الرسائل', fr: 'Messages' },
    'Rôles': { ar: 'الأدوار', fr: 'Rôles' },
    'Permissions': { ar: 'الصلاحيات', fr: 'Permissions' },
    'Utilisateurs': { ar: 'المستخدمون', fr: 'Utilisateurs' },
    'Paramètres': { ar: 'الإعدادات', fr: 'Paramètres' },
}

const nav: NavItem[] = [
    { label: 'Tableau de bord', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Actualités', href: '/dashboard/posts', icon: Newspaper },
    { label: 'Activités', href: '/dashboard/activities', icon: Activity },
    { label: 'Projets', href: '/dashboard/projects', icon: FolderKanban },
    { label: 'Membres', href: '/dashboard/members', icon: UsersRound },
    { label: 'Galerie', href: '/dashboard/gallery', icon: GalleryHorizontal },
    { label: 'Commentaires', href: '/dashboard/comments', icon: MessageCircle },
    { label: 'Messages', href: '/dashboard/messages', icon: Mail },
    { label: 'Rôles', href: '/dashboard/roles', icon: ShieldAlert },
    { label: 'Permissions', href: '/dashboard/permissions', icon: CreditCard },
    { label: 'Utilisateurs', href: '/dashboard/users', icon: User },
    { label: 'Paramètres', href: '/dashboard/settings', icon: Settings },
]

export function AdminLayout({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = useState(true)
const locale = usePage<{ locale: string }>().props.locale || 'ar'
const isAr = locale === 'ar'

// Add locale to all links
const withLocale = (href: string) => `${href}?locale=${locale}`
    const t = (fr: string) => isAr ? (navLabels[fr]?.ar ?? fr) : fr

    return (
        <div className="flex h-screen bg-[#f5f7f4]">
            <Head title="Admin — Ahfad Al-Khair" />

            {/* Sidebar */}
            <aside
                className={`fixed left-0 top-0 z-40 h-screen w-64 bg-[#17211a] text-white transition-transform duration-300 ${
                    open ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex h-16 items-center gap-3 px-5 border-b border-[#244c35]">
                    <img src="/logo.jpeg" alt="Ahfad Al-Khair" className="h-8 w-8 rounded-full object-cover" />
                    <span className="font-bold text-white text-sm">Ahfad Al-Khair</span>
                </div>
                <nav className="flex flex-col gap-1 p-3 overflow-y-auto h-[calc(100vh-8rem)]">
                    {nav.map((item) => (
                        <Link
                            key={item.href}
                            href={withLocale(item.href)}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#9aa597] hover:bg-[#244c35] hover:text-white transition-colors"
                            activeClass="bg-[#1f7a4d] text-white hover:bg-[#1f7a4d]"
                        >
                            <item.icon className="h-4 w-4 flex-shrink-0" />
                            {t(item.label)}
                        </Link>
                    ))}
                </nav>
                <div className="absolute bottom-0 left-0 right-0 border-t border-[#244c35] p-3">
                    <Link
                        href="/logout"
                        method="post"
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#9aa597] hover:bg-[#244c35] hover:text-white transition-colors"
                    >
                        <LogOut className="h-4 w-4" />
                        {isAr ? 'تسجيل الخروج' : 'Déconnexion'}
                    </Link>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {open && (
                <div
                    className="fixed inset-0 z-30 bg-black/50 md:hidden"
                    onClick={() => setOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Main content */}
            <div className={`flex flex-1 flex-col overflow-hidden transition-all duration-300 ${open ? 'ml-64' : ''}`}>
                {/* Top bar */}
                <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-[#dfe7dc] bg-white px-6 shadow-sm">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setOpen(!open)}
                            className="rounded-md p-2 text-[#657462] hover:bg-[#f5f7f4] md:hidden"
                            aria-label="Toggle sidebar"
                        >
                            <Home className="h-5 w-5" />
                        </button>
                        <h2 className="text-sm font-medium text-[#425243]">{isAr ? 'الإدارة' : 'Administration'}</h2>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => { window.location.href = `?locale=${isAr ? 'fr' : 'ar'}` }}
                            className="flex items-center gap-2 rounded-md border border-[#cbd9c7] px-3 py-2 text-sm font-medium text-[#425243] hover:bg-[#f5f7f4]"
                        >
                            <Globe2 className="h-4 w-4" />
                            {isAr ? 'FR' : 'AR'}
                        </button>
                        <Link href={`/?locale=${locale}`} className="flex items-center gap-2 rounded-md border border-[#cbd9c7] px-3 py-2 text-sm font-medium text-[#425243] hover:bg-[#f5f7f4]">
                            <Home className="h-4 w-4" />
                            {isAr ? 'الموقع' : 'Site public'}
                        </Link>
                        <span className="text-xs text-[#657462]">Ahfad Al-Khair</span>
                    </div>
                </header>

                {/* Page content - scrollable */}
                <main className="flex-1 overflow-y-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}
