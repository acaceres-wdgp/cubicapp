import { Head } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import {
    ArrowRight,
    CirclePlay,
    FileDown,
    FilePlus,
    Folder,
    Layers,
    PanelsTopLeft,
    Play,
    ShieldCheck,
    Users,
} from 'lucide-react';
import { CtaLink } from '@/components/cubicapp/public/cta-link';
import { FeatureIcon } from '@/components/cubicapp/public/feature-icon';
import {
    heroChart,
    heroProject,
    minMonthlyFee,
    socialLinks,
} from '@/data/demo';
import { cn } from '@/lib/utils';
import { register } from '@/routes';

const features: { title: string; description: string; icon: LucideIcon }[] = [
    {
        title: 'Importa tu presupuesto',
        description:
            'Detecta capítulos, partidas, unidades y precios desde Excel.',
        icon: PanelsTopLeft,
    },
    {
        title: 'Gestiona cubicaciones',
        description: 'Controla metrados anteriores, actuales y acumulados.',
        icon: Layers,
    },
    {
        title: 'Colabora con todas las partes',
        description:
            'Contratista, supervisión y contratante en un mismo espacio.',
        icon: Users,
    },
    {
        title: 'Administra modificaciones',
        description:
            'Registra cambios de cantidades, partidas nuevas, precios y adendas.',
        icon: FilePlus,
    },
    {
        title: 'Expediente completo',
        description:
            'Historial, reportes, anexos fotográficos y generación de informes.',
        icon: Folder,
    },
    {
        title: 'Exportación',
        description:
            'Descarga la relación valorada en Excel y el expediente en PDF.',
        icon: FileDown,
    },
];

const steps = [
    {
        title: 'Crea tu cuenta gratis',
        description:
            'Nombre, correo y contraseña. En un minuto entras a tu panel.',
    },
    {
        title: 'Importa tus proyectos',
        description:
            'Sube tus presupuestos de Excel y revisa partidas y capítulos sin costo. Si te invitan a un proyecto, entras directo.',
    },
    {
        title: 'Activa cuando estés listo',
        description: `Elige Básico o Premium y paga la tarifa mensual del proyecto, desde ${minMonthlyFee}, por períodos mínimos de tres meses.`,
    },
];

const eyebrow = 'm-0 text-[13px] font-semibold tracking-[.4px]';
const h2 =
    'font-display text-[40px] leading-[1.2] font-bold max-md:text-[26px]';

function HeroProjectCard() {
    return (
        <div className="min-w-0 flex-[1_1_570px] rounded-lg border border-borde bg-white p-6 text-navy shadow-[0_24px_60px_rgba(0,0,0,0.35)] max-md:flex-[1_1_100%] max-md:p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                    <p className="m-0 text-[12px] font-semibold tracking-[.4px] text-gris">
                        PROYECTO · DATOS DE EJEMPLO
                    </p>
                    <p className="mt-1 mb-0 font-display text-[18px] font-medium">
                        {heroProject.name}
                    </p>
                </div>
                <span className="shrink-0 rounded-sm bg-exito-fondo px-2.5 py-1 text-[12px] font-semibold text-exito">
                    {heroProject.badge}
                </span>
            </div>
            <div className="mb-5 grid grid-cols-3 gap-3 max-md:grid-cols-1 max-md:gap-2">
                {heroProject.kpis.map((kpi) => (
                    <div
                        key={kpi.label}
                        className="rounded-md bg-superficie p-3 max-md:flex max-md:items-center max-md:justify-between"
                    >
                        <p className="m-0 text-[12px] text-gris">{kpi.label}</p>
                        <p className="num mt-1 mb-0 text-[17px] font-semibold max-md:m-0">
                            {kpi.value}
                        </p>
                    </div>
                ))}
            </div>
            <svg
                viewBox="0 0 480 150"
                className="block h-auto w-full"
                role="img"
                aria-label="Curva de ejecución física y financiera de ejemplo"
            >
                <line x1="0" y1="140" x2="480" y2="140" stroke="#D9E0EA" />
                <line x1="0" y1="95" x2="480" y2="95" stroke="#EAF1FA" />
                <line x1="0" y1="50" x2="480" y2="50" stroke="#EAF1FA" />
                <polyline
                    points={heroChart.physical}
                    fill="none"
                    stroke="#0A84FF"
                    strokeWidth="3"
                />
                <polyline
                    points={heroChart.physicalTrend}
                    fill="none"
                    stroke="#0A84FF"
                    strokeWidth="3"
                    strokeDasharray="6 6"
                />
                <polyline
                    points={heroChart.financial}
                    fill="none"
                    stroke="#FF8A00"
                    strokeWidth="3"
                />
                <circle
                    cx={heroChart.physicalPoint.x}
                    cy={heroChart.physicalPoint.y}
                    r="5"
                    fill="#0A84FF"
                />
                <circle
                    cx={heroChart.financialPoint.x}
                    cy={heroChart.financialPoint.y}
                    r="5"
                    fill="#FF8A00"
                />
            </svg>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-gris">
                <span className="flex items-center gap-1.5">
                    <span className="h-[3px] w-3 bg-azul-cubo" />
                    Ejecución física{' '}
                    <span className="num">{heroProject.physicalProgress}</span>
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="h-[3px] w-3 bg-naranja" />
                    Ejecución financiera{' '}
                    <span className="num">{heroProject.financialProgress}</span>
                </span>
                <span>- - - Tendencia</span>
            </div>
        </div>
    );
}

