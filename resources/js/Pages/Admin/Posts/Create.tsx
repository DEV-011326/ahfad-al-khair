import { Head } from '@inertiajs/react'
import { ArrowLeft, FileText } from 'lucide-react'
import { Link, useForm } from '@inertiajs/react'
import { AdminLayout } from '@\/Pages\/components\/AdminLayout'
import { useAdminLocale, t } from '@/Pages/components/useAdminLocale'

type Props = {
    categories: { id: number; name: string }[]
    users: { id: number; name: string }[]
    media: { id: number; path: string; mime_type: string }[]
    post?: {
        id: number
        slug: string
        category_id: number | null
        author_id: number
        cover_media_id: number | null
        cover_image_url: string | null
        status: string
        seo_title: string | null
        seo_description: string | null
        canonical_url: string | null
        og_image_media_id: number | null
        og_image_url: string | null
        translations: { locale: string; title: string; excerpt: string | null; content: string }[]
    }
    errors: Record<string, string>
}

export default function PostsForm(props: Props) {
    const locale = useAdminLocale()
    const { data, setData, post, processing, errors, recentErrors } = useForm({
        slug: props.post?.slug || '',
        category_id: props.post?.category_id ?? '',
        author_id: props.post?.author_id || '',
        cover_media_id: props.post?.cover_media_id ?? '',
        cover_image_url: props.post?.cover_image_url || '',
        status: props.post?.status || 'draft',
        seo_title: props.post?.seo_title || '',
        seo_description: props.post?.seo_description || '',
        canonical_url: props.post?.canonical_url || '',
        og_image_media_id: props.post?.og_image_media_id ?? '',
        og_image_url: props.post?.og_image_url || '',
        translations: {
            ar: {
                title: props.post?.translations.find((t) => t.locale === 'ar')?.title || '',
                excerpt: props.post?.translations.find((t) => t.locale === 'ar')?.excerpt || '',
                content: props.post?.translations.find((t) => t.locale === 'ar')?.content || '',
            },
            fr: {
                title: props.post?.translations.find((t) => t.locale === 'fr')?.title || '',
                excerpt: props.post?.translations.find((t) => t.locale === 'fr')?.excerpt || '',
                content: props.post?.translations.find((t) => t.locale === 'fr')?.content || '',
            },
        },
    })

    const isEdit = !!props.post

    const save = (e: React.FormEvent) => {
        e.preventDefault()
        const endpoint = isEdit ? `/dashboard/posts/${props.post!.id}` : '/dashboard/posts'
        const method = isEdit ? 'put' : 'post'
        post[method](endpoint, {
            preserveScroll: true,
            onError: () => {},
            onSuccess: () => {
                window.location.href = '/dashboard/posts'
            },
        })
    }

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier l\'article' : 'Nouvel article'} />
            <div className="flex items-center justify-between mb-6">
                <Link href="/dashboard/posts" className="flex items-center gap-2 text-[#1f7a4d] hover:underline">
                    <ArrowLeft className="h-4 w-4" />
                    Retour aux actualités
                </Link>
                <h1 className="text-3xl font-black">{isEdit ? 'Modifier l\'article' : 'Nouvel article'}</h1>
            </div>

            <form onSubmit={save} className="rounded-xl border border-[#dfe7dc] bg-white p-6 max-w-3xl">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Slug</label>
                        <input
                            type="text"
                            name="slug"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.slug}
                            onInput={(e) => setData('slug', e.currentTarget.value)}
                            placeholder="mon-article"
                        />
                        {errors.slug && <p className="text-xs text-[#b84b3c] mt-1">{errors.slug}</p>}
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Catégorie</label>
                        <select
                            name="category_id"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.category_id}
                            onChange={(e) => setData('category_id', e.currentTarget.value)}
                        >
                            <option value="">Aucune</option>
                            {props.categories.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Auteur</label>
                        <select
                            name="author_id"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.author_id}
                            onChange={(e) => setData('author_id', e.currentTarget.value)}
                        >
                            {props.users.map((u) => (
                                <option key={u.id} value={u.id}>
                                    {u.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Statut</label>
                        <select
                            name="status"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.status}
                            onChange={(e) => setData('status', e.currentTarget.value)}
                        >
                            <option value="draft">Brouillon</option>
                            <option value="published">Publié</option>
                            <option value="archived">Archivé</option>
                        </select>
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Image de couverture (URL)</label>
                        <input
                            type="text"
                            name="cover_image_url"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.cover_image_url}
                            onInput={(e) => setData('cover_image_url', e.currentTarget.value)}
                            placeholder="https://example.com/image.jpg"
                        />
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">URL canonique (SEO)</label>
                        <input
                            type="text"
                            name="canonical_url"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.canonical_url}
                            onInput={(e) => setData('canonical_url', e.currentTarget.value)}
                            placeholder="https://example.com/mon-article"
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
                                            placeholder={locale === 'ar' ? 'عنوان المقال' : 'Titre de l’article'}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#425243] mb-1">Extrait</label>
                                        <input
                                            type="text"
                                            name={`translations.${locale}.excerpt`}
                                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                                            value={data.translations[locale].excerpt}
                                            onInput={(e) => setData(`translations.${locale}.excerpt`, e.currentTarget.value)}
                                            placeholder={locale === 'ar' ? 'ملخص قصير' : 'Extrait court'}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#425243] mb-1">Contenu</label>
                                        <textarea
                                            name={`translations.${locale}.content`}
                                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d] h-32"
                                            value={data.translations[locale].content}
                                            onInput={(e) => setData(`translations.${locale}.content`, e.currentTarget.value)}
                                            placeholder={locale === 'ar' ? 'محتوى المقال' : 'Contenu de l’article'}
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
                        {isEdit ? 'Mettre à jour' : 'Créer l’article'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    )
}


