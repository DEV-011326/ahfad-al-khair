import { Link } from '@inertiajs/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export type CardItem = {
    slug: string
    title?: string | null
    excerpt?: string | null
    description?: string | null
    image?: string | null
    date?: string | null
    publishedAt?: string | null
    category?: string | null
    beneficiariesCount?: number
}

export function ContentCard({ item, href, locale }: { item: CardItem; href: string; locale: 'ar' | 'fr' }) {
    const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight

    return (
        <article className="overflow-hidden rounded-lg border border-[#dfe7dc] bg-white shadow-sm">
            <div className="aspect-[16/9] bg-[#dce8d8]">
                {item.image ? (
                    <img src={item.image} alt="" className="h-full w-full object-cover" loading="lazy" />
                ) : (
                    <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,#dce8d8,#f4e8c9)] text-sm font-semibold text-[#48614d]">
                        Ahfad Al-Khair
                    </div>
                )}
            </div>
            <div className="space-y-3 p-4">
                <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#64725f]">
                    {item.category ? <span>{item.category}</span> : null}
                    {item.date || item.publishedAt ? <span>{item.date ?? item.publishedAt}</span> : null}
                </div>
                <h3 className="text-lg font-bold leading-snug text-[#17211a]">{item.title}</h3>
                <p className="line-clamp-3 text-sm leading-6 text-[#516154]">{item.excerpt ?? item.description}</p>
                <Link href={`${href}?locale=${locale}`} className="inline-flex items-center gap-2 text-sm font-bold text-[#1f7a4d]">
                    {locale === 'ar' ? 'اقرأ المزيد' : 'Lire plus'}
                    <Arrow className="h-4 w-4" />
                </Link>
            </div>
        </article>
    )
}
