import { CalendarDays, MapPin, UsersRound } from 'lucide-react'
import type React from 'react'

type Detail = {
    title?: string | null
    content?: string | null
    description?: string | null
    objectives?: string | null
    results?: string | null
    image?: string | null
    date?: string | null
    publishedAt?: string | null
    location?: string | null
    beneficiariesCount?: number
    category?: string | null
}

export function DetailArticle({ item, locale }: { item: Detail; locale: 'ar' | 'fr' }) {
    return (
        <main className="mx-auto max-w-4xl px-4 py-10">
            <div className="mb-5 flex flex-wrap gap-3 text-sm font-semibold text-[#657462]">
                {item.category ? <span>{item.category}</span> : null}
                {item.date || item.publishedAt ? <Meta icon={<CalendarDays />} text={item.date ?? item.publishedAt ?? ''} /> : null}
                {item.location ? <Meta icon={<MapPin />} text={item.location} /> : null}
                {typeof item.beneficiariesCount === 'number' ? <Meta icon={<UsersRound />} text={`${item.beneficiariesCount}`} /> : null}
            </div>
            <h1 className="text-3xl font-black leading-tight sm:text-5xl">{item.title}</h1>
            <div className="mt-8 aspect-[16/9] overflow-hidden rounded-lg bg-[#dce8d8]">
                {item.image ? <img src={item.image} alt="" className="h-full w-full object-cover" /> : null}
            </div>
            <div className="prose prose-neutral mt-8 max-w-none text-[#344238] prose-p:leading-8">
                <p>{item.content ?? item.description}</p>
                {item.objectives ? (
                    <>
                        <h2>{locale === 'ar' ? 'الأهداف' : 'Objectifs'}</h2>
                        <p>{item.objectives}</p>
                    </>
                ) : null}
                {item.results ? (
                    <>
                        <h2>{locale === 'ar' ? 'النتائج' : 'Résultats'}</h2>
                        <p>{item.results}</p>
                    </>
                ) : null}
            </div>
        </main>
    )
}

function Meta({ icon, text }: { icon: React.ReactNode; text: string }) {
    return <span className="inline-flex items-center gap-1 [&_svg]:h-4 [&_svg]:w-4">{icon}{text}</span>
}
