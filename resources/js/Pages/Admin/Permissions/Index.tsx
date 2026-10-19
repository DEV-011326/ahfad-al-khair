import { Head } from '@inertiajs/react'
import { Plus, Trash2, Edit3, ShieldCheck } from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@/Pages/components/AdminLayout'
import { useAdminLocale, t } from '@/Pages/components/useAdminLocale'

type PermissionItem = {
    id: number
    name: string
}

type Props = {
    permissions: {
        data: PermissionItem[]
        links: { url: string | null; label: string; active: boolean }[]
    }
}

export default function PermissionsIndex(props: Props) {
    const locale = useAdminLocale()
    const { data: permissions, links } = props.permissions

    return (
        <AdminLayout>
            <Head title={t(locale, 'Permissions', 'الصلاحيات')} />
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-black">{t(locale, 'Permissions', 'الصلاحيات')}</h1>
                    <p className="text-[#657462]">{t(locale, 'Gérez les permissions.', 'إدارة الصلاحيات.')}</p>
                </div>
                <Link href={`/dashboard/permissions/create?locale=${locale}`} className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-4 py-2 text-sm font-bold text-white hover:bg-[#17643e]">
                    <Plus className="h-4 w-4" />
                    {t(locale, 'Nouvelle permission', 'صلاحية جديدة')}
                </Link>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t(locale, 'Nom', 'الاسم')}</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">{t(locale, 'Actions', 'إجراءات')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {permissions.length ? (
                            permissions.map((perm) => (
                                <tr key={perm.id} className="hover:bg-[#f8faf7]">
                                    <td className="px-4 py-3">
                                        <div className="font-medium">{perm.name}</div>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <Link href={`/dashboard/permissions/${perm.id}/edit?locale=${locale}`} className="text-[#1f7a4d] hover:underline mr-2">
                                            <Edit3 className="h-4 w-4" />
                                        </Link>
                                        <Link href={`/dashboard/permissions/${perm.id}?locale=${locale}`} method="delete" className="text-[#b84b3c] hover:underline">
                                            <Trash2 className="h-4 w-4" />
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={2} className="px-4 py-6 text-center text-[#657462]">
                                    {t(locale, 'Aucune permission pour le moment.', 'لا توجد صلاحيات حاليا.')}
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
