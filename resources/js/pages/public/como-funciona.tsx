import { Head } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import {
    ArrowRight,
    Calculator,
    Calendar,
    ChartColumn,
    CreditCard,
    Layers,
    Upload,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { CtaLink } from '@/components/cubicapp/public/cta-link';
import { FeatureIcon } from '@/components/cubicapp/public/feature-icon';
import { PageHero } from '@/components/cubicapp/public/page-hero';
import { minMonthlyFee } from '@/data/demo';
import { cn } from '@/lib/utils';
import { register } from '@/routes';

interface Step {
    title: string;
    icon: LucideIcon;
    highlight?: boolean;
    body: ReactNode;
}

const steps: Step[] = [
    {
        title: 'Carga tu presupuesto',
        icon: Upload,
        body: (
            <p className="m-0 leading-[1.65] text-gris">
                Sube el presupuesto de tu proyecto en Excel. CubicApp procesa la
                información e identifica las partidas y el monto contractual
                para generar una{' '}
                <b className="font-bold text-info">
                    plantilla digital colaborativa
                </b>
                , donde todas las partes pueden revisar y conciliar las
                relaciones valoradas y reunir el expediente documental de cada
                entrega.
            </p>
        ),
    },
    {
        title: 'Obtén tu tarifa mensual',
        icon: Calculator,
        highlight: true,
        body: (
            <>
                <p className="m-0 leading-[1.65] text-gris">
                    Con base en el monto contractual y el número de partidas, la
                    plataforma calcula una tarifa mensual ajustada a la escala
                    de tu obra. Elige el plan Básico o Premium.
                </p>
                <div className="num mt-3.5 inline-flex flex-wrap items-baseline gap-x-2 rounded-[12px] border border-borde bg-white px-[18px] py-3">
                    <span className="text-gris">Desde</span>
                    <b className="font-display text-[30px] font-bold text-navy">
                        {minMonthlyFee}
                    </b>
                    <span className="font-semibold text-navy">
                        al mes por proyecto
                    </span>
                </div>
            </>
        ),
    },
    {
        title: 'Activa tu proyecto',
        icon: CreditCard,
        body: (
            <>
                <p className="m-0 leading-[1.65] text-gris">
                    Completa el pago para habilitar tu plantilla y empezar a
                    gestionar tus cubicaciones.
                </p>
                <div className="mt-3.5 inline-flex items-center gap-3 rounded-[12px] border border-borde bg-white px-4 py-3">
                    <Calendar
                        className="size-[22px] shrink-0 text-azul-cubo"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    <span>
                        La suscripción se contrata por períodos mínimos de{' '}
                        <b className="font-bold">tres meses</b>.
                    </span>
                </div>
            </>
        ),
    },
    {
        title: 'Controla todos tus proyectos en un mismo lugar',
        icon: ChartColumn,
        highlight: true,
        body: (
            <p className="m-0 leading-[1.65] text-gris">
                Accede a un panel centralizado con estadísticas e indicadores
                consolidados de todas tus obras. Usa filtros avanzados para
                consultar el avance y las cubicaciones de los proyectos según
                tus necesidades.
            </p>
        ),
    },
];

export default function ComoFunciona() {
    return (
        <>
            <Head title="¿Cómo funciona?" />
            <PageHero
                title="¿Cómo funciona CubicApp?"
                subtitle="Gestiona tus cubicaciones en 4 pasos."
                crumbs={['Recursos', '¿Cómo funciona?']}
            />

            <section className="px-6 pt-16 pb-14 leading-[normal] max-md:px-4 max-md:py-12">
                <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-14">
                    <div className="max-w-[380px] min-w-0 flex-[1_1_300px] max-md:max-w-none max-md:flex-[1_1_100%]">
                        <h2 className="m-0 font-display text-[36px] leading-[1.15] font-bold max-md:text-[26px]">
                            Gestiona tus cubicaciones de forma simple, ordenada
                            y colaborativa.
                        </h2>
                        <div className="my-5 h-1.5 w-16 rounded-full bg-naranja" />
                        <p className="mt-0 mb-6 leading-[1.65] text-gris">
                            Desde el Excel del presupuesto hasta el panel
                            consolidado de todas tus obras.
                        </p>
                        <CtaLink href={register().url}>
                            Crear cuenta gratis
                            <ArrowRight
                                className="size-[18px]"
                                strokeWidth={2}
                            />
                        </CtaLink>
                    </div>

                    <ol className="m-0 min-w-0 flex-[2_1_560px] list-none p-0 max-md:flex-[1_1_100%]">
                        {steps.map((step, index) => (
                            <li
                                key={step.title}
                                className="relative flex gap-5"
                            >
                                <div className="flex flex-[0_0_48px] flex-col items-center">
                                    <span className="num flex size-12 items-center justify-center rounded-full bg-enlace font-display text-[20px] font-bold text-white shadow-[0_0_0_6px_#EAF1FA]">
                                        {index + 1}
                                    </span>
                                    {index < steps.length - 1 && (
                                        <span className="mt-2 w-0.5 flex-1 bg-borde" />
                                    )}
                                </div>
                                <div
                                    className={cn(
                                        'mb-5 flex min-w-0 flex-1 flex-wrap items-start gap-5 rounded-lg border border-borde p-[26px] max-md:p-5',
                                        step.highlight
                                            ? 'bg-[#FFF8EE]'
                                            : 'bg-white',
                                    )}
                                >
                                    <FeatureIcon
                                        icon={step.icon}
                                        tone="ice"
                                        size="xl"
                                        className="size-[58px] [&>svg]:size-[30px]"
                                    />
                                    <div className="min-w-0 flex-[1_1_320px] max-md:flex-[1_1_100%]">
                                        <h2 className="mt-0 mb-2 font-display text-[24px] font-bold">
                                            {step.title}
                                        </h2>
                                        {step.body}
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="px-6 pb-20 leading-[normal] max-md:px-4 max-md:py-12">
                <div className="grid-navy mx-auto flex max-w-[1200px] flex-wrap items-center gap-6 rounded-xl bg-navy px-9 py-8 text-white max-md:flex-col max-md:items-stretch max-md:p-5">
                    <FeatureIcon
                        icon={Layers}
                        tone="orange"
                        size="xl"
                        className="max-md:self-start"
                    />
                    <div className="min-w-0 flex-[1_1_380px] max-md:flex-none">
                        <p className="m-0 font-display text-[24px] leading-[1.25] font-bold">
                            Menos hojas sueltas, una conciliación ordenada y más
                            control.
                        </p>
                        <p className="mt-1.5 mb-0 text-claro-sobre-navy">
                            Gestiona, revisa y da seguimiento a tus cubicaciones
                            en una sola plataforma.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <CtaLink href={register().url}>
                            Empezar gratis
                            <ArrowRight
                                className="size-[18px]"
                                strokeWidth={2}
                            />
                        </CtaLink>
                    </div>
                </div>
            </section>
        </>
    );
}
