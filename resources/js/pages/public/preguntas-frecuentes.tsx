import { Head } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import {
    ArrowRight,
    Calendar,
    ChevronDown,
    CircleHelp,
    CirclePlay,
    CreditCard,
    PanelsTopLeft,
    Search,
    Users,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { CtaLink } from '@/components/cubicapp/public/cta-link';
import { FeatureIcon } from '@/components/cubicapp/public/feature-icon';
import { PageHero } from '@/components/cubicapp/public/page-hero';
import type { FaqCategoryIcon, FaqItem } from '@/data/demo';
import { faqCategories } from '@/data/demo';
import { cn } from '@/lib/utils';

const categoryIcons: Record<FaqCategoryIcon, LucideIcon> = {
    pagos: CreditCard,
    presupuestos: PanelsTopLeft,
    colaboracion: Users,
    suscripcion: Calendar,
    ayuda: CirclePlay,
};

/** Minúsculas y sin tildes, para que «periodo» encuentre «período». */
function normalize(text: string) {
    return text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

function FaqRow({
    item,
    open,
    last,
    onToggle,
}: {
    item: FaqItem;
    open: boolean;
    last: boolean;
    onToggle: () => void;
}) {
    const panelId = `faq-panel-${item.number}`;

    return (
        <div className={cn(!last && 'border-b border-hielo')}>
            <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={onToggle}
                className="flex w-full cursor-pointer items-center gap-3.5 border-0 bg-transparent py-3.5 text-left text-[16px] font-semibold text-navy"
            >
                <span className="num flex h-[30px] flex-[0_0_30px] items-center justify-center rounded-[8px] bg-hielo text-[14px] text-info">
                    {item.number}
                </span>
                <span className="flex-1">{item.question}</span>
                <ChevronDown
                    className={cn(
                        'size-5 shrink-0 transition-transform',
                        open && 'rotate-180',
                    )}
                    strokeWidth={2}
                    aria-hidden="true"
                />
            </button>
            {open && (
                <div id={panelId}>
                    {/* TODO(contenido): el diseño solo trae la respuesta de la pregunta 1 */}
                    {item.answer && (
                        <p className="mt-0 mb-4 ml-11 leading-[1.65] text-gris">
                            {item.answer}
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}

export default function PreguntasFrecuentes() {
    const [query, setQuery] = useState('');
    const [openNumber, setOpenNumber] = useState<number | null>(
        faqCategories[0]?.items[0]?.number ?? null,
    );

    const filtered = useMemo(() => {
        const needle = normalize(query.trim());

        if (!needle) {
            return faqCategories;
        }

        return faqCategories
            .map((category) => ({
                ...category,
                items: category.items.filter((item) =>
                    normalize(`${item.question} ${item.answer ?? ''}`).includes(
                        needle,
                    ),
                ),
            }))
            .filter((category) => category.items.length > 0);
    }, [query]);

    return (
        <>
            <Head title="Preguntas frecuentes" />
            <PageHero
                title="Preguntas frecuentes"
                subtitle="Resolvemos las dudas más comunes sobre el uso, las tarifas y el funcionamiento de CubicApp."
                crumbs={['FAQs']}
            />

            <section className="px-6 pt-10 pb-14 leading-[normal] max-md:px-4 max-md:py-12">
                <div className="mx-auto flex max-w-[1200px] flex-col gap-5">
                    <div className="relative mx-auto mb-3 w-full max-w-[640px]">
                        <Search
                            className="pointer-events-none absolute top-[15px] left-4 size-[22px] text-gris"
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                        <label htmlFor="faq-q" className="sr-only">
                            Buscar una pregunta
                        </label>
                        <input
                            id="faq-q"
                            type="search"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Buscar una pregunta..."
                            className="h-[52px] w-full rounded-[12px] border border-borde bg-white pr-4 pl-[52px] text-[16px] text-navy shadow-card outline-none focus-visible:border-enlace focus-visible:ring-2 focus-visible:ring-enlace/20"
                        />
                    </div>

                    {filtered.length === 0 && (
                        // El diseño no trae mensaje para «sin resultados»: texto breve provisional.
                        <p
                            role="status"
                            className="m-0 rounded-lg border border-borde bg-superficie px-5 py-8 text-center text-gris"
                        >
                            No encontramos preguntas que coincidan con «
                            {query.trim()}».
                        </p>
                    )}

                    {filtered.map((category) => (
                        <div
                            key={category.title}
                            className="flex flex-wrap items-stretch gap-5 max-md:flex-col"
                        >
                            <div className="flex min-w-0 flex-[0_1_304px] flex-col justify-center gap-3 rounded-lg bg-hielo p-[22px] max-md:flex-none">
                                <FeatureIcon
                                    icon={categoryIcons[category.icon]}
                                    size="xl"
                                />
                                <p className="m-0 font-display text-[19px] leading-[1.25] font-bold">
                                    {category.title}
                                </p>
                                <span className="h-1 w-9 rounded-full bg-naranja" />
                            </div>
                            <div className="min-w-0 flex-[1_1_562px] rounded-lg border border-borde bg-white px-5 py-1.5 max-md:flex-none">
                                {category.items.map((item, index) => (
                                    <FaqRow
                                        key={item.number}
                                        item={item}
                                        open={openNumber === item.number}
                                        last={
                                            index === category.items.length - 1
                                        }
                                        onToggle={() =>
                                            setOpenNumber((current) =>
                                                current === item.number
                                                    ? null
                                                    : item.number,
                                            )
                                        }
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="px-6 pb-20 leading-[normal] max-md:px-4 max-md:py-12">
                <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-5 rounded-[20px] bg-hielo px-8 py-[26px] max-md:flex-col max-md:items-stretch max-md:p-5">
                    <FeatureIcon
                        icon={CircleHelp}
                        className="max-md:self-start"
                    />
                    <div className="min-w-0 flex-[1_1_380px] max-md:flex-none">
                        <p className="m-0 font-display text-[22px] font-bold">
                            ¿No encontraste la respuesta que buscabas?
                        </p>
                        <p className="mt-1 mb-0 text-gris">
                            Escríbenos por correo o WhatsApp, o completa el
                            formulario de contacto. Te responderemos a la mayor
                            brevedad.
                        </p>
                    </div>
                    <CtaLink href="/contacto">
                        Ir a Contacto
                        <ArrowRight className="size-[18px]" strokeWidth={2} />
                    </CtaLink>
                </div>
            </section>
        </>
    );
}
