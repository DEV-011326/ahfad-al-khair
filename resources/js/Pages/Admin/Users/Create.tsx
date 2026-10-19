import { Head } from '@inertiajs/react'
import { ArrowLeft, UserPlus, ShieldCheck } from 'lucide-react'
import { Link, useForm } from '@inertiajs/react'
import { AdminLayout } from '@/Pages/components/AdminLayout'
import { useAdminLocale, t } from '@/Pages/components/useAdminLocale'

type Props = {
    user?: {
        id: number
        name: string
        email: string
        locale_pref: string | null
        roles: { id: number; name: string }[]
    }
    roles: { id: number; name: string }[]
    errors: Record<string, string>
}

export default function UsersForm(props: Props) {
    const locale = useAdminLocale()
    const { data, setData, post, processing, errors } = useForm({
        name: props.user?.name || '',
        email: props.user?.email || '',
        password: '',
        locale_pref: props.user?.locale_pref || 'ar',
        role_ids: props.user?.roles.map((r) => r.id) || [],
    })

    const isEdit = !!props.user

    const save = (e: React.FormEvent) => {
        e.preventDefault()
        const endpoint = isEdit ? `/dashboard/users/${props.user!.id}` : '/dashboard/users'
        const method = isEdit ? 'put' : 'post'
        post[method](endpoint, {
            preserveScroll: true,
            onError: () => {},
            onSuccess: () => {
                window.location.href = '/dashboard/users'
            },
        })
    }

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur'} />
            <div className="flex items-center justify-between mb-6">
                <Link href="/dashboard/users" className="flex items-center gap-2 text-[#1f7a4d] hover:underline">
                    <ArrowLeft className="h-4 w-4" />
                    Retour aux utilisateurs
                </Link>
                <h1 className="text-3xl font-black">{isEdit ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur'}</h1>
            </div>

            <form onSubmit={save} className="rounded-xl border border-[#dfe7dc] bg-white p-6 max-w-2xl">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Nom complet</label>
                        <input
                            type="text"
                            name="name"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.name}
                            onInput={(e) => setData('name', e.currentTarget.value)}
                            placeholder="Jean Dupont"
                        />
                        {errors.name && <p className="text-xs text-[#b84b3c] mt-1">{errors.name}</p>}
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.email}
                            onInput={(e) => setData('email', e.currentTarget.value)}
                            placeholder="jean@example.com"
                        />
                        {errors.email && <p className="text-xs text-[#b84b3c] mt-1">{errors.email}</p>}
                    </div>

                    {!isEdit && (
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-[#425243] mb-1">Mot de passe</label>
                            <input
                                type="password"
                                name="password"
                                className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                                value={data.password}
                                onInput={(e) => setData('password', e.currentTarget.value)}
                                placeholder="••••••••"
                            />
                            {errors.password && <p className="text-xs text-[#b84b3c] mt-1">{errors.password}</p>}
                        </div>
                    )}

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Langue</label>
                        <select
                            name="locale_pref"
                            className="w-full rounded-md border border-[#cbd9c7] px-3 py-2 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                            value={data.locale_pref}
                            onChange={(e) => setData('locale_pref', e.currentTarget.value)}
                        >
                            <option value="ar">Arabe</option>
                            <option value="fr">Français</option>
                        </select>
                    </div>

                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-[#425243] mb-1">Rôles</label>
                        <div className="grid gap-2 sm:grid-cols-2 max-h-60 overflow-y-auto p-3 rounded-md border border-[#cbd9c7] bg-[#fafafa]">
                            {props.roles.map((role) => (
                                <label key={role.id} className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="role_ids"
                                        value={role.id}
                                        checked={data.role_ids.includes(role.id)}
                                        onChange={(e) => {
                                            if (e.currentTarget.checked) {
                                                setData('role_ids', [...data.role_ids, role.id])
                                            } else {
                                                setData('role_ids', data.role_ids.filter((id) => id !== role.id))
                                            }
                                        }}
                                        className="rounded border-[#cbd9c7] text-[#1f7a4d] focus:ring-[#1f7a4d]"
                                    />
                                    {role.name}
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                    <button
                        type="submit"
                        disabled={processing}
                        className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 hover:bg-[#17643e]"
                    >
                        {isEdit ? 'Mettre à jour' : 'Créer l\'utilisateur'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    )
}
