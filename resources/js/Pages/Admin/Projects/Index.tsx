import { Head } from '@inertiajs/react'
import { Plus, Trash2, Edit3, Calendar, MapPin } from 'lucide-react'
import { Link } from '@inertiajs/react'
import { AdminLayout } from '@\/Pages\/components\/AdminLayout'

type ProjectItem = {
    id: number
    slug: string
    status: string
    start_date: string | null
    end_date: string | null
    translations: { locale: string; title: string; description: string | null }[]
    cover_image_url: string | null
}

type Props = {
    projects: {
        data: ProjectItem[]
        links: { url: string | null; label: string; active: boolean }[]
    }
}

export default function ProjectsIndex(props: Props) {
    const { data: projects, links } = props.projects

    return (
        <AdminLayout>
            <Head title="Projets" />
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-black">Projets</h1>
                    <p className="text-[#657462]">Gérez les projets de l’association.</p>
                </div>
                <Link href="/dashboard/projects/create" className="flex items-center gap-2 rounded-md bg-[#1f7a4d] px-4 py-2 text-sm font-bold text-white hover:bg-[#17643e]">
                    <Plus className="h-4 w-4" />
                    Nouveau projet
                </Link>
            </div>

            <div className="rounded-xl border border-[#dfe7dc] bg-white">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#dfe7dc] bg-[#f8faf7]">
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Titre</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Début</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Fin</th>
                            <th className="px-4 py-3 text-left font-medium text-[#425243]">Statut</th>
                            <th className="px-4 py-3 text-right font-medium text-[#425243]">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe7dc]">
                        {projects.length ? (
                            projects.map((project) => {
                                const fr = project.translations.find((t) => t.locale === 'fr')
                                const ar = project.translations.find((t) => t.locale === 'ar')
                                const title = fr?.title || ar?.title || project.slug
                                return (
                                    <tr key={project.id} className="hover:bg-[#f8faf7]">
                                        <td className="px-4 py-3">
                                            <div className="font-medium">{title}</div>
                                            <div className="text-xs text-[#657462]">{project.slug}</div>
                                        </td>
                                        <td className="px-4 py-3"><Calendar className="h-4 w-4 inline mr-1 text-[#657462]" /> {project.start_date || '—'}</td>
                                        <td className="px-4 py-3"><MapPin className="h-4 w-4 inline mr-1 text-[#657462]" /> {project.end_date || '—'}</td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                    project.status === 'active'
                                                        ? 'bg-[#e9f1e7] text-[#1f7a4d]'
                                                        : project.status === 'completed'
                                                        ? 'bg-[#e9f1e7] text-[#1f7a4d]'
                                                        : project.status === 'planned'
                                                        ? 'bg-[#f5f7f4] text-[#657462]'
                                                        : 'bg-[#fdecea] text-[#b84b3c]'
                                                }`}
                                            >
                                                {project.status === 'active' ? 'Actif' : project.status === 'completed' ? 'Terminé' : project.status === 'planned' ? 'Planifié' : 'Archivé'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <Link href={`/dashboard/projects/${project.id}/edit`} className="text-[#1f7a4d] hover:underline mr-2">
                                                <Edit3 className="h-4 w-4" />
                                            </Link>
                                            <Link
                                                href={`/dashboard/projects/${project.id}`}
                                                method="delete"
                                                className="text-[#b84b3c] hover:underline"
                                                onClick={(e) => {
                                                    e.preventDefault()
                                                    if (window.confirm('Supprimer ce projet ?')) {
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
                                <td colSpan="5" className="px-4 py-6 text-center text-[#657462]">
                                    Aucun projet pour le moment.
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


