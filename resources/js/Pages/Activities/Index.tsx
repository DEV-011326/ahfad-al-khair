import { PublicLayout } from '../components/PublicLayout'
import { PaginatedGrid } from '../components/PaginatedGrid'

export default function ActivitiesIndex({ locale, seo, activities }: any) {
    return (
        <PublicLayout locale={locale} seo={seo}>
            <PaginatedGrid title={locale === 'ar' ? 'الأنشطة' : 'Activités'} items={activities} base="/activites" locale={locale} />
        </PublicLayout>
    )
}
