import { Head } from '@inertiajs/react'
import { ArrowLeft, ShieldCheck, Calendar, FileText } from 'lucide-react'
import { Link, useForm } from '@inertiajs/react'
import { AdminLayout } from '@\/Pages\/components\/AdminLayout'
import { useAdminLocale, t } from '@/Pages/components/useAdminLocale'

type Props = {
    users: { id: number; name: string }[]
    media: { id: number; path: string }[]
    member?: {
        id: number
        user_id: number
        membership_number: string
        position: string
        joined_at: string
        status: string
        bio: string | null
        photo_media_id: number | null
    }
    errors: Record<string, string>
}

export default function MembersForm(props: Props) {
    const locale = useAdminLocale()
    const { data, setData, post, processing, errors } = useForm({
        user_id: props.member?.user_id || '',
        membership_number: props.member?.membership_number || '',
        position: props.member?.position || '',
        joined_at: props.member?.joined_at || '',
        status: props.member?.status || 'active',
        bio: props.member?.bio || '',
        photo_media_id: props.member?.photo_media_id ?? '',
    })

    const isEdit = !!props.member

    const save = (e: React.FormEvent) => {
        e.preventDefault()
        const endpoint = isEdit ? `/dashboard/members/${props.member!.id}` : '/dashboard/members'
        const method = isEdit ? 'put' : 'post'
        post[method](endpoint, {
            preserveScroll: true,
            onSuccess: () => {
                window.location.href = '/dashboard/members'
            },
        })
    }

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier le membre' : 'Nouveau membre'} />
            <div className="flex items-center justify-between mb-6">
                <Link href="/dashboard/members" className="flex items-center gap-2 text-[#1f7a4d] hover:underline">
                    <ArrowLeft className="h-4 w-4" />
                    Retour aux membres
                </Link>
                <h1 className="text-3xl font-black">{isEdit ? 'Modifier le membre' : 'Nouveau membre'}</h1>
            </div>

            <form onSubmit={save} className="rounded-xl border border-[#dfe7dc] bg-white p-6 max-w-2xl">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Utilisateur</label>
                        <select
                            name="user_id"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.user_id}
                            onChange={(e) => setData('user_id', e.currentTarget.value)}
                        >
                            {props.users.map((u) => (
                                <option key={u.id} value={u.id}>{u.name}</option>
                            ))}
                        </select>
                        {errors.user_id && <p className="text-xs text-[#b84b3c] mt-1">{errors.user_id}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Numéro d’adhésion</label>
                        <input
                            type="text"
                            name="membership_number"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.membership_number}
                            onInput={(e) => setData('membership_number', e.currentTarget.value)}
                            placeholder="AK-2026-001"
                        />
                        {errors.membership_number && <p className="text-xs text-[#b84b3c] mt-1">{errors.membership_number}</p>}
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Poste / Fonction</label>
                        <input
                            type="text"
                            name="position"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.position}
                            onInput={(e) => setData('position', e.currentTarget.value)}
                            placeholder="Trésorier, Secrétaire, etc."
                        />
                        {errors.position && <p className="text-xs text-[#b84b3c] mt-1">{errors.position}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Date d’adhésion</label>
                        <input
                            type="date"
                            name="joined_at"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.joined_at}
                            onInput={(e) => setData('joined_at', e.currentTarget.value)}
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
                            <option value="active">Actif</option>
                            <option value="inactive">Inactif</option>
                            <option value="suspended">Suspendu</option>
                        </select>
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Biographie</label>
                        <textarea
                            name="bio"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d] h-24"
                            value={data.bio}
                            onInput={(e) => setData('bio', e.currentTarget.value)}
                            placeholder="Présentation du membre..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Photo (media ID)</label>
                        <input
                            type="number"
                            name="photo_media_id"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.photo_media_id}
                            onInput={(e) => setData('photo_media_id', Number(e.currentTarget.value))}
                            min="0"
                            placeholder="ID du média"
                        />
                    </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                    <button
                        type="submit"
                        disabled={processing}
                        className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 hover:bg-[#17643e]"
                    >
                        {isEdit ? 'Mettre à jour' : 'Créer le membre'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    )
}