export default function Welcome() {
    return (
        <>
            <Head title="Gestión y control de cubicaciones de obras" />

            {/* Héroe */}
            <section className="grid-navy bg-navy px-6 pt-20 pb-[88px] leading-[normal] text-white max-md:px-4 max-md:py-12">
                <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14">
                    <div className="min-w-0 flex-[1_1_480px] max-md:flex-[1_1_100%]">
                        <p className="mb-4 inline-block rounded-full bg-naranja-fondo px-3 py-1.5 text-[13px] font-semibold text-naranja-texto">
                            Para contratistas, supervisión y entidades
                            contratantes
                        </p>
                        <h1 className="mb-5 font-display text-[56px] leading-[1.07] font-bold tracking-[-1px] text-white max-md:text-[34px] max-md:leading-[1.1]">
                            Gestión y control de{' '}
                            <span className="text-azul-sobre-oscuro">
                                cubicaciones de obras
                            </span>
                        </h1>
                        <p className="mb-8 max-w-[540px] text-[19px] leading-[1.6] text-claro-sobre-navy">
                            Coordina, controla y documenta la ejecución de tus
                            proyectos en un solo lugar.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <CtaLink href={register().url}>
                                Empezar gratis
                                <ArrowRight
                                    className="size-[18px]"
                                    strokeWidth={2}
                                />
                            </CtaLink>
                            <CtaLink
                                href="#videos"
                                variant="outline-light"
                                external
                            >
                                <CirclePlay
                                    className="size-[18px]"
                                    strokeWidth={1.8}
                                />
                                Ver video demo
                            </CtaLink>
                        </div>
                        <p className="mt-4 mb-0 text-[14px] text-claro-sobre-navy">
                            Crea tu cuenta sin tarjeta. Pagas solo cuando
                            actives un proyecto.
                        </p>
                    </div>
                    <HeroProjectCard />
                </div>
            </section>

            {/* Funcionalidades */}
            <section
                id="funcionalidades"
                className="px-6 pt-[88px] pb-14 leading-[normal] max-md:px-4 max-md:py-12"
            >
                <div className="mx-auto max-w-[1200px]">
                    <p className={cn(eyebrow, 'text-naranja-texto')}>
                        FUNCIONALIDADES
                    </p>
                    <h2 className={cn(h2, 'mt-2 mb-10 max-w-[760px]')}>
                        Todo el ciclo de la cubicación, sin hojas sueltas ni
                        versiones perdidas.
                    </h2>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(340px,1fr))] gap-5 max-md:grid-cols-1">
                        {features.map(({ title, description, icon }) => (
                            <div
                                key={title}
                                className="flex items-start gap-[18px] rounded-lg border border-borde bg-white p-[22px] max-md:grid max-md:grid-cols-[48px_1fr] max-md:gap-x-3.5 max-md:gap-y-0 max-md:p-[18px]"
                            >
                                <FeatureIcon
                                    icon={icon}
                                    className="max-md:row-span-2"
                                />
                                <div className="border-l border-borde pl-[18px] max-md:border-0 max-md:pl-0">
                                    <h3 className="mt-0 mb-1.5 font-display text-[19px] font-medium">
                                        {title}
                                    </h3>
                                    <p className="m-0 leading-[1.55] text-gris">
                                        {description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Banda de la relación valorada */}
            <section className="px-6 pb-[88px] leading-[normal] max-md:px-4 max-md:py-12">
                <div className="mx-auto flex max-w-[1200px] items-center gap-5 rounded-lg border-2 border-naranja bg-[#FFF8EE] px-7 py-[22px] max-md:flex-col max-md:items-stretch max-md:p-5">
                    <FeatureIcon
                        icon={ShieldCheck}
                        tone="navy-orange"
                        className="max-md:self-start"
                    />
                    <p className="m-0 font-display text-[21px] leading-[1.4] font-medium">
                        Centraliza tu{' '}
                        <b className="font-bold text-naranja-texto">
                            relación valorada
                        </b>{' '}
                        y sigue el avance físico y financiero de cada obra de
                        principio a fin.
                    </p>
                </div>
            </section>

            {/* Empieza gratis */}
            <section
                id="empieza"
                className="bg-hielo px-6 py-[88px] leading-[normal] max-md:px-4 max-md:py-12"
            >
                <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
                    <div className="max-w-[760px]">
                        <p className={cn(eyebrow, 'text-naranja-texto')}>
                            EMPIEZA GRATIS
                        </p>
                        <h2 className={cn(h2, 'mt-2 mb-4')}>
                            Crea tu cuenta hoy. Pagas solo cuando actives un
                            proyecto.
                        </h2>
                        <p className="m-0 text-[17px] leading-[1.6] text-gris">
                            Sin tarjeta y sin suscripción para registrarte.
                            Importa tus presupuestos y prepara tus proyectos. El
                            plan y la tarifa los eliges dentro de CubicApp, al
                            activar cada proyecto.
                        </p>
                    </div>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6 max-md:grid-cols-1">
                        {steps.map((step, index) => {
                            const last = index === steps.length - 1;

                            return (
                                <div
                                    key={step.title}
                                    className={cn(
                                        'rounded-lg p-7 max-md:p-5',
                                        last
                                            ? 'bg-navy text-white'
                                            : 'border border-borde bg-white',
                                    )}
                                >
                                    <span
                                        className={cn(
                                            'num inline-flex size-11 items-center justify-center rounded-md font-display text-[18px] font-bold',
                                            last
                                                ? 'bg-naranja text-navy'
                                                : 'bg-navy text-white',
                                        )}
                                    >
                                        {index + 1}
                                    </span>
                                    <h3 className="mt-4 mb-2 font-display text-[20px] font-medium">
                                        {step.title}
                                    </h3>
                                    <p
                                        className={cn(
                                            'm-0 leading-[1.6]',
                                            last
                                                ? 'text-claro-sobre-navy'
                                                : 'text-gris',
                                        )}
                                    >
                                        {step.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                    <form
                        className="flex flex-wrap items-center gap-4 rounded-xl bg-navy p-8 max-md:flex-col max-md:items-stretch max-md:p-5"
                        onSubmit={(event) => event.preventDefault()}
                    >
                        <div className="flex-[1_1_320px] text-white max-md:flex-none">
                            <p className="m-0 font-display text-[24px] font-bold">
                                Empieza ahora, es gratis
                            </p>
                            <p className="mt-1.5 mb-0 text-claro-sobre-navy">
                                Sin tarjeta de crédito
                            </p>
                        </div>
                        <label htmlFor="land-email" className="sr-only">
                            Correo electrónico
                        </label>
                        {/* TODO(fase-2): pasar el correo escrito al formulario de registro */}
                        <input
                            id="land-email"
                            type="email"
                            placeholder="tu@empresa.com"
                            className="h-[52px] min-w-0 flex-[1_1_280px] rounded-md border-0 bg-white px-4 text-[16px] text-navy outline-none focus-visible:ring-2 focus-visible:ring-azul-sobre-oscuro max-md:flex-none"
                        />
                        <CtaLink href={register().url}>
                            Crear cuenta gratis
                            <ArrowRight
                                className="size-[18px]"
                                strokeWidth={2}
                            />
                        </CtaLink>
                    </form>
                </div>
            </section>

            {/* Videos */}
            <section
                id="videos"
                className="bg-navy px-6 py-[88px] leading-[normal] text-white max-md:px-4 max-md:py-12"
            >
                <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-12">
                    <div className="min-w-0 flex-[1_1_360px] max-md:flex-[1_1_100%]">
                        <p className={cn(eyebrow, 'text-naranja')}>VIDEOS</p>
                        <h2 className="mt-2 mb-4 font-display text-[36px] leading-[1.2] font-bold text-white max-md:text-[26px]">
                            Mira CubicApp en acción
                        </h2>
                        <p className="mt-0 mb-6 leading-[1.6] text-claro-sobre-navy">
                            Video promocional y tutoriales paso a paso en
                            nuestro canal de YouTube. Síguenos en Instagram para
                            novedades.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {[
                                {
                                    href: socialLinks.youtube,
                                    label: 'Canal de YouTube',
                                },
                                {
                                    href: socialLinks.instagram,
                                    label: 'Instagram',
                                },
                            ].map(({ href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    className="rounded-md border border-azul-sobre-oscuro px-[18px] py-3 font-semibold text-white no-underline hover:bg-white/[.08] hover:text-white"
                                >
                                    {label}
                                </a>
                            ))}
                        </div>
                    </div>
                    {/* TODO(fase-2): incrustar el video promocional de YouTube */}
                    <div className="flex aspect-video min-w-0 flex-[1_1_560px] flex-col items-center justify-center gap-3 rounded-lg border border-azul-sobre-oscuro/30 bg-navy-hover text-claro-sobre-navy max-md:flex-[1_1_100%]">
                        <span className="flex size-[72px] items-center justify-center rounded-full bg-naranja">
                            <Play
                                className="size-7 fill-navy text-navy"
                                strokeWidth={0}
                                aria-hidden="true"
                            />
                        </span>
                        <span className="text-[14px]">
                            Video promocional (YouTube)
                        </span>
                    </div>
                </div>
            </section>

            {/* Espacio de anuncios */}
            <section className="px-6 py-16 leading-[normal] max-md:px-4">
                {/* TODO(fase-2): integrar el proveedor de anuncios */}
                <div className="mx-auto flex h-[120px] max-w-[1200px] items-center justify-center rounded-lg border border-dashed border-deshabilitado text-center text-[14px] text-gris">
                    Espacio para anuncios · 1200 × 120
                </div>
            </section>
        </>
    );
}
