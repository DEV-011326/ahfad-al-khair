import { Head } from '@inertiajs/react'
import { Mail, Trash2, Edit3 } from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@\/Pages\/components\/AdminLayout'

type MessageItem = {
    id: number
    name: string
    email: string
    subject: string | null
    message: string
    status: string
    created_at: string
}

type Props = {
    messages: {
        data: MessageItem[]
        links: { url: string | null; label: string; active: boolean }[]
    }
}

export default function MessagesIndex(props: Props) {
    const { data: messages, links } = props.messages

    return (
        <AdminLayout>
            <Head title="Messages" />
            <div className="mb-6">
                <h1 className="text-3xl font-black">Messages de contact</h1>
                <p className="text-[#657462]">Consultez les messages envoyés via le formulaire de contact.</p>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Nom</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Email</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Sujet</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Statut</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Date</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {messages.length ? (
                            messages.map((message) => (
                                <tr key={message.id} className="hover:bg-[#f8faf7]">
                                    <td className="px-4 py-3">{message.name}</td>
                                    <td className="px-4 py-3">{message.email}</td>
                                    <td className="px-4 py-3 max-w-xs truncate">{message.subject || '—'}</td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                message.status === 'unread'
                                                    ? 'bg-[#fdecea] text-[#b84b3c]'
                                                    : message.status === 'read'
                                                    ? 'bg-[#e9f1e7] text-[#1f7a4d]'
                                                    : 'bg-[#f5f7f4] text-[#657462]'
                                            }`}
                                        >
                                            {message.status === 'unread' ? 'Non lu' : message.status === 'read' ? 'Lu' : 'Archivé'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">{message.created_at}</td>
                                    <td className="px-4 py-3 text-right">
                                        <Link
                                            href={`/dashboard/messages/${message.id}`}
                                            method="delete"
                                            className="text-[#b84b3c] hover:underline"
                                            onClick={(e) => {
                                                e.preventDefault()
                                                if (window.confirm('Supprimer ce message ?')) {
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
                                    Aucun message pour le moment.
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


