import { Head } from '@inertiajs/react'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { Link, useForm } from '@inertiajs/react'
import { AdminLayout } from '@/Pages/components/AdminLayout'
import { useAdminLocale, t } from '@/Pages/components/useAdminLocale'

type Props = {
    permission?: {
        id: number
        name: string
    }
    errors: Record<string, string>
}

export default function PermissionsForm(props: Props) {
    const locale = useAdminLocale()
    const { data, setData, post, processing, errors } = useForm({
        name: props.permission?.name || '',
    })

    const isEdit = !!props.permission

    const save = (e: React.FormEvent) => {
        e.preventDefault()
        const endpoint = isEdit
            ? `/dashboard/permissions/${props.permission!.id}`
            : '/dashboard/permissions'
        const method = isEdit ? 'put' : 'post'
        post[method](endpoint, {
            preserveScroll: true,
            onError: () => {},
            onSuccess: () => {
                window.location.href = '/dashboard/permissions'
            },
        })
    }

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier la permission' : 'Nouvelle permission'} />
            <div className="flex items-center justify-between mb-6">
                <Link href="/dashboard/permissions" className="flex items-center gap-2 text-[#1f7a4d] hover:underline">
                    <ArrowLeft className="h-4 w-4" />
                    Retour aux permissions
                </Link>
                <h1 className="text-3xl font-black">{isEdit ? 'Modifier la permission' : 'Nouvelle permission'}</h1>
            </div>

            <form onSubmit={save} className="rounded-xl border border-[#dfe7dc] bg-white p-6 max-w-lg">
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-[#425243] mb-1">Nom de la permission</label>
                        <input
                            type="text"
                            name="name"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.name}
                            onInput={(e) => setData('name', e.currentTarget.value)}
                            placeholder="ex: posts.create"
                        />
                        {errors.name && <p className="text-xs text-[#b84b3c] mt-1">{errors.name}</p>}
                    </div>

                    <div className="mt-6 flex items-center gap-3">
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 hover:bg-[#17643e]"
                        >
                            {isEdit ? 'Mettre à jour' : 'Créer la permission'}
                        </button>
                    </div>
                </div>
            </form>
        </AdminLayout>
    )
}
