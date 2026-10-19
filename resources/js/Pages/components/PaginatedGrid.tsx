import { Link } from '@inertiajs/react'
import type { CardItem } from './ContentCard'
import { ContentCard } from './ContentCard'

type Page<T> = {
    data: T[]
    links: { url: string | null; label: string; active: boolean }[]
}

export function PaginatedGrid({ title, items, base, locale }: { title: string; items: Page<CardItem>; base: string; locale: 'ar' | 'fr' }) {
    return (
        <main className="mx-auto max-w-6xl px-4 py-10">
            <h1 className="mb-6 text-3xl font-black">{title}</h1>
            {items.data.length ? (
                <div className="grid gap-4 md:grid-cols-3">
                    {items.data.map((item) => <ContentCard key={item.slug} item={item} href={`${base}/${item.slug}`} locale={locale} />)}
                </div>
            ) : (
                <div className="rounded-lg border border-dashed border-[#cbd9c7] bg-white p-6 text-sm text-[#657462]">
                    {locale === 'ar' ? 'لا يوجد محتوى منشور حاليا.' : 'Aucun contenu publié pour le moment.'}
                </div>
            )}
            <div className="mt-8 flex flex-wrap gap-2">
                {items.links.map((link, index) => link.url ? (
                    <Link
                        key={`${link.label}-${index}`}
                        href={link.url}
                        className={`rounded-md border px-3 py-2 text-sm ${link.active ? 'border-[#1f7a4d] bg-[#1f7a4d] text-white' : 'border-[#cbd9c7] bg-white text-[#425243]'}`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <span key={`${link.label}-${index}`} className="rounded-md border border-[#e3e9e1] px-3 py-2 text-sm text-[#9aa597]" dangerouslySetInnerHTML={{ __html: link.label }} />
                ))}
            </div>
        </main>
    )
}
