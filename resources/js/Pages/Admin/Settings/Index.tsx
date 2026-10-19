import { Head } from '@inertiajs/react'
import { Edit3, Settings } from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@/Pages/components/AdminLayout'
import { useAdminLocale, t } from '@/Pages/components/useAdminLocale'

type SettingItem = {
    id: number
    key: string
    value: string
    group: string
}

type Props = {
    settings: {
        data: SettingItem[]
        links: { url: string | null; label: string; active: boolean }[]
    }
}

export default function SettingsIndex(props: Props) {
    const locale = useAdminLocale()
    const { data: settings, links } = props.settings

    return (
        <AdminLayout>
            <Head title={t(locale, 'Paramètres', 'الإعدادات')} />
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-black">{t(locale, 'Paramètres', 'الإعدادات')}</h1>
                    <p className="text-[#657462]">{t(locale, 'Gérez les paramètres du site.', 'إدارة إعدادات الموقع.')}</p>
                </div>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t(locale, 'Clé', 'المفتاح')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t(locale, 'Valeur', 'القيمة')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t(locale, 'Groupe', 'المجموعة')}</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">{t(locale, 'Actions', 'إجراءات')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {settings.length ? (
                            settings.map((setting) => (
                                <tr key={setting.id} className="hover:bg-[#f8faf7]">
                                    <td className="px-4 py-3">{setting.key}</td>
                                    <td className="px-4 py-3">{setting.value}</td>
                                    <td className="px-4 py-3">{setting.group}</td>
                                    <td className="px-4 py-3 text-right">
                                        <Link href={`/dashboard/settings/${setting.id}/edit?locale=${locale}`} className="text-[#1f7a4d] hover:underline">
                                            <Edit3 className="h-4 w-4" />
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className="px-4 py-6 text-center text-[#657462]">
                                    {t(locale, 'Aucun paramètre pour le moment.', 'لا توجد إعدادات حاليا.')}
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
