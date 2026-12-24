import { Head } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import {
    ArrowRight,
    CirclePlay,
    Clock,
    FileText,
    Layers,
    ShieldCheck,
    Sun,
    Target,
    Users,
} from 'lucide-react';
import { CtaLink } from '@/components/cubicapp/public/cta-link';
import { FeatureIcon } from '@/components/cubicapp/public/feature-icon';
import { PageHero } from '@/components/cubicapp/public/page-hero';
import { valuationSample } from '@/data/demo';
import { cn } from '@/lib/utils';
import { home, register } from '@/routes';

const context: { title: string; text: string; icon: LucideIcon }[] = [
    {
        title: 'Conciliación sin versiones sueltas:',
        text: 'El intercambio constante de archivos y versiones entre contratistas, supervisores y contratantes retrasa la conciliación y dispersa la información.',
        icon: FileText,
    },
    {
        title: 'Trazabilidad en un mismo espacio:',
        text: 'Centraliza la información, las observaciones y el seguimiento de cada etapa para reducir ciclos innecesarios.',
        icon: Clock,
    },
    {
        title: 'Respeto a tu criterio técnico:',
        text: 'Ante la falta de metodologías únicas para cubicar o tramitar adendas, se adapta a los criterios, contratos y procedimientos de cada organización.',
        icon: Sun,
    },
];

const pillars: { title: string; text: string; icon: LucideIcon }[] = [
    { title: 'Centraliza', text: 'la información del proyecto.', icon: Layers },
    { title: 'Optimiza', text: 'el proceso de conciliación.', icon: Sun },
    { title: 'Integra', text: 'a todas las partes.', icon: Users },
    {
        title: 'Aporta',
        text: 'transparencia y trazabilidad.',
        icon: ShieldCheck,
    },
];

const h2 = 'mt-0 mb-3 font-display text-[32px] font-bold max-md:text-[26px]';
const cell = 'border-b border-hielo px-1.5 py-2';

function ProgressTile({
    label,
    value,
    percent,
    tone,
}: {
    label: string;
    value: string;
    percent: number;
    tone: 'blue' | 'orange';
}) {
    return (
        <div className="rounded-md bg-superficie p-3">
            <p className="m-0 text-[12px] text-gris">{label}</p>
            <p
                className={cn(
                    'num mt-1 mb-2 text-[20px] font-semibold',
                    tone === 'blue' ? 'text-info' : 'text-naranja-texto',
                )}
            >
                {value}
            </p>
            <div className="h-1.5 rounded-full bg-hielo">
                <div
                    className={cn(
                        'h-1.5 rounded-full',
                        tone === 'blue' ? 'bg-azul-cubo' : 'bg-naranja',
                    )}
                    style={{ width: `${percent}%` }}
                />
            </div>
        </div>
    );
}

