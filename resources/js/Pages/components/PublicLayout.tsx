import { Head, Link, usePage } from '@inertiajs/react'
import { CalendarDays, Globe2, HeartHandshake, LayoutDashboard, LogIn, Mail, Menu, Newspaper, User, UsersRound } from 'lucide-react'
import type React from 'react'
import { useState } from 'react'

type Seo = {
    title: string
    description: string
    canonical: string
    ogImage?: string | null
}

type Props = {
    children: React.ReactNode
    locale: 'ar' | 'fr'
    seo: Seo
}

const copy = {
    ar: {
        nav: [
            ['الرئيسية', '/'],
            ['من نحن', '/a-propos'],
            ['الأنشطة', '/activites'],
            ['المشاريع', '/projets'],
            ['الأخبار', '/actualites'],
            ['اتصل بنا', '/contact'],
        ],
        lang: 'FR',
        dir: 'rtl',
    },
    fr: {
        nav: [
            ['Accueil', '/'],
            ['À propos', '/a-propos'],
            ['Activités', '/activites'],
            ['Projets', '/projets'],
            ['Actualités', '/actualites'],
            ['Contact', '/contact'],
        ],
        lang: 'AR',
        dir: 'ltr',
    },
} as const

export function PublicLayout({ children, locale, seo }: Props) {
    const [open, setOpen] = useState(false)
    const nextLocale = locale === 'ar' ? 'fr' : 'ar'
    const labels = copy[locale]
    const { auth } = usePage<{ auth: { user: { id: number; name: string; email: string; roles: string[] } | null } }>().props
    const user = auth?.user
    const isAdmin = user?.roles?.some((r) => ['super_admin', 'admin', 'editor'].includes(r)) ?? false

    return (
        <div dir={labels.dir} className="min-h-screen bg-[#f8faf7] text-[#17211a]">
            <Head title={seo.title}>
                <meta name="description" content={seo.description} />
                <link rel="canonical" href={seo.canonical} />
                <meta property="og:title" content={seo.title} />
                <meta property="og:description" content={seo.description} />
                {seo.ogImage ? <meta property="og:image" content={seo.ogImage} /> : null}
            </Head>

            <header className="sticky top-0 z-30 border-b border-[#dfe7dc] bg-[#f8faf7]/95 backdrop-blur">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                    <Link href={`/?locale=${locale}`} className="flex items-center gap-2 font-bold">
                        <img src="/logo.jpeg" alt="Ahfad Al-Khair" className="h-8 w-8 rounded-full object-cover" />
                        <span className="text-lg">Ahfad Al-Khair</span>
                    </Link>
                    <nav className="hidden items-center gap-1 md:flex">
                        {labels.nav.map(([label, href]) => (
                            <Link key={href} href={`${href}?locale=${locale}`} className="rounded-md px-3 py-2 text-sm font-medium text-[#425243] hover:bg-[#e9f1e7]">
                                {label}
                            </Link>
                        ))}
                        {isAdmin && (
                            <Link href="/dashboard" className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-3 py-2 text-sm font-bold text-white hover:bg-[#17643e]">
                                <LayoutDashboard className="h-4 w-4" />
                                {locale === 'ar' ? 'لوحة التحكم' : 'Dashboard'}
                            </Link>
                        )}
                    </nav>
                    <div className="flex items-center gap-2">
                        {!user && (
                            <Link href="/login" className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-3 py-2 text-sm font-bold text-white hover:bg-[#17643e]">
                                <LogIn className="h-4 w-4" />
                                {locale === 'ar' ? 'تسجيل الدخول' : 'Connexion'}
                            </Link>
                        )}
                        <Link href={`?locale=${nextLocale}`} className="inline-flex h-9 items-center gap-2 rounded-md border border-[#cbd9c7] px-3 text-sm font-semibold hover:bg-white">
                            <Globe2 className="h-4 w-4" />
                            {labels.lang}
                        </Link>
                        <button type="button" onClick={() => setOpen(!open)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#cbd9c7] md:hidden" aria-label="Menu">
                            <Menu className="h-5 w-5" />
                        </button>
                    </div>
                </div>
                {open ? (
                    <nav className="border-t border-[#dfe7dc] px-4 py-2 md:hidden">
                        {labels.nav.map(([label, href]) => (
                            <Link key={href} href={`${href}?locale=${locale}`} className="block rounded-md px-3 py-3 text-sm font-medium hover:bg-[#e9f1e7]">
                                {label}
                            </Link>
                        ))}
                        {!user && (
                            <Link href="/login" className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-3 py-3 text-sm font-bold text-white hover:bg-[#17643e] mt-2">
                                <LogIn className="h-4 w-4" />
                                {locale === 'ar' ? 'تسجيل الدخول' : 'Connexion'}
                            </Link>
                        )}
                        {isAdmin && (
                            <Link href="/dashboard" className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-3 py-3 text-sm font-bold text-white hover:bg-[#17643e] mt-2">
                                <LayoutDashboard className="h-4 w-4" />
                                {locale === 'ar' ? 'لوحة التحكم' : 'Dashboard'}
                            </Link>
                        )}
                    </nav>
                ) : null}
            </header>

            {children}

            <footer className="border-t border-[#dfe7dc] bg-[#17211a] text-white">
                <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3">
                    <FooterItem icon={<UsersRound />} label={locale === 'ar' ? 'عمل ميداني' : 'Terrain'} />
                    <FooterItem icon={<CalendarDays />} label={locale === 'ar' ? 'أنشطة مستمرة' : 'Activités'} />
                    <FooterItem icon={<Mail />} label={locale === 'ar' ? 'تواصل مفتوح' : 'Contact'} />
                </div>
            </footer>
        </div>
    )
}

function FooterItem({ icon, label }: { icon: React.ReactNode; label: string }) {
    return (
        <div className="flex items-center gap-3 text-sm text-[#dbe8d8]">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#244c35] [&_svg]:h-4 [&_svg]:w-4">
                {icon}
            </span>
            {label}
        </div>
    )
}
