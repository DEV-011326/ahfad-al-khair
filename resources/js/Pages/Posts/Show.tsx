import { DetailArticle } from '../components/DetailArticle'
import { PublicLayout } from '../components/PublicLayout'

export default function PostShow({ locale, seo, post }: any) {
    return (
        <PublicLayout locale={locale} seo={seo}>
            <DetailArticle item={post} locale={locale} />
        </PublicLayout>
    )
}
