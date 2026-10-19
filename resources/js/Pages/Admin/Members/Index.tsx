import { Head } from '@inertiajs/react'
import { Plus, Trash2, Edit3, User } from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@/Pages/components/AdminLayout'
import { useAdminLocale, useAdminT } from '@/Pages/components/useAdminLocale'

type MemberItem = {
    id: number
    status: string
    user: { name: string; email: string } | null
    photo: { path: string } | null
}

type Props = {
    members: {
        data: MemberItem[]
        links: { url: string | null; label: string; active: boolean }[]
    }
}

export default function MembersIndex(props: Props) {
    const locale = useAdminLocale()
    const { t } = useAdminT()
    const { data: members, links } = props.members

    return (
        <AdminLayout>
            <Head title={t('members')} />
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-black">{t('members')}</h1>
                    <p className="text-[#657462]">{t('membersDesc')}</p>
                </div>
                <Link href={`/dashboard/members/create?locale=${locale}`} className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-4 py-2 text-sm font-bold text-white hover:bg-[#17643e]">
                    <Plus className="h-4 w-4" />
                    {t('newMember')}
                </Link>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t('member')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t('email')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t('status')}</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {members.length ? (
                            members.map((member) => (
                                <tr key={member.id} className="hover:bg-[#f8faf7]">
                                    <td className="px-4 py-3">
                                        <div className="font-medium">{member.user?.name || '—'}</div>
                                    </td>
                                    <td className="px-4 py-3">{member.user?.email || '—'}</td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                member.status === 'active'
                                                    ? 'bg-[#e9f1e7] text-[#1f7a4d]'
                                                    : 'bg-[#f5f7f4] text-[#657462]'
                                            }`}
                                        >
                                            {member.status === 'active' ? t('published') : t('draft')}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <Link href={`/dashboard/members/${member.id}/edit?locale=${locale}`} className="text-[#1f7a4d] hover:underline mr-2">
                                            <Edit3 className="h-4 w-4" />
                                        </Link>
                                        <Link
                                            href={`/dashboard/members/${member.id}?locale=${locale}`}
                                            method="delete"
                                            className="text-[#b84b3c] hover:underline"
                                            onClick={(e) => {
                                                e.preventDefault()
                                                if (window.confirm(t('delete'))) {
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
                                <td colSpan="4" className="px-4 py-6 text-center text-[#657462]">
                                    {t('noMembers')}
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
