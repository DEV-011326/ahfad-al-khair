import { DetailArticle } from '../components/DetailArticle'
import { PublicLayout } from '../components/PublicLayout'

export default function ActivityShow({ locale, seo, activity }: any) {
    return (
        <PublicLayout locale={locale} seo={seo}>
            <DetailArticle item={activity} locale={locale} />
        </PublicLayout>
    )
}
