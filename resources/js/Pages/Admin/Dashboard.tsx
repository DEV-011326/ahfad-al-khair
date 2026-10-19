import { Head } from '@inertiajs/react'
import { Activity, BarChart3, Calendar, FolderKanban, Mail, MessageSquare, Newspaper, TrendingUp, UsersRound } from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@/Pages/components/AdminLayout'

type Props = {
    stats: {
        members: number
        activities: number
        projects: number
        posts: number
        beneficiaries: number
        pendingComments: number
        unreadMessages: number
    }
}

export default function Dashboard(props: Props) {
    const cards = [
        { label: 'Membres actifs', value: props.stats.members, icon: UsersRound, href: '/dashboard/members', color: 'bg-[#e8f1e5] text-[#1f7a4d]' },
        { label: 'Activités', value: props.stats.activities, icon: Activity, href: '/dashboard/activities', color: 'bg-[#e8f1e5] text-[#1f7a4d]' },
        { label: 'Projets', value: props.stats.projects, icon: FolderKanban, href: '/dashboard/projects', color: 'bg-[#e8f1e5] text-[#1f7a4d]' },
        { label: 'Actualités', value: props.stats.posts, icon: Newspaper, href: '/dashboard/posts', color: 'bg-[#e8f1e5] text-[#1f7a4d]' },
        { label: 'Bénéficiaires', value: props.stats.beneficiaries, icon: TrendingUp, color: 'bg-[#f0f7ee] text-[#17643e]' },
        { label: 'Commentaires en attente', value: props.stats.pendingComments, icon: MessageSquare, href: '/dashboard/comments', color: 'bg-[#f0f7ee] text-[#17643e]' },
        { label: 'Messages non lus', value: props.stats.unreadMessages, icon: Mail, href: '/dashboard/messages', color: 'bg-[#f0f7ee] text-[#17643e]' },
    ]

    const quickActions = [
        { label: 'Nouvel article', href: '/dashboard/posts/create', icon: Newspaper },
        { label: 'Nouvelle activité', href: '/dashboard/activities/create', icon: Activity },
        { label: 'Nouveau projet', href: '/dashboard/projects/create', icon: FolderKanban },
        { label: 'Nouveau membre', href: '/dashboard/members/create', icon: UsersRound },
        { label: 'Nouvelle permission', href: '/dashboard/permissions/create', icon: ShieldCheck },
        { label: 'Nouveau rôle', href: '/dashboard/roles/create', icon: ShieldCheck },
    ]

    return (
        <AdminLayout>
            <Head title="Dashboard" />
            <div className="mb-6">
                <h1 className="text-3xl font-black">Tableau de bord</h1>
                <p className="text-[#657462]">Vue d’ensemble de l’association Ahfad Al-Khair.</p>
            </div>

            {/* Stats cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-8">
                {cards.map((card) => (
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
                                Voir →
                            </Link>
                        )}
                    </div>
                ))}
            </div>

            {/* Quick actions */}
            <div className="rounded-xl border border-[#dfe7dc] bg-white p-6">
                <h2 className="text-xl font-bold mb-4">Actions rapides</h2>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
        </AdminLayout>
    )
}
