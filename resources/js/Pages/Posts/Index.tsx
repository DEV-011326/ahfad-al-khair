import { PublicLayout } from '../components/PublicLayout'
import { PaginatedGrid } from '../components/PaginatedGrid'

export default function PostsIndex({ locale, seo, posts }: any) {
    return (
        <PublicLayout locale={locale} seo={seo}>
            <PaginatedGrid title={locale === 'ar' ? 'الأخبار' : 'Actualités'} items={posts} base="/actualites" locale={locale} />
        </PublicLayout>
    )
}
