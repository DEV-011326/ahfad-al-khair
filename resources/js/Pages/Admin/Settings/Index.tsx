import { Head } from '@inertiajs/react'
import { Settings, Edit3 } from 'lucide-react'
import { Link, useForm } from '@inertiajs/react'
import { AdminLayout } from '@\/Pages\/components\/AdminLayout'

type SettingItem = {
    id: number
    key: string
    value: string | number | boolean | object
}

type Props = {
    settings: {
        data: SettingItem[]
        links: { url: string | null; label: string; active: boolean }[]
    }
}

export default function SettingsIndex(props: Props) {
    const { data: settings, links } = props.settings

    return (
        <AdminLayout>
            <Head title="Paramètres" />
            <div className="mb-6">
                <h1 className="text-3xl font-black">Paramètres</h1>
                <p className="text-[#657462]">Gérez les configurations de l’application.</p>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Clé</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Valeur</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {settings.length ? (
                            settings.map((setting) => (
                                <tr key={setting.id} className="hover:bg-[#f8faf7]">
                                    <td className="px-4 py-3 font-medium">{setting.key}</td>
                                    <td className="px-4 py-3">
                                        <pre className="text-xs text-[#657462] whitespace-pre-wrap break-all max-w-xs">{JSON.stringify(setting.value, null, 2)}</pre>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <Link href={`/dashboard/settings/${setting.id}/edit`} className="text-[#1f7a4d] hover:underline">
                                            <Edit3 className="h-4 w-4" />
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" className="px-4 py-6 text-center text-[#657462]">
                                    Aucun paramètre pour le moment.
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


