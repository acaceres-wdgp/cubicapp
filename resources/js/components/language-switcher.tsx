import { router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/use-translation';

export function LanguageSwitcher() {
    const { t, locale, supportedLocales } = useTranslation();

    return (
        <div
            className="flex items-center gap-1"
            role="group"
            aria-label={t('Language')}
        >
            {supportedLocales.map((code) => (
                <Button
                    key={code}
                    type="button"
                    size="sm"
                    variant={code === locale ? 'secondary' : 'ghost'}
                    aria-pressed={code === locale}
                    onClick={() =>
                        router.put(
                            '/locale',
                            { locale: code },
                            { preserveScroll: true },
                        )
                    }
                >
                    {code.toUpperCase()}
                </Button>
            ))}
        </div>
    );
}
