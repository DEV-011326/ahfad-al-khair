import { useForm } from '@inertiajs/react'
import { Send } from 'lucide-react'
import type React from 'react'
import { PublicLayout } from './components/PublicLayout'

type Props = {
    locale: 'ar' | 'fr'
    seo: { title: string; description: string; canonical: string; ogImage?: string | null }
}

export default function Contact({ locale, seo }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    })
    const ar = locale === 'ar'

    function submit(event: React.FormEvent) {
        event.preventDefault()
        post(`/contact?locale=${locale}`, {
            onSuccess: () => reset(),
        })
    }

    return (
        <PublicLayout locale={locale} seo={seo}>
            <main className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[.8fr_1.2fr]">
                <section>
                    <h1 className="text-3xl font-black">{ar ? 'اتصل بنا' : 'Contact'}</h1>
                    <p className="mt-4 leading-8 text-[#516154]">
                        {ar ? 'أرسل رسالتك أو اقتراحك، وسنراجعها من القناة الرسمية للجمعية.' : 'Envoyez votre message ou proposition via le canal officiel de l’association.'}
                    </p>
                </section>
                <form onSubmit={submit} className="grid gap-4 rounded-lg border border-[#dfe7dc] bg-white p-5">
                    <Field label={ar ? 'الاسم' : 'Nom'} error={errors.name}>
                        <input value={data.name} onChange={(e) => setData('name', e.target.value)} className="input" />
                    </Field>
                    <Field label={ar ? 'البريد الإلكتروني' : 'Email'} error={errors.email}>
                        <input type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} className="input" />
                    </Field>
                    <Field label={ar ? 'الموضوع' : 'Sujet'} error={errors.subject}>
                        <input value={data.subject} onChange={(e) => setData('subject', e.target.value)} className="input" />
                    </Field>
                    <Field label={ar ? 'الرسالة' : 'Message'} error={errors.message}>
                        <textarea rows={6} value={data.message} onChange={(e) => setData('message', e.target.value)} className="input resize-y" />
                    </Field>
                    <button disabled={processing} className="inline-flex w-fit items-center gap-2 rounded-md bg-[#1f7a4d] px-5 py-3 text-sm font-bold text-white disabled:opacity-60">
                        <Send className="h-4 w-4" />
                        {ar ? 'إرسال' : 'Envoyer'}
                    </button>
                </form>
            </main>
        </PublicLayout>
    )
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
    return (
        <label className="grid gap-2 text-sm font-semibold text-[#354438]">
            {label}
            {children}
            {error ? <span className="text-xs text-[#b84b3c]">{error}</span> : null}
        </label>
    )
}
