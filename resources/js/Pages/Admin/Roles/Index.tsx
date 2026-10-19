import { Head } from '@inertiajs/react'
import { ArrowLeft, ShieldCheck, Edit3 } from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@\/Pages\/components\/AdminLayout'

type RoleItem = {
    id: number
    name: string
    permissions: { id: number; name: string }[]
}

type Props = {
    roles: {
        data: RoleItem[]
        links: { url: string | null; label: string; active: boolean }[]
    }
    permissions: { id: number; name: string }[]
}

export default function RolesIndex(props: Props) {
    const { data: roles, links } = props.roles

    return (
        <AdminLayout>
            <Head title="Rôles" />
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-black">Rôles</h1>
                    <p className="text-[#657462]">Gérez les rôles et leurs permissions.</p>
                </div>
                <Link href="/dashboard/roles/create" className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-4 py-2 text-sm font-bold text-white hover:bg-[#17643e]">
                    <Plus className="h-4 w-4" />
                    Nouveau rôle
                </Link>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Nom</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Permissions</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {roles.length ? (
                            roles.map((role) => (
                                <tr key={role.id} className="hover:bg-[#f8faf7]">
                                    <td className="px-4 py-3">
                                        <div className="font-medium">{role.name}</div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className="text-xs text-[#657462]">{role.permissions.length} permission(s)</span>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <Link href={`/dashboard/roles/${role.id}/edit`} className="text-[#1f7a4d] hover:underline mr-2">
                                            <Edit3 className="h-4 w-4" />
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" className="px-4 py-6 text-center text-[#657462]">
                                    Aucun rôle pour le moment.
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


