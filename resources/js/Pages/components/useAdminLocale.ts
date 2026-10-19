import { usePage } from '@inertiajs/react'
import adminTranslations from '../../i18n/admin.json'

export type AdminLocale = 'ar' | 'fr'

export function useAdminLocale(): AdminLocale {
    const { locale } = usePage<{ locale: string }>().props
    return (locale === 'ar' || locale === 'fr') ? locale : 'ar'
}

// Backward-compatible t function
export function t(locale: AdminLocale, fr: string, ar: string): string {
    return locale === 'ar' ? ar : fr
}

// Backward-compatible labels
export const labels = {
    create: { fr: 'Créer', ar: 'إنشاء' },
    edit: { fr: 'Modifier', ar: 'تعديل' },
    delete: { fr: 'Supprimer', ar: 'حذف' },
    save: { fr: 'Enregistrer', ar: 'حفظ' },
    cancel: { fr: 'Annuler', ar: 'إلغاء' },
    back: { fr: 'Retour', ar: 'رجوع' },
    search: { fr: 'Rechercher', ar: 'بحث' },
    actions: { fr: 'Actions', ar: 'إجراءات' },
    status: { fr: 'Statut', ar: 'الحالة' },
    title: { fr: 'Titre', ar: 'العنوان' },
    name: { fr: 'Nom', ar: 'الاسم' },
    email: { fr: 'Email', ar: 'البريد الإلكتروني' },
    date: { fr: 'Date', ar: 'التاريخ' },
    published: { fr: 'Publié', ar: 'منشور' },
    draft: { fr: 'Brouillon', ar: 'مسودة' },
    archived: { fr: 'Archivé', ar: 'مؤرشف' },
    pending: { fr: 'En attente', ar: 'في الانتظار' },
    approved: { fr: 'Approuvé', ar: 'موافق عليه' },
    rejected: { fr: 'Rejeté', ar: 'مرفوض' },
    noData: { fr: 'Aucun élément pour le moment.', ar: 'لا توجد عناصر حاليا.' },
    view: { fr: 'Voir', ar: 'عرض' },
    update: { fr: 'Mettre à jour', ar: 'تحديث' },
    new: { fr: 'Nouveau', ar: 'جديد' },
    all: { fr: 'Tous', ar: 'الكل' },
}

// New i18n-based translation
export function useAdminT() {
    const locale = useAdminLocale()
    const translations = adminTranslations[locale] as Record<string, unknown>

    function translate(key: string): string {
        const keys = key.split('.')
        let value: unknown = translations
        for (const k of keys) {
            if (value && typeof value === 'object' && k in value) {
                value = (value as Record<string, unknown>)[k]
            } else {
                return key
            }
        }
        return typeof value === 'string' ? value : key
    }

    return { t: translate, locale, isAr: locale === 'ar' }
}
