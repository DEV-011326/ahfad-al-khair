import { Head } from '@inertiajs/react'
import { ArrowLeft, GalleryHorizontal, FileText } from 'lucide-react'
import { Link, useForm } from '@inertiajs/react'
import { AdminLayout } from '@\/Pages\/components\/AdminLayout'
import { useAdminLocale, t } from '@/Pages/components/useAdminLocale'

type Props = {
    media: { id: number; path: string }[]
    gallery?: {
        id: number
        slug: string
        cover_media_id: number | null
        order: number
        translations: { locale: string; title: string; description: string | null }[]
    }
    errors: Record<string, string>
}

export default function GalleryForm(props: Props) {
    const locale = useAdminLocale()
    const { data, setData, post, processing, errors } = useForm({
        slug: props.gallery?.slug || '',
        cover_media_id: props.gallery?.cover_media_id ?? '',
        order: props.gallery?.order || 0,
        translations: {
            ar: {
                title: props.gallery?.translations.find((t) => t.locale === 'ar')?.title || '',
                description: props.gallery?.translations.find((t) => t.locale === 'ar')?.description || '',
            },
            fr: {
                title: props.gallery?.translations.find((t) => t.locale === 'fr')?.title || '',
                description: props.gallery?.translations.find((t) => t.locale === 'fr')?.description || '',
            },
        },
    })

    const isEdit = !!props.gallery

    const save = (e: React.FormEvent) => {
        e.preventDefault()
        const endpoint = isEdit ? `/dashboard/gallery/${props.gallery!.id}` : '/dashboard/gallery'
        const method = isEdit ? 'put' : 'post'
        post[method](endpoint, {
            preserveScroll: true,
            onSuccess: () => {
                window.location.href = '/dashboard/gallery'
            },
        })
    }

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier la galerie' : 'Nouvelle galerie'} />
            <div className="flex items-center justify-between mb-6">
                <Link href="/dashboard/gallery" className="flex items-center gap-2 text-[#1f7a4d] hover:underline">
                    <ArrowLeft className="h-4 w-4" />
                    Retour aux galeries
                </Link>
                <h1 className="text-3xl font-black">{isEdit ? 'Modifier la galerie' : 'Nouvelle galerie'}</h1>
            </div>

            <form onSubmit={save} className="rounded-xl border border-[#dfe7dc] bg-white p-6 max-w-2xl">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Slug</label>
                        <input
                            type="text"
                            name="slug"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.slug}
                            onInput={(e) => setData('slug', e.currentTarget.value)}
                            placeholder="evenements-2026"
                        />
                        {errors.slug && <p className="text-xs text-[#b84b3c] mt-1">{errors.slug}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Image de couverture (media ID)</label>
                        <input
                            type="number"
                            name="cover_media_id"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.cover_media_id}
                            onInput={(e) => setData('cover_media_id', Number(e.currentTarget.value))}
                            min="0"
                            placeholder="ID du média"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Ordre</label>
                        <input
                            type="number"
                            name="order"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.order}
                            onInput={(e) => setData('order', Number(e.currentTarget.value))}
                            min="0"
                        />
                    </div>
                </div>

                <div className="mt-6 border-t border-[#dfe7dc] pt-6">
                    <h2 className="text-xl font-black mb-4">Traductions</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {['ar', 'fr'].map((locale) => (
                            <div key={locale} className="rounded-lg border border-[#dfe7dc] p-4">
                                <div className="flex items-center gap-2 mb-3">
                                    <FileText className="h-4 w-4 text-[#1f7a4d]" />
                                    <span className="font-medium text-[#425243]">{locale === 'ar' ? 'Arabe' : 'Français'}</span>
                                </div>
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-sm font-medium text-[#425243] mb-1">Titre</label>
                                        <input
                                            type="text"
                                            name={`translations.${locale}.title`}
                                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                                            value={data.translations[locale].title}
                                            onInput={(e) => setData(`translations.${locale}.title`, e.currentTarget.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#425243] mb-1">Description</label>
                                        <textarea
                                            name={`translations.${locale}.description`}
                                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d] h-24"
                                            value={data.translations[locale].description}
                                            onInput={(e) => setData(`translations.${locale}.description`, e.currentTarget.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                    <button
                        type="submit"
                        disabled={processing}
                        className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 hover:bg-[#17643e]"
                    >
                        {isEdit ? 'Mettre à jour' : 'Créer la galerie'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    )
}


