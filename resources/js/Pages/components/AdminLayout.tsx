import { Head } from '@inertiajs/react'
import {
    Activity,
    BarChart3,
    Calendar,
    Clock,
    CreditCard,
    FolderKanban,
    GalleryHorizontal,
    Home,
    LayoutDashboard,
    LogOut,
    Mail,
    MessageCircle,
    Newspaper,
    Settings,
    ShieldAlert,
    User,
    UsersRound,
} from 'lucide-react'
import { Link } from '@inertiajs/react'
import type React from 'react'
import { useState } from 'react'

type NavItem = {
    label: string
    href: string
    icon: React.ElementType
    badge?: string | number
}

const nav: NavItem[] = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Posts', href: '/dashboard/posts', icon: Newspaper },
    { label: 'Activities', href: '/dashboard/activities', icon: Activity },
    { label: 'Projects', href: '/dashboard/projects', icon: FolderKanban },
    { label: 'Members', href: '/dashboard/members', icon: UsersRound },
    { label: 'Gallery', href: '/dashboard/gallery', icon: GalleryHorizontal },
    { label: 'Comments', href: '/dashboard/comments', icon: MessageCircle },
    { label: 'Messages', href: '/dashboard/messages', icon: Mail },
    { label: 'Roles', href: '/dashboard/roles', icon: ShieldAlert },
    { label: 'Permissions', href: '/dashboard/permissions', icon: CreditCard },
    { label: 'Users', href: '/dashboard/users', icon: User },
    { label: 'Settings', href: '/dashboard/settings', icon: Settings },
]

export function AdminLayout({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = useState(true)

    return (
        <div className="flex h-screen bg-[#f5f7f4]">
            <Head title="Admin — Ahfad Al-Khair" />

            {/* Sidebar */}
            <aside className={`fixed left-0 top-0 h-full w-64 border-r border-[#dfe7dc] bg-[#17211a] transition-all duration-300 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between h-12 px-4">
                    <span className="font-bold text-white flex items-center gap-2">
                        <img src="/logo.jpeg" alt="Ahfad Al-Khair" className="h-6 w-6 rounded-full object-cover" />
                        Ahfad Al-Khair
                    </span>
                    <button
                        onClick={() => setOpen(!open)}
                        className="text-[#9aa597] hover:text-white md:hidden"
                        aria-label="Toggle sidebar"
                    >
                        <User className="h-5 w-5" />
                    </button>
                </div>
                <nav className="mt-4 px-2 space-y-1">
                    {nav.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-[#1f7a4d] text-white' : 'text-[#9aa597] hover:bg-[#244c35] hover:text-white'}`
                            }
                        >
                            <item.icon className="h-5 w-5" />
                            {item.label}
                        </Link>
                    ))}
                </nav>
                <div className="mt-auto p-4 border-t border-[#244c35]">
                    <Link href="/logout" method="post" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-[#9aa597] hover:bg-[#244c35] hover:text-white">
                        <LogOut className="h-5 w-5" />
                        Déconnexion
                    </Link>
                </div>
            </aside>

            {/* Overlay for mobile sidebar */}
            {open && (
                <div
                    className="fixed inset-0 z-20 bg-black/50 md:hidden"
                    onClick={() => setOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Main content */}
            <div className={`flex-1 overflow-hidden ${open ? 'ml-64' : ''}`}>
                {/* Top bar */}
                <header className="sticky top-0 z-10 border-b border-[#dfe7dc] bg-[#f8faf7]">
                    <div className="flex items-center justify-between h-12 px-6">
                        <div className="hidden md:flex items-center gap-2">
                            <Home className="h-4 w-4 text-[#657462]" />
                            <span className="text-sm font-medium text-[#425243]">Dashboard</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 rounded-md border border-[#cbd9c7] px-3 py-2 text-sm font-medium text-[#425243] hover:bg-white">
                                <Calendar className="h-4 w-4" />
                                Admin
                            </button>
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}