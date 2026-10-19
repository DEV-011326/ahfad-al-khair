import { Head } from '@inertiajs/react'
import { Plus, Trash2, Edit3, User, ShieldCheck } from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@\/Pages\/components\/AdminLayout'

type UserItem = {
    id: number
    name: string
    email: string
    role: { name: string } | null
    two_factor_confirmed_at: string | null
    email_verified_at: string | null
}

type Props = {
    users: {
        data: UserItem[]
        links: { url: string | null; label: string; active: boolean }[]
    }
}

export default function UsersIndex(props: Props) {
    const { data: users, links } = props.users

    return (
        <AdminLayout>
            <Head title="Utilisateurs" />
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-black">Utilisateurs</h1>
                    <p className="text-[#657462]">Gérez les comptes utilisateurs.</p>
                </div>
                <Link href="/dashboard/users/create" className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-4 py-2 text-sm font-bold text-white hover:bg-[#17643e]">
                    <Plus className="h-4 w-4" />
                    Nouvel utilisateur
                </Link>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Utilisateur</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Email</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Rôle</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">2FA</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Email vérifié</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {users.length ? (
                            users.map((user) => (
                                <tr key={user.id} className="hover:bg-[#f8faf7]">
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            <User className="h-4 w-4 text-[#657462]" />
                                            <div className="font-medium">{user.name}</div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">{user.email}</td>
                                    <td className="px-4 py-3">{user.role?.name || '—'}</td>
                                    <td className="px-4 py-3">
                                        {user.two_factor_confirmed_at ? (
                                            <span className="text-xs text-[#17643e]">✓ Activé</span>
                                        ) : (
                                            <span className="text-xs text-[#657462]">Non configuré</span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3">
                                        {user.email_verified_at ? (
                                            <span className="text-xs text-[#17643e]">✓ Vérifié</span>
                                        ) : (
                                            <span className="text-xs text-[#657462]">Non vérifié</span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <Link href={`/dashboard/users/${user.id}/edit`} className="text-[#1f7a4d] hover:underline mr-2">
                                            <Edit3 className="h-4 w-4" />
                                        </Link>
                                        <Link
                                            href={`/dashboard/users/${user.id}`}
                                            method="delete"
                                            className="text-[#b84b3c] hover:underline"
                                            onClick={(e) => {
                                                e.preventDefault()
                                                if (window.confirm('Supprimer cet utilisateur ?')) {
                                                    ;(e.target as HTMLFormElement).requestSubmit()
                                                }
                                            }}
                                        >
                                            <form method="post" style={{ display: 'none' }}>
                                                <input name="_method" value="DELETE" />
                                                <input name="_token" value="" />
                                            </form>
                                            <Trash2 className="h-4 w-4" />
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="px-4 py-6 text-center text-[#657462]">
                                    Aucun utilisateur pour le moment.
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
                                    href={link.url}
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


