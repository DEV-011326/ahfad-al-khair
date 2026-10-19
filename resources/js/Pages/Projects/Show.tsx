import { ContentCard } from '../components/ContentCard'
import { DetailArticle } from '../components/DetailArticle'
import { PublicLayout } from '../components/PublicLayout'

export default function ProjectShow({ locale, seo, project }: any) {
    return (
        <PublicLayout locale={locale} seo={seo}>
            <DetailArticle item={project} locale={locale} />
            {project.activities?.length ? (
                <section className="mx-auto max-w-4xl px-4 pb-10">
                    <h2 className="mb-4 text-2xl font-black">{locale === 'ar' ? 'أنشطة مرتبطة' : 'Activités liées'}</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {project.activities.map((activity: any) => (
                            <ContentCard key={activity.slug} item={activity} href={`/activites/${activity.slug}`} locale={locale} />
                        ))}
                    </div>
                </section>
            ) : null}
        </PublicLayout>
    )
}
