import { Head } from '@inertiajs/react'
import { Plus, Trash2, Edit3, Play, FileText } from 'lucide-react'
import { Link, useForm } from '@inertiajs/react'
import { AdminLayout } from '@\/Pages\/components\/AdminLayout'

type PostItem = {
    id: number
    slug: string
    status: string
    published_at: string | null
    author: { name: string }
    category: { translations: { locale: string; title: string }[] }
    translations: { locale: string; title: string }[]
    cover_image_url: string | null
}

type Props = {
    posts: {
        data: PostItem[]
        links: { url: string | null; label: string; active: boolean }[]
    }
    locales: string[]
}

export default function PostsIndex(props: Props) {
    const { data: posts, links } = props.posts

    return (
        <AdminLayout>
            <Head title="Posts" />
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-black">Actualités</h1>
                    <p className="text-[#657462]">Gérez les articles publiés sur le site.</p>
                </div>
                <Link href="/dashboard/posts/create" className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-4 py-2 text-sm font-bold text-white hover:bg-[#17643e]">
                    <Plus className="h-4 w-4" />
                    Nouvel article
                </Link>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Titre</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Catégorie</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Auteur</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Statut</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Publié le</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {posts.length ? (
                            posts.map((post) => {
                                const ar = post.translations.find((t) => t.locale === 'ar')
                                const fr = post.translations.find((t) => t.locale === 'fr')
                                const title = fr?.title || ar?.title || post.slug
                                const category = post.category?.translations.find((t) => t.locale === 'fr')?.title || post.category?.translations[0]?.title || ''
                                return (
                                    <tr key={post.id} className="hover:bg-[#f8faf7]">
                                        <td className="px-4 py-3">
                                            <div className="font-medium">{title}</div>
                                            <div className="text-xs text-[#657462]">{post.slug}</div>
                                        </td>
                                        <td className="px-4 py-3">{category}</td>
                                        <td className="px-4 py-3">{post.author?.name || '—'}</td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                    post.status === 'published'
                                                        ? 'bg-[#e9f1e7] text-[#1f7a4d]'
                                                        : post.status === 'archived'
                                                        ? 'bg-[#fdecea] text-[#b84b3c]'
                                                        : 'bg-[#f5f7f4] text-[#657462]'
                                                }`}
                                            >
                                                {post.status === 'published' ? 'Publié' : post.status === 'archived' ? 'Archivé' : 'Brouillon'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">{post.published_at || '—'}</td>
                                        <td className="px-4 py-3 text-right">
                                            <Link href={`/dashboard/posts/${post.id}/edit`} className="text-[#1f7a4d] hover:underline mr-2">
                                                <Edit3 className="h-4 w-4" />
                                            </Link>
                                            {post.status === 'draft' && (
                                                <Link
                                                    href={`/dashboard/posts/${post.id}/publish`}
                                                    method="post"
                                                    className="text-[#17643e] hover:underline mr-2"
                                                >
                                                    <Play className="h-4 w-4" />
                                                </Link>
                                            )}
                                            <Link
                                                href={`/dashboard/posts/${post.id}`}
                                                method="delete"
                                                className="text-[#b84b3c] hover:underline"
                                                onClick={(e) => {
                                                    e.preventDefault()
                                                    if (window.confirm('Supprimer cet article ?')) {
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
                                <td colSpan="6" className="px-4 py-6 text-center text-[#657462]">
                                    Aucun article pour le moment.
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


