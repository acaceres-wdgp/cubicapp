import { usePage } from '@inertiajs/react';

/**
 * Translations shared by HandleInertiaRequests (lang/{locale}.json).
 *
 * Usage: const { t } = useTranslation(); t('Hello :name', { name: 'Ana' })
 * Keys are the English text; missing keys fall back to the key itself.
 */
export function useTranslation() {
    const { locale, supportedLocales, translations } = usePage().props;

    const t = (
        key: string,
        replacements: Record<string, string | number> = {},
    ): string =>
        Object.entries(replacements).reduce(
            (text, [name, value]) => text.split(`:${name}`).join(String(value)),
            translations[key] ?? key,
        );

    return { t, locale, supportedLocales };
}
