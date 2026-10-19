import { Head } from '@inertiajs/react'
import { Plus, Trash2, Edit3, GalleryHorizontal } from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@/Pages/components/AdminLayout'
import { useAdminLocale, t } from '@/Pages/components/useAdminLocale'

type GalleryItem = {
    id: number
    slug: string
    title: string
    cover_image_url: string | null
    created_at: string
}

type Props = {
    galleries: {
        data: GalleryItem[]
        links: { url: string | null; label: string; active: boolean }[]
    }
}

export default function GalleryIndex(props: Props) {
    const locale = useAdminLocale()
    const { data: galleries, links } = props.galleries

    return (
        <AdminLayout>
            <Head title={t(locale, 'Galerie', 'المعرض')} />
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-black">{t(locale, 'Galerie', 'المعرض')}</h1>
                    <p className="text-[#657462]">{t(locale, 'Gérez les galeries photos.', 'إدارة معارض الصور.')}</p>
                </div>
                <Link href={`/dashboard/gallery/create?locale=${locale}`} className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-4 py-2 text-sm font-bold text-white hover:bg-[#17643e]">
                    <Plus className="h-4 w-4" />
                    {t(locale, 'Nouvelle galerie', 'معرض جديد')}
                </Link>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t(locale, 'Titre', 'العنوان')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t(locale, 'Date', 'التاريخ')}</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">{t(locale, 'Actions', 'إجراءات')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {galleries.length ? (
                            galleries.map((gallery) => (
                                <tr key={gallery.id} className="hover:bg-[#f8faf7]">
                                    <td className="px-4 py-3">{gallery.title}</td>
                                    <td className="px-4 py-3">{gallery.created_at}</td>
                                    <td className="px-4 py-3 text-right">
                                        <Link href={`/dashboard/gallery/${gallery.id}/edit?locale=${locale}`} className="text-[#1f7a4d] hover:underline mr-2">
                                            <Edit3 className="h-4 w-4" />
                                        </Link>
                                        <Link href={`/dashboard/gallery/${gallery.id}?locale=${locale}`} method="delete" className="text-[#b84b3c] hover:underline">
                                            <Trash2 className="h-4 w-4" />
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={3} className="px-4 py-6 text-center text-[#657462]">
                                    {t(locale, 'Aucune galerie pour le moment.', 'لا توجد معارض حاليا.')}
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
