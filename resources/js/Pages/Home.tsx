import { Link } from '@inertiajs/react'
import { Activity, BarChart3, FolderKanban, Newspaper } from 'lucide-react'
import type { CardItem } from './components/ContentCard'
import { ContentCard } from './components/ContentCard'
import { PublicLayout } from './components/PublicLayout'

type Props = {
    locale: 'ar' | 'fr'
    seo: { title: string; description: string; canonical: string; ogImage?: string | null }
    stats: { posts: number; activities: number; projects: number; beneficiaries: number }
    latestPosts: CardItem[]
    latestActivities: CardItem[]
    latestProjects: CardItem[]
}

const text = {
    ar: {
        hero: 'جمعية أحفاد الخير',
        tagline: 'للصحة والتنمية المستدامة',
        lead: 'جمعية غير ربحية تأسست في 11 نونبر 2025، تهدف إلى خدمة الصالح العام من خلال مبادرات إنسانية وتنموية في دوار أنكيد، جماعة مزكيتام، إقليم جرسيف.',
        cta: 'استكشف الأنشطة',
        stats: ['أخبار منشورة', 'أنشطة منشورة', 'مشاريع منشورة', 'مستفيدون'],
        sections: ['آخر الأنشطة', 'آخر المشاريع', 'آخر الأخبار'],
    },
    fr: {
        hero: 'Ahfad Al-Khair',
        tagline: 'Pour la santé et le développement durable',
        lead: 'Association à but non lucratif fondée le 11 novembre 2025, visant à servir l\'intérêt général par des initiatives humanitaires et de développement dans le douar Ankid, commune de Mzkitam, province de Guercif.',
        cta: 'Voir les activités',
        stats: ['Actualités publiées', 'Activités publiées', 'Projets publiés', 'Bénéficiaires'],
        sections: ['Dernières activités', 'Derniers projets', 'Dernières actualités'],
    },
}

export default function Home(props: Props) {
    const t = text[props.locale]
    const statValues = [props.stats.posts, props.stats.activities, props.stats.projects, props.stats.beneficiaries]
    const icons = [Newspaper, Activity, FolderKanban, BarChart3]

    return (
        <PublicLayout locale={props.locale} seo={props.seo}>
            <main>
                <section className="bg-[#e8f1e5]">
                    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.1fr_.9fr] md:py-16">
                    <div className="flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-4">
                            <img src="/logo.jpeg" alt="Ahfad Al-Khair" className="h-16 w-16 rounded-full object-cover border-2 border-[#1f7a4d]/20" />
                            <div>
                                <h1 className="text-4xl font-black leading-tight sm:text-5xl">{t.hero}</h1>
                                <p className="text-lg font-semibold text-[#1f7a4d]">{t.tagline}</p>
                            </div>
                        </div>
                        <p className="mt-3 max-w-xl text-base leading-8 text-[#405043]">{t.lead}</p>
                        <div className="mt-7 flex flex-wrap gap-3">
                            <Link href={`/activites?locale=${props.locale}`} className="inline-flex w-fit rounded-md bg-[#1f7a4d] px-5 py-3 text-sm font-bold text-white hover:bg-[#17643e]">
                                {t.cta}
                            </Link>
                            <Link href={`/a-propos?locale=${props.locale}`} className="inline-flex w-fit rounded-md border border-[#1f7a4d] px-5 py-3 text-sm font-bold text-[#1f7a4d] hover:bg-[#e9f1e7]">
                                {props.locale === 'ar' ? 'من نحن' : 'Qui sommes-nous'}
                            </Link>
                        </div>
                    </div>
                    <div className="min-h-64 overflow-hidden rounded-lg bg-[#cddfc8] shadow-lg">
                        <img src="/logo.jpeg" alt="Ahfad Al-Khair" className="h-full w-full object-cover" />
                    </div>
                    </div>
                </section>

                <section className="mx-auto grid max-w-6xl gap-3 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
                    {statValues.map((value, index) => {
                        const Icon = icons[index]
                        return (
                            <div key={t.stats[index]} className="rounded-lg border border-[#dfe7dc] bg-white p-4">
                                <Icon className="h-5 w-5 text-[#b84b3c]" />
                                <div className="mt-3 text-3xl font-black">{Number(value).toLocaleString(props.locale === 'ar' ? 'ar-MA' : 'fr-FR')}</div>
                                <div className="text-sm text-[#657462]">{t.stats[index]}</div>
                            </div>
                        )
                    })}
                </section>

                <Section title={t.sections[0]} items={props.latestActivities} base="/activites" locale={props.locale} />
                <Section title={t.sections[1]} items={props.latestProjects} base="/projets" locale={props.locale} />
                <Section title={t.sections[2]} items={props.latestPosts} base="/actualites" locale={props.locale} />
            </main>
        </PublicLayout>
    )
}

function Section({ title, items, base, locale }: { title: string; items: CardItem[]; base: string; locale: 'ar' | 'fr' }) {
    return (
        <section className="mx-auto max-w-6xl px-4 py-8">
            <h2 className="mb-4 text-2xl font-black">{title}</h2>
            {items.length ? (
                <div className="grid gap-4 md:grid-cols-3">
                    {items.map((item) => <ContentCard key={item.slug} item={item} href={`${base}/${item.slug}`} locale={locale} />)}
                </div>
            ) : (
                <div className="rounded-lg border border-dashed border-[#cbd9c7] bg-white p-6 text-sm text-[#657462]">
                    {locale === 'ar' ? 'لا يوجد محتوى منشور حاليا.' : 'Aucun contenu publié pour le moment.'}
                </div>
            )}
        </section>
    )
}
