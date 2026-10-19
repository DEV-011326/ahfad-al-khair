import { Head } from '@inertiajs/react'
import { ArrowLeft, Calendar, MapPin, FileText } from 'lucide-react'
import { Link, useForm } from '@inertiajs/react'
import { AdminLayout } from '@\/Pages\/components\/AdminLayout'
import { useAdminLocale, t } from '@/Pages/components/useAdminLocale'

type Props = {
    categories: { id: number; name: string }[]
    projects: { id: number; title: string }[]
    users: { id: number; name: string }[]
    media: { id: number; path: string }[]
    activity?: {
        id: number
        slug: string
        category_id: number | null
        project_id: number | null
        date: string | null
        location: string | null
        beneficiaries_count: number
        status: string
        cover_media_id: number | null
        cover_image_url: string | null
        created_by: number
        seo_title: string | null
        seo_description: string | null
        canonical_url: string | null
        og_image_media_id: number | null
        og_image_url: string | null
        translations: { locale: string; title: string; description: string | null; objectives: string | null; results: string | null }[]
    }
    errors: Record<string, string>
}

export default function ActivitiesForm(props: Props) {
    const locale = useAdminLocale()
    const { data, setData, post, processing, errors } = useForm({
        slug: props.activity?.slug || '',
        category_id: props.activity?.category_id ?? '',
        project_id: props.activity?.project_id ?? '',
        date: props.activity?.date || '',
        location: props.activity?.location || '',
        beneficiaries_count: props.activity?.beneficiaries_count || 0,
        status: props.activity?.status || 'draft',
        cover_media_id: props.activity?.cover_media_id ?? '',
        cover_image_url: props.activity?.cover_image_url || '',
        created_by: props.activity?.created_by || '',
        seo_title: props.activity?.seo_title || '',
        seo_description: props.activity?.seo_description || '',
        canonical_url: props.activity?.canonical_url || '',
        og_image_media_id: props.activity?.og_image_media_id ?? '',
        og_image_url: props.activity?.og_image_url || '',
        translations: {
            ar: {
                title: props.activity?.translations.find((t) => t.locale === 'ar')?.title || '',
                description: props.activity?.translations.find((t) => t.locale === 'ar')?.description || '',
                objectives: props.activity?.translations.find((t) => t.locale === 'ar')?.objectives || '',
                results: props.activity?.translations.find((t) => t.locale === 'ar')?.results || '',
            },
            fr: {
                title: props.activity?.translations.find((t) => t.locale === 'fr')?.title || '',
                description: props.activity?.translations.find((t) => t.locale === 'fr')?.description || '',
                objectives: props.activity?.translations.find((t) => t.locale === 'fr')?.objectives || '',
                results: props.activity?.translations.find((t) => t.locale === 'fr')?.results || '',
            },
        },
    })

    const isEdit = !!props.activity

    const save = (e: React.FormEvent) => {
        e.preventDefault()
        const endpoint = isEdit ? `/dashboard/activities/${props.activity!.id}` : '/dashboard/activities'
        const method = isEdit ? 'put' : 'post'
        post[method](endpoint, {
            preserveScroll: true,
            onSuccess: () => {
                window.location.href = '/dashboard/activities'
            },
        })
    }

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier l\'activité' : 'Nouvelle activité'} />
            <div className="flex items-center justify-between mb-6">
                <Link href="/dashboard/activities" className="flex items-center gap-2 text-[#1f7a4d] hover:underline">
                    <ArrowLeft className="h-4 w-4" />
                    Retour aux activités
                </Link>
                <h1 className="text-3xl font-black">{isEdit ? 'Modifier l\'activité' : 'Nouvelle activité'}</h1>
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
                            placeholder="activite-terrain"
                        />
                        {errors.slug && <p className="text-xs text-[#b84b3c] mt-1">{errors.slug}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Catégorie</label>
                        <select
                            name="category_id"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.category_id}
                            onChange={(e) => setData('category_id', e.currentTarget.value)}
                        >
                            <option value="">Aucune</option>
                            {props.categories.map((c) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Projet</label>
                        <select
                            name="project_id"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.project_id}
                            onChange={(e) => setData('project_id', e.currentTarget.value)}
                        >
                            <option value="">Aucun</option>
                            {props.projects.map((p) => (
                                <option key={p.id} value={p.id}>{p.title}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Date</label>
                        <input
                            type="date"
                            name="date"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.date}
                            onInput={(e) => setData('date', e.currentTarget.value)}
                        />
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Lieu</label>
                        <input
                            type="text"
                            name="location"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.location}
                            onInput={(e) => setData('location', e.currentTarget.value)}
                            placeholder="Village, Région"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Bénéficiaires</label>
                        <input
                            type="number"
                            name="beneficiaries_count"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.beneficiaries_count}
                            onInput={(e) => setData('beneficiaries_count', Number(e.currentTarget.value))}
                            min="0"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Créé par</label>
                        <select
                            name="created_by"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.created_by}
                            onChange={(e) => setData('created_by', e.currentTarget.value)}
                        >
                            {props.users.map((u) => (
                                <option key={u.id} value={u.id}>{u.name}</option>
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
                                    <div>
                                        <label className="block text-sm font-medium text-[#425243] mb-1">Objectifs</label>
                                        <textarea
                                            name={`translations.${locale}.objectives`}
                                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d] h-24"
                                            value={data.translations[locale].objectives}
                                            onInput={(e) => setData(`translations.${locale}.objectives`, e.currentTarget.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#425243] mb-1">Résultats</label>
                                        <textarea
                                            name={`translations.${locale}.results`}
                                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d] h-24"
                                            value={data.translations[locale].results}
                                            onInput={(e) => setData(`translations.${locale}.results`, e.currentTarget.value)}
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
                        {isEdit ? 'Mettre à jour' : 'Créer l\'activité'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    )
}


