import { HandHeart, ShieldCheck, Sprout, MapPin, Calendar, Heart, BookOpen, Sun } from 'lucide-react'
import type React from 'react'
import { PublicLayout } from './components/PublicLayout'

type Props = {
    locale: 'ar' | 'fr'
    seo: { title: string; description: string; canonical: string; ogImage?: string | null }
}

export default function About({ locale, seo }: Props) {
    const ar = locale === 'ar'

    const info = {
        ar: {
            title: 'من نحن',
            subtitle: 'جمعية أحفاد الخير للصحة والتنمية المستدامة',
            description: 'جمعية غير ربحية تأسست في 11 نونبر 2025، تتخذ من دوار أنكيد، جماعة مزكيتام، إقليم جرسيف مقرًا لها. تتبنى رؤية تقوم على خدمة الصالح العام من خلال مبادرات إنسانية وتنموية تسعى إلى تحسين جودة حياة الأفراد وتعزيز التضامن والتكافل داخل المجتمع.',
            founded: 'تاريخ التأسيس',
            foundedDate: '11 نونبر 2025',
            headquarters: 'المقر',
            headquartersValue: 'دوار أنكيد، جماعة مزكيتام، إقليم جرسيف',
            scope: 'المجال الجغرافي',
            scopeValue: 'محيط دوار أنكيد والمجتمع المحلي المرتبط به',
            domains: 'المجالات',
            domainsValue: 'الصحة والتنمية المستدامة',
            values: 'القيم',
            valuesList: ['التضامن', 'التكافل', 'العمل التطوعي', 'الاستثمار في الإنسان', 'الشفافية'],
            mission: 'رسالتنا',
            missionText: 'خدمة الصالح العام من خلال مبادرات إنسانية وتنموية تهدف إلى تحسين جودة حياة الأفراد، تعزيز روح التضامن والتكافل داخل المجتمع، والاهتمام بالأطفال والطفولة والتربية والقيم.',
            vision: 'رؤيتنا',
            visionText: 'بناء مجتمع متضامن ومستدام، حيث تُستثمر المبادرات المحلية في تحسين جودة حياة الأفراد، خاصة crianças و families، مع التأكيد على أن "الاستثمار الحقيقي هو الاستثمار في الإنسان".',
            activities: 'أبرز أنشطتنا',
            activity1: 'دعم أطفال دوار أنكيد during العطلة الصيفية من خلال توفير ألواح بلاستيكية لتحفيظ القرآن الكريم وقبعات لحمايتهم من أشعة الشمس.',
            principles: 'مبادئنا',
            principle1: 'الاستثمار في الإنسان',
            principle2: 'العمل التطوعي',
            principle3: 'التضامن والتكافل',
            principle4: 'الشفافية',
            contact: 'تواصل معنا',
            facebook: 'صفحتنا على Facebook',
            email: 'البريد الإلكتروني',
        },
        fr: {
            title: 'À propos',
            subtitle: 'Association Ahfad Al-Khair pour la santé et le développement durable',
            description: 'Association à but non lucratif fondée le 11 novembre 2025, dont le siège est au douar Ankid, commune de Mzkitam, province de Guercif. Elle adopte une vision visant à servir l\'intérêt général par des initiatives humanitaires et de développement cherchant à améliorer la qualité de vie des individus et à renforcer la solidarité et la coopération au sein de la communauté.',
            founded: 'Date de fondation',
            foundedDate: '11 novembre 2025',
            headquarters: 'Siège',
            headquartersValue: 'Douar Ankid, commune de Mzkitam, province de Guercif',
            scope: 'Zone d\'intervention',
            scopeValue: 'Environs du douar Ankid et communauté locale associée',
            domains: 'Domaines',
            domainsValue: 'Santé et développement durable',
            values: 'Valeurs',
            valuesList: ['Solidarité', 'Coopération', 'Bénévolat', 'Investissement humain', 'Transparence'],
            mission: 'Notre mission',
            missionText: 'Servir l\'intérêt général par des initiatives humanitaires et de développement visant à améliorer la qualité de vie des individus, renforcer l\'esprit de solidarité et de coopération au sein de la communauté, et accorder une attention particulière aux enfants, à l\'enfance, à l\'éducation et aux valeurs.',
            vision: 'Notre vision',
            visionText: 'Construire une communauté solidaire et durable, où les initiatives locales investissent dans l\'amélioration de la qualité de vie des individus, en particulier des enfants et des familles, tout en affirmant que "le vrai investissement est l\'investissement dans l\'être humain".',
            activities: 'Nos activités phares',
            activity1: 'Soutien aux enfants du douar Ankid pendant les vacances d\'été en fournissant des tablettes en plastique pour la mémorisation du Coran et des casquettes pour les protéger du soleil.',
            principles: 'Nos principes',
            principle1: 'Investissement dans l\'être humain',
            principle2: 'Travail bénévole',
            principle3: 'Solidarité et coopération',
            principle4: 'Transparence',
            contact: 'Contactez-nous',
            facebook: 'Notre page Facebook',
            email: 'Email',
        },
    }

    const t = ar ? info.ar : info.fr

    return (
        <PublicLayout locale={locale} seo={seo}>
            <main className="mx-auto max-w-6xl px-4 py-10">
                {/* Hero */}
                <section className="grid gap-8 md:grid-cols-[.9fr_1.1fr]">
                    <img src="/logo.jpeg" alt="Ahfad Al-Khair" className="h-72 w-full rounded-lg object-cover md:h-full" />
                    <div className="flex flex-col justify-center">
                        <h1 className="text-3xl font-black sm:text-4xl">{t.title}</h1>
                        <p className="mt-2 text-lg font-semibold text-[#1f7a4d]">{t.subtitle}</p>
                        <p className="mt-5 text-base leading-8 text-[#4c5d4f]">{t.description}</p>
                    </div>
                </section>

                {/* Info cards */}
                <section className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <InfoCard icon={<Calendar />} label={t.founded} value={t.foundedDate} />
                    <InfoCard icon={<MapPin />} label={t.headquarters} value={t.headquartersValue} />
                    <InfoCard icon={<Sprout />} label={t.scope} value={t.scopeValue} />
                    <InfoCard icon={<Heart />} label={t.domains} value={t.domainsValue} />
                </section>

                {/* Values */}
                <section className="mt-10">
                    <h2 className="text-2xl font-black mb-4">{t.values}</h2>
                    <div className="flex flex-wrap gap-2">
                        {t.valuesList.map((v) => (
                            <span key={v} className="rounded-full bg-[#e9f1e7] px-4 py-2 text-sm font-medium text-[#1f7a4d]">
                                {v}
                            </span>
                        ))}
                    </div>
                </section>

                {/* Mission & Vision */}
                <section className="mt-10 grid gap-6 md:grid-cols-2">
                    <div className="rounded-xl border border-[#dfe7dc] bg-white p-6">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#e8f1e5] text-[#1f7a4d]">
                                <HandHeart className="h-5 w-5" />
                            </span>
                            <h2 className="text-xl font-bold">{t.mission}</h2>
                        </div>
                        <p className="text-base leading-7 text-[#4c5d4f]">{t.missionText}</p>
                    </div>
                    <div className="rounded-xl border border-[#dfe7dc] bg-white p-6">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#e8f1e5] text-[#1f7a4d]">
                                <ShieldCheck className="h-5 w-5" />
                            </span>
                            <h2 className="text-xl font-bold">{t.vision}</h2>
                        </div>
                        <p className="text-base leading-7 text-[#4c5d4f]">{t.visionText}</p>
                    </div>
                </section>

                {/* Key activity */}
                <section className="mt-10 rounded-xl border border-[#dfe7dc] bg-white p-6">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#e8f1e5] text-[#1f7a4d]">
                            <BookOpen className="h-5 w-5" />
                        </span>
                        <h2 className="text-xl font-bold">{t.activities}</h2>
                    </div>
                    <p className="text-base leading-7 text-[#4c5d4f]">{t.activity1}</p>
                </section>

                {/* Principles */}
                <section className="mt-10">
                    <h2 className="text-2xl font-black mb-4">{t.principles}</h2>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <Principle icon={<Sprout />} title={t.principle1} />
                        <Principle icon={<HandHeart />} title={t.principle2} />
                        <Principle icon={<ShieldCheck />} title={t.principle3} />
                        <Principle icon={<ShieldCheck />} title={t.principle4} />
                    </div>
                </section>

                {/* Contact */}
                <section className="mt-10 rounded-xl border border-[#dfe7dc] bg-white p-6">
                    <h2 className="text-xl font-bold mb-3">{t.contact}</h2>
                    <div className="space-y-2 text-[#4c5d4f]">
                        <p><strong>Facebook:</strong> <a href="https://www.facebook.com/assahfadkhayr/" className="text-[#1f7a4d] hover:underline" target="_blank" rel="noopener noreferrer">جمعية أحفاد الخير على Facebook</a></p>
                        <p><strong>{t.email}:</strong> <a href="mailto:contact@ahfad-al-khair.org" className="text-[#1f7a4d] hover:underline">contact@ahfad-al-khair.org</a></p>
                    </div>
                </section>
            </main>
        </PublicLayout>
    )
}

function InfoCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
    return (
        <div className="rounded-lg border border-[#dfe7dc] bg-white p-4">
            <div className="flex items-center gap-2 text-[#1f7a4d] mb-1">
                <span className="[&_svg]:h-4 [&_svg]:w-4">{icon}</span>
                <span className="text-xs font-medium text-[#657462]">{label}</span>
            </div>
            <p className="text-sm font-bold text-[#17211a]">{value}</p>
        </div>
    )
}

function Principle({ icon, title }: { icon: React.ReactNode; title: string }) {
    return (
        <div className="rounded-lg border border-[#dfe7dc] bg-white p-4 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#e8f1e5] text-[#1f7a4d] mx-auto [&_svg]:h-5 [&_svg]:w-5">{icon}</span>
            <h3 className="mt-3 text-sm font-bold">{title}</h3>
        </div>
    )
}
