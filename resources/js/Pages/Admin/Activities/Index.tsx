import { Head } from '@inertiajs/react'
import { Plus, Trash2, Edit3, Play, Calendar, MapPin } from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@/Pages/components/AdminLayout'
import { useAdminLocale, useAdminT } from '@/Pages/components/useAdminLocale'

type ActivityItem = {
    id: number
    slug: string
    status: string
    date: string | null
    location: string | null
    beneficiaries_count: number
    category: { translations: { locale: string; name: string }[] } | null
    project: { translations: { locale: string; title: string }[] } | null
    translations: { locale: string; title: string }[]
    cover_image_url: string | null
}

type Props = {
    activities: {
        data: ActivityItem[]
        links: { url: string | null; label: string; active: boolean }[]
    }
}

export default function ActivitiesIndex(props: Props) {
    const locale = useAdminLocale()
    const { t } = useAdminT()
    const { data: activities, links } = props.activities

    return (
        <AdminLayout>
            <Head title={t('activities')} />
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-black">{t('activities')}</h1>
                    <p className="text-[#657462]">{t('activitiesDesc')}</p>
                </div>
                <Link href={`/dashboard/activities/create?locale=${locale}`} className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-4 py-2 text-sm font-bold text-white hover:bg-[#17643e]">
                    <Plus className="h-4 w-4" />
                    {t('newActivity')}
                </Link>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t('title')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t('projects')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t('date')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t('location')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t('beneficiaries')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t('status')}</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {activities.length ? (
                            activities.map((activity) => {
                                const fr = activity.translations.find((t) => t.locale === 'fr')
                                const ar = activity.translations.find((t) => t.locale === 'ar')
                                const title = fr?.title || ar?.title || activity.slug
                                const statusLabel = activity.status === 'published' ? t('published') : activity.status === 'archived' ? t('archived') : t('draft')
                                return (
                                    <tr key={activity.id} className="hover:bg-[#f8faf7]">
                                        <td className="px-4 py-3">
                                            <div className="font-medium">{title}</div>
                                            <div className="text-xs text-[#657462]">{activity.slug}</div>
                                        </td>
                                        <td className="px-4 py-3">{activity.project?.translations.find((t) => t.locale === 'fr')?.title || '—'}</td>
                                        <td className="px-4 py-3">
                                            <Calendar className="h-4 w-4 inline mr-1 text-[#657462]" />
                                            {activity.date || '—'}
                                        </td>
                                        <td className="px-4 py-3">
                                            <MapPin className="h-4 w-4 inline mr-1 text-[#657462]" />
                                            {activity.location || '—'}
                                        </td>
                                        <td className="px-4 py-3">{activity.beneficiaries_count}</td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                    activity.status === 'published'
                                                        ? 'bg-[#e9f1e7] text-[#1f7a4d]'
                                                        : activity.status === 'archived'
                                                        ? 'bg-[#fdecea] text-[#b84b3c]'
                                                        : 'bg-[#f5f7f4] text-[#657462]'
                                                }`}
                                            >
                                                {statusLabel}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <Link href={`/dashboard/activities/${activity.id}/edit?locale=${locale}`} className="text-[#1f7a4d] hover:underline mr-2">
                                                <Edit3 className="h-4 w-4" />
                                            </Link>
                                            {activity.status === 'draft' && (
                                                <Link
                                                    href={`/dashboard/activities/${activity.id}/publish?locale=${locale}`}
                                                    method="post"
                                                    className="text-[#17643e] hover:underline mr-2"
                                                >
                                                    <Play className="h-4 w-4" />
                                                </Link>
                                            )}
                                            <Link
                                                href={`/dashboard/activities/${activity.id}?locale=${locale}`}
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
                                )
                            })
                        ) : (
                            <tr>
                                <td colSpan="7" className="px-4 py-6 text-center text-[#657462]">
                                    {t('noActivities')}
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