export default function Nosotros() {
    return (
        <>
            <Head title="Nosotros" />
            <PageHero
                title="Nosotros"
                subtitle="Una plataforma nacida en obra para ordenar la certificación de cubicaciones."
                crumbs={['Nosotros']}
            />

            <section className="px-6 pt-16 pb-[72px] leading-[normal] max-md:px-4 max-md:py-12">
                <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-12">
                    <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-11 max-md:flex-[1_1_100%]">
                        <div className="flex items-start gap-5">
                            <FeatureIcon icon={Layers} />
                            <div className="min-w-0">
                                <h2 className={h2}>
                                    ¿Qué es{' '}
                                    <span className="text-azul-cubo">
                                        CubicApp
                                    </span>
                                    ?
                                </h2>
                                <p className="m-0 text-[16px] leading-[1.7] text-gris">
                                    CubicApp es una plataforma web especializada
                                    en la gestión integral de cubicaciones y
                                    expedientes de certificación de obras para
                                    pagos. Centraliza presupuestos, partidas,
                                    metrados, adendas y documentos de respaldo
                                    en un solo lugar; importa presupuestos desde
                                    Excel para generar la plantilla de
                                    cubicación, facilita la colaboración entre
                                    contratistas, supervisores y contratantes, y
                                    mantiene el seguimiento continuo de la
                                    ejecución física y financiera de cada obra.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-5">
                            <FeatureIcon icon={Target} tone="navy-orange" />
                            <div className="flex min-w-0 flex-col gap-[18px]">
                                <div>
                                    <h2 className={h2}>
                                        ¿En qué contexto surge?
                                    </h2>
                                    <p className="m-0 text-[16px] leading-[1.7] text-gris">
                                        CubicApp nace de la experiencia práctica
                                        en obra para resolver los cuellos de
                                        botella de la certificación:
                                    </p>
                                </div>
                                {context.map(({ title, text, icon: Icon }) => (
                                    <div
                                        key={title}
                                        className="flex items-start gap-4"
                                    >
                                        <Icon
                                            className="size-[26px] shrink-0 text-azul-cubo"
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />
                                        <p className="m-0 leading-[1.6] text-gris">
                                            <b className="font-bold text-navy">
                                                {title}
                                            </b>{' '}
                                            {text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5 max-md:flex-[1_1_100%]">
                        <div className="overflow-x-auto rounded-lg border border-borde bg-white p-[22px] shadow-elevated max-md:p-5">
                            <div className="mb-3 flex items-center justify-between gap-3">
                                <b className="font-display text-[17px] font-medium">
                                    {valuationSample.title}
                                </b>
                                <span className="text-[12px] text-gris">
                                    Datos de ejemplo
                                </span>
                            </div>
                            {/* En móvil la tabla se desplaza dentro de su tarjeta, como en el diseño (overflow-x: auto). */}
                            <table className="num w-full min-w-[420px] border-collapse text-[13px]">
                                <thead className="bg-hielo">
                                    <tr>
                                        <th className="px-1.5 py-2 text-left">
                                            Ítem
                                        </th>
                                        <th className="px-1.5 py-2 text-left">
                                            Descripción
                                        </th>
                                        <th className="px-1.5 py-2 text-left">
                                            Ud.
                                        </th>
                                        <th className="px-1.5 py-2 text-right">
                                            Cantidad
                                        </th>
                                        <th className="px-1.5 py-2 text-right">
                                            Precio
                                        </th>
                                        <th className="px-1.5 py-2 text-right">
                                            Monto
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {valuationSample.rows.map((row) => (
                                        <tr key={row.item}>
                                            <td className={cell}>{row.item}</td>
                                            <td className={cell}>
                                                {row.description}
                                            </td>
                                            <td className={cell}>{row.unit}</td>
                                            <td
                                                className={cn(
                                                    cell,
                                                    'text-right',
                                                )}
                                            >
                                                {row.quantity}
                                            </td>
                                            <td
                                                className={cn(
                                                    cell,
                                                    'text-right',
                                                )}
                                            >
                                                {row.price}
                                            </td>
                                            <td
                                                className={cn(
                                                    cell,
                                                    'text-right font-semibold',
                                                )}
                                            >
                                                {row.amount}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <div className="mt-4 grid grid-cols-2 gap-3">
                                <ProgressTile
                                    label="Avance físico"
                                    value={
                                        valuationSample.physicalProgress.label
                                    }
                                    percent={
                                        valuationSample.physicalProgress.percent
                                    }
                                    tone="blue"
                                />
                                <ProgressTile
                                    label="Avance financiero"
                                    value={
                                        valuationSample.financialProgress.label
                                    }
                                    percent={
                                        valuationSample.financialProgress
                                            .percent
                                    }
                                    tone="orange"
                                />
                            </div>
                        </div>

                        <div className="flex items-start gap-[18px] rounded-lg bg-navy p-[26px] text-white max-md:p-5">
                            <FeatureIcon icon={Users} tone="orange" />
                            <div>
                                <h2 className="mt-0 mb-2 font-display text-[22px] font-bold text-white">
                                    Nuestro propósito
                                </h2>
                                <p className="m-0 leading-[1.65] text-claro-sobre-navy">
                                    Brindar una solución moderna, confiable y
                                    fácil de usar que mejore la eficiencia, la
                                    transparencia y el control en la ejecución
                                    física y financiera de las obras, desde el
                                    presupuesto inicial hasta la certificación
                                    final.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-2 rounded-lg bg-hielo p-[18px]">
                            {pillars.map(({ title, text, icon: Icon }) => (
                                <div
                                    key={title}
                                    className="px-1 py-2 text-center"
                                >
                                    <Icon
                                        className="mx-auto size-[30px] text-azul-cubo"
                                        strokeWidth={1.8}
                                        aria-hidden="true"
                                    />
                                    <p className="mt-2 mb-0.5 font-display text-[17px] font-bold">
                                        {title}
                                    </p>
                                    <p className="m-0 text-[14px] leading-[1.4] text-gris">
                                        {text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 pb-20 leading-[normal] max-md:px-4 max-md:py-12">
                <div className="grid-navy mx-auto flex max-w-[1200px] flex-wrap items-center gap-6 rounded-xl bg-navy px-9 py-8 text-white max-md:flex-col max-md:items-stretch max-md:p-5">
                    <FeatureIcon
                        icon={Users}
                        tone="orange"
                        size="xl"
                        className="max-md:self-start"
                    />
                    <div className="min-w-0 flex-[1_1_380px] max-md:flex-none">
                        <p className="m-0 font-display text-[24px] leading-[1.25] font-bold">
                            ¿Listo para someter tu{' '}
                            <span className="text-naranja">
                                próxima certificación
                            </span>
                            ?
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <CtaLink href={register().url}>
                            Crear cuenta gratis
                            <ArrowRight
                                className="size-[18px]"
                                strokeWidth={2}
                            />
                        </CtaLink>
                        <CtaLink
                            href={`${home().url}#videos`}
                            variant="outline-light"
                        >
                            <CirclePlay
                                className="size-[18px]"
                                strokeWidth={1.8}
                            />
                            Ver video demo
                        </CtaLink>
                    </div>
                </div>
            </section>
        </>
    );
}
