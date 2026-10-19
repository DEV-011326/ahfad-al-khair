import { Head } from '@inertiajs/react'
import { ArrowLeft, Calendar, MapPin, FileText } from 'lucide-react'
import { Link, useForm } from '@inertiajs/react'
import { AdminLayout } from '@\/Pages\/components\/AdminLayout'
import { useAdminLocale, t } from '@/Pages/components/useAdminLocale'

type Props = {
    users: { id: number; name: string }[]
    media: { id: number; path: string }[]
    project?: {
        id: number
        slug: string
        start_date: string | null
        end_date: string | null
        status: string
        cover_media_id: number | null
        cover_image_url: string | null
        created_by: number
        seo_title: string | null
        seo_description: string | null
        canonical_url: string | null
        og_image_media_id: number | null
        og_image_url: string | null
        translations: { locale: string; title: string; description: string | null; objectives: string | null }[]
    }
    errors: Record<string, string>
}

export default function ProjectsForm(props: Props) {
    const locale = useAdminLocale()
    const { data, setData, post, processing, errors } = useForm({
        slug: props.project?.slug || '',
        start_date: props.project?.start_date || '',
        end_date: props.project?.end_date || '',
        status: props.project?.status || 'planned',
        cover_media_id: props.project?.cover_media_id ?? '',
        cover_image_url: props.project?.cover_image_url || '',
        created_by: props.project?.created_by || '',
        seo_title: props.project?.seo_title || '',
        seo_description: props.project?.seo_description || '',
        canonical_url: props.project?.canonical_url || '',
        og_image_media_id: props.project?.og_image_media_id ?? '',
        og_image_url: props.project?.og_image_url || '',
        translations: {
            ar: {
                title: props.project?.translations.find((t) => t.locale === 'ar')?.title || '',
                description: props.project?.translations.find((t) => t.locale === 'ar')?.description || '',
                objectives: props.project?.translations.find((t) => t.locale === 'ar')?.objectives || '',
            },
            fr: {
                title: props.project?.translations.find((t) => t.locale === 'fr')?.title || '',
                description: props.project?.translations.find((t) => t.locale === 'fr')?.description || '',
                objectives: props.project?.translations.find((t) => t.locale === 'fr')?.objectives || '',
            },
        },
    })

    const isEdit = !!props.project

    const save = (e: React.FormEvent) => {
        e.preventDefault()
        const endpoint = isEdit ? `/dashboard/projects/${props.project!.id}` : '/dashboard/projects'
        const method = isEdit ? 'put' : 'post'
        post[method](endpoint, {
            preserveScroll: true,
            onSuccess: () => {
                window.location.href = '/dashboard/projects'
            },
        })
    }

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier le projet' : 'Nouveau projet'} />
            <div className="flex items-center justify-between mb-6">
                <Link href="/dashboard/projects" className="flex items-center gap-2 text-[#1f7a4d] hover:underline">
                    <ArrowLeft className="h-4 w-4" />
                    Retour aux projets
                </Link>
                <h1 className="text-3xl font-black">{isEdit ? 'Modifier le projet' : 'Nouveau projet'}</h1>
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
                            placeholder="projet-sante"
                        />
                        {errors.slug && <p className="text-xs text-[#b84b3c] mt-1">{errors.slug}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Date de début</label>
                        <input
                            type="date"
                            name="start_date"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.start_date}
                            onInput={(e) => setData('start_date', e.currentTarget.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Date de fin</label>
                        <input
                            type="date"
                            name="end_date"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.end_date}
                            onInput={(e) => setData('end_date', e.currentTarget.value)}
                        />
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Statut</label>
                        <select
                            name="status"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.status}
                            onChange={(e) => setData('status', e.currentTarget.value)}
                        >
                            <option value="planned">Planifié</option>
                            <option value="active">Actif</option>
                            <option value="completed">Terminé</option>
                            <option value="archived">Archivé</option>
                        </select>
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
                        {isEdit ? 'Mettre à jour' : 'Créer le projet'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    )
}


