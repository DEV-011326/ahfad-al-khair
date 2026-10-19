import { Head } from '@inertiajs/react'
import { MessageCircle, Trash2, Edit3 } from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@\/Pages\/components\/AdminLayout'

type CommentItem = {
    id: number
    body: string
    status: string
    created_at: string
    user: { name: string }
    commentable_type: string
    commentable_id: number
}

type Props = {
    comments: {
        data: CommentItem[]
        links: { url: string | null; label: string; active: boolean }[]
    }
}

export default function CommentsIndex(props: Props) {
    const { data: comments, links } = props.comments

    return (
        <AdminLayout>
            <Head title="Commentaires" />
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-black">Commentaires</h1>
                    <p className="text-[#657462]">Modérez les commentaires des utilisateurs.</p>
                </div>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Utilisateur</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Contenu</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Contenu lié</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Statut</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Date</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {comments.length ? (
                            comments.map((comment) => (
                                <tr key={comment.id} className="hover:bg-[#f8faf7]">
                                    <td className="px-4 py-3">{comment.user.name}</td>
                                    <td className="px-4 py-3 max-w-xs truncate">{comment.body}</td>
                                    <td className="px-4 py-3 text-xs text-[#657462]">
                                        {comment.commentable_type.split('\\').pop()} #{comment.commentable_id}
                                    </td>
                                    <td className="px-4 py-3">
                                        <select
                                            value={comment.status}
                                            onChange={(e) => {
                                                if (window.confirm('Changer le statut de ce commentaire ?')) {
                                                    const form = document.createElement('form')
                                                    form.method = 'POST'
                                                    form.action = `/dashboard/comments/${comment.id}`
                                                    const methodInput = document.createElement('input')
                                                    methodInput.name = '_method'
                                                    methodInput.value = 'PUT'
                                                    form.appendChild(methodInput)
                                                    const tokenInput = document.createElement('input')
                                                    tokenInput.name = '_token'
                                                    tokenInput.value = ''
                                                    form.appendChild(tokenInput)
                                                    const statusInput = document.createElement('input')
                                                    statusInput.name = 'status'
                                                    statusInput.value = e.target.value
                                                    form.appendChild(statusInput)
                                                    document.body.appendChild(form)
                                                    form.requestSubmit()
                                                }
                                            }}
                                            className="rounded-md border border-[#cbd9c7] px-2 py-1 text-sm focus:border-[#1f7a4d] focus:ring-1 focus:ring-[#1f7a4d]"
                                        >
                                            <option value="pending">En attente</option>
                                            <option value="approved">Approuvé</option>
                                            <option value="rejected">Rejeté</option>
                                            <option value="spam">Spam</option>
                                        </select>
                                    </td>
                                    <td className="px-4 py-3">{comment.created_at}</td>
                                    <td className="px-4 py-3 text-right">
                                        <Link
                                            href={`/dashboard/comments/${comment.id}`}
                                            method="delete"
                                            className="text-[#b84b3c] hover:underline"
                                            onClick={(e) => {
                                                e.preventDefault()
                                                if (window.confirm('Supprimer ce commentaire ?')) {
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
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="px-4 py-6 text-center text-[#657462]">
                                    Aucun commentaire pour le moment.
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


