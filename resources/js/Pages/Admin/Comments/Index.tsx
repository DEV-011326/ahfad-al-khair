import { Head } from '@inertiajs/react'
import { MessageCircle, Trash2, Edit3, CheckCircle, XCircle } from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@/Pages/components/AdminLayout'
import { useAdminLocale, t } from '@/Pages/components/useAdminLocale'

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
    const locale = useAdminLocale()
    const { data: comments, links } = props.comments
    const isAr = locale === 'ar'

    return (
        <AdminLayout>
            <Head title={t(locale, 'Commentaires', 'التعليقات')} />
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-black">{t(locale, 'Commentaires', 'التعليقات')}</h1>
                    <p className="text-[#657462]">{t(locale, 'Modérez les commentaires des utilisateurs.', 'أشراف على تعليقات المستخدمين.')}</p>
                </div>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t(locale, 'Auteur', 'الكاتب')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t(locale, 'Contenu', 'المحتوى')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t(locale, 'Statut', 'الحالة')}</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">{t(locale, 'Date', 'التاريخ')}</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">{t(locale, 'Actions', 'إجراءات')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {comments.length ? (
                            comments.map((comment) => (
                                <tr key={comment.id} className="hover:bg-[#f8faf7]">
                                    <td className="px-4 py-3">{comment.user?.name || '—'}</td>
                                    <td className="px-4 py-3 max-w-xs truncate">{comment.body}</td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                comment.status === 'approved'
                                                    ? 'bg-[#e9f1e7] text-[#1f7a4d]'
                                                    : comment.status === 'rejected'
                                                    ? 'bg-[#fdecea] text-[#b84b3c]'
                                                    : 'bg-[#f5f7f4] text-[#657462]'
                                            }`}
                                        >
                                            {comment.status === 'approved' ? t(locale, 'Approuvé', 'موافق') : comment.status === 'rejected' ? t(locale, 'Rejeté', 'مرفوض') : t(locale, 'En attente', 'في الانتظار')}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">{comment.created_at}</td>
                                    <td className="px-4 py-3 text-right">
                                        <Link href={`/dashboard/comments/${comment.id}?locale=${locale}`} method="put" className="text-[#1f7a4d] hover:underline mr-2">
                                            <CheckCircle className="h-4 w-4" />
                                        </Link>
                                        <Link href={`/dashboard/comments/${comment.id}?locale=${locale}`} method="delete" className="text-[#b84b3c] hover:underline">
                                            <Trash2 className="h-4 w-4" />
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="px-4 py-6 text-center text-[#657462]">
                                    {t(locale, 'Aucun commentaire pour le moment.', 'لا توجد تعليقات حاليا.')}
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
                                    href={link.url + (link.url.includes('?') ? '&' : '?') + 'locale=' + locale}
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
