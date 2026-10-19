import { Head } from '@inertiajs/react'
import { Plus, Trash2, Edit3, GalleryHorizontal, FileText, Image } from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@\/Pages\/components\/AdminLayout'

type GalleryItem = {
    id: number
    slug: string
    order: number
    cover: { path: string } | null
    media: { id: number; path: string }[]
    translations: { locale: string; title: string }[]
}

type Props = {
    galleries: {
        data: GalleryItem[]
        links: { url: string | null; label: string; active: boolean }[]
    }
}

export default function GalleryIndex(props: Props) {
    const { data: galleries, links } = props.galleries

    return (
        <AdminLayout>
            <Head title="Galeries" />
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-black">Galeries</h1>
                    <p className="text-[#657462]">Gérez les galeries photos.</p>
                </div>
                <Link href="/dashboard/gallery/create" className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-4 py-2 text-sm font-bold text-white hover:bg-[#17643e]">
                    <Plus className="h-4 w-4" />
                    Nouvelle galerie
                </Link>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Titre</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Slug</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Ordre</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Photos</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {galleries.length ? (
                            galleries.map((gallery) => {
                                const fr = gallery.translations.find((t) => t.locale === 'fr')
                                const ar = gallery.translations.find((t) => t.locale === 'ar')
                                const title = fr?.title || ar?.title || gallery.slug
                                return (
                                    <tr key={gallery.id} className="hover:bg-[#f8faf7]">
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                {gallery.cover && (
                                                    <img src={`/storage/${gallery.cover.path}`} className="h-10 w-10 rounded-md object-cover" alt="" />
                                                )}
                                                <div className="font-medium">{title}</div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">{gallery.slug}</td>
                                        <td className="px-4 py-3">{gallery.order}</td>
                                        <td className="px-4 py-3">{gallery.media.length}</td>
                                        <td className="px-4 py-3 text-right">
                                            <Link href={`/dashboard/gallery/${gallery.id}/edit`} className="text-[#1f7a4d] hover:underline mr-2">
                                                <Edit3 className="h-4 w-4" />
                                            </Link>
                                            <Link
                                                href={`/dashboard/gallery/${gallery.id}`}
                                                method="delete"
                                                className="text-[#b84b3c] hover:underline"
                                                onClick={(e) => {
                                                    e.preventDefault()
                                                    if (window.confirm('Supprimer cette galerie ?')) {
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
                                <td colSpan="5" className="px-4 py-6 text-center text-[#657462]">
                                    Aucune galerie pour le moment.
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


