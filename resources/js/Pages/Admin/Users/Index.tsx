import { Head } from '@inertiajs/react'
import { Plus, Trash2, Edit3, User, ShieldCheck } from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@/Pages/components/AdminLayout'
import { useAdminLocale, t } from '@/Pages/components/useAdminLocale'

type UserItem = {
    id: number
    name: string
    email: string
    locale_pref: string | null
    roles: { id: number; name: string }[]
}

type Props = {
    users: {
        data: UserItem[]
        links: { url: string | null; label: string; active: boolean }[]
    }
    roles: { id: number; name: string }[]
}

export default function UsersIndex(props: Props) {
    const locale = useAdminLocale()
    const { data: users, links } = props.users

    return (
        <AdminLayout>
            <Head title={t(locale, 'Utilisateurs', 'المستخدمون')} />
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-black">{t(locale, 'Utilisateurs', 'المستخدمون')}</h1>
                    <p className="text-[#657462]">{t(locale, 'Gérez les utilisateurs.', 'إدارة المستخدمين.')}</p>
                </div>
                <Link href={`/dashboard/users/create?locale=${locale}`} className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-4 py-2 text-sm font-bold text-white hover:bg-[#17643e]">
                    <Plus className="h-4 w-4" />
                    {t(locale, 'Nouvel utilisateur', 'مستخدم جديد')}
                </Link>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t(locale, 'Nom', 'الاسم')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t(locale, 'Email', 'البريد')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t(locale, 'Rôles', 'الأدوار')}</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">{t(locale, 'Actions', 'إجراءات')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {users.length ? (
                            users.map((user) => (
                                <tr key={user.id} className="hover:bg-[#f8faf7]">
                                    <td className="px-4 py-3">{user.name}</td>
                                    <td className="px-4 py-3">{user.email}</td>
                                    <td className="px-4 py-3">
                                        <span className="text-xs text-[#657462]">{user.roles.map((r) => r.name).join(', ') || '—'}</span>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <Link href={`/dashboard/users/${user.id}/edit?locale=${locale}`} className="text-[#1f7a4d] hover:underline mr-2">
                                            <Edit3 className="h-4 w-4" />
                                        </Link>
                                        <Link href={`/dashboard/users/${user.id}?locale=${locale}`} method="delete" className="text-[#b84b3c] hover:underline">
                                            <Trash2 className="h-4 w-4" />
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className="px-4 py-6 text-center text-[#657462]">
                                    {t(locale, 'Aucun utilisateur pour le moment.', 'لا توجد مستخدمون حاليا.')}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
                {links.length > 0 && (
                    <div className="px-4 py-4 border-t border-[#dfe7dc] flex flex-wrap gap-2">
                        {links.map((link, i) =>
                            link.url ? (
                                <Link
                                    key={i}
                                    href={link.url + (link.url.includes('?') ? '&' : '?') + 'locale=' + locale}
                                    className={`rounded-md px-3 py-2 text-sm ${link.active ? 'border-[#1f7a4d] bg-[#1f7a4d] text-white' : 'border-[#cbd9c7] bg-white text-[#425243]'}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ) : (
                                <span key={i} className="rounded-md border border-[#e3e9e1] px-3 py-2 text-sm text-[#9aa597]" dangerouslySetInnerHTML={{ __html: link.label }} />
                            )
                        )}
                    </div>
                )}
            </div>
        </AdminLayout>
    )
}
