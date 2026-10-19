import { PublicLayout } from '../components/PublicLayout'
import { PaginatedGrid } from '../components/PaginatedGrid'

export default function ProjectsIndex({ locale, seo, projects }: any) {
    return (
        <PublicLayout locale={locale} seo={seo}>
            <PaginatedGrid title={locale === 'ar' ? 'المشاريع' : 'Projets'} items={projects} base="/projets" locale={locale} />
        </PublicLayout>
    )
}
