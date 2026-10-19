import { Head } from '@inertiajs/react'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { Link, useForm } from '@inertiajs/react'
import { AdminLayout } from '@/Pages/components/AdminLayout'
import { useAdminLocale, t } from '@/Pages/components/useAdminLocale'

type Props = {
    role?: {
        id: number
        name: string
        permissions: { id: number; name: string }[]
    }
    permissions: { id: number; name: string }[]
    errors: Record<string, string>
}

export default function RolesForm(props: Props) {
    const locale = useAdminLocale()
    const { data, setData, post, processing, errors, recentErrors } = useForm({
        name: props.role?.name || '',
        permission_ids: props.role?.permissions.map((p) => p.id) || [],
    })

    const isEdit = !!props.role

    const save = (e: React.FormEvent) => {
        e.preventDefault()
        const endpoint = isEdit ? `/dashboard/roles/${props.role!.id}` : '/dashboard/roles'
        const method = isEdit ? 'put' : 'post'
        post[method](endpoint, {
            preserveScroll: true,
            onError: () => {},
            onSuccess: () => {
                window.location.href = '/dashboard/roles'
            },
        })
    }

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier le rôle' : 'Nouveau rôle'} />
            <div className="flex items-center justify-between mb-6">
                <Link href="/dashboard/roles" className="flex items-center gap-2 text-[#1f7a4d] hover:underline">
                    <ArrowLeft className="h-4 w-4" />
                    Retour aux rôles
                </Link>
                <h1 className="text-3xl font-black">{isEdit ? 'Modifier le rôle' : 'Nouveau rôle'}</h1>
            </div>

            <form onSubmit={save} className="rounded-xl border border-[#dfe7dc] bg-white p-6 max-w-2xl">
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Nom du rôle</label>
                        <input
                            type="text"
                            name="name"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.name}
                            onInput={(e) => setData('name', e.currentTarget.value)}
                            placeholder="ex: editeur"
                        />
                        {errors.name && <p className="text-xs text-[#b84b3c] mt-1">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Permissions</label>
                        <div className="grid gap-2 sm:grid-cols-2 max-h-60 overflow-y-auto p-3 rounded-md border border-[#cbd9c7] bg-[#fafafa]">
                            {props.permissions.map((perm) => (
                                <label key={perm.id} className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="permission_ids"
                                        value={perm.id}
                                        checked={data.permission_ids.includes(perm.id)}
                                        onChange={(e) => {
                                            if (e.currentTarget.checked) {
                                                setData('permission_ids', [...data.permission_ids, perm.id])
                                            } else {
                                                setData('permission_ids', data.permission_ids.filter((id) => id !== perm.id))
                                            }
                                        }}
                                        className="rounded border-[#cbd9c7] text-[#1f7a4d] focus:ring-[#1f7a4d]"
                                    />
                                    {perm.name}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="mt-6 flex items-center gap-3">
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 hover:bg-[#17643e]"
                        >
                            {isEdit ? 'Mettre à jour' : 'Créer le rôle'}
                        </button>
                    </div>
                </div>
            </form>
        </AdminLayout>
    )
}
