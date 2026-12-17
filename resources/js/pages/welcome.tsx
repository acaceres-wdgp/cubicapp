import { Head, Link } from '@inertiajs/react';
import { Menu, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { login, register } from '@/routes';

function HeroChart() {
    return (
        <svg viewBox="0 0 480 150" className="h-auto w-full" role="img" aria-label="Curva de ejecución física y financiera de ejemplo">
            <line x1="0" y1="140" x2="480" y2="140" stroke="#D9E0EA" />
            <line x1="0" y1="95" x2="480" y2="95" stroke="#EAF1FA" />
            <line x1="0" y1="50" x2="480" y2="50" stroke="#EAF1FA" />
            <polyline points="0,138 60,128 120,112 180,96 240,78 300,64 340,56" fill="none" stroke="#0A84FF" strokeWidth="3" />
            <polyline points="340,56 400,44 480,30" fill="none" stroke="#0A84FF" strokeWidth="3" strokeDasharray="6 6" />
            <polyline points="0,139 60,133 120,121 180,108 240,94 300,82 340,74" fill="none" stroke="#FF8A00" strokeWidth="3" />
            <circle cx="340" cy="56" r="5" fill="#0A84FF" />
            <circle cx="340" cy="74" r="5" fill="#FF8A00" />
        </svg>
    );
}

const features = [
    {
        title: 'Importación desde Excel',
        description: 'Detecta columnas, partidas, unidades y precios. Revisa y reorganiza capítulos antes de confirmar.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4DB2FF" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18M9 3v18" />
            </svg>
        ),
    },
    {
        title: 'Panel con estadísticas',
        description: 'Montos contractuales, cubicados y adendados, con ejecución física y financiera por proyecto o grupo.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4DB2FF" strokeWidth="1.8">
                <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
            </svg>
        ),
    },
    {
        title: 'Colaboración por roles',
        description: 'Contratista, supervisión y contratante en el mismo proyecto, cada uno con sus permisos.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4DB2FF" strokeWidth="1.8">
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
                <circle cx="17.5" cy="9" r="2.5" />
                <path d="M17 14.5c2.4.2 4 1.8 4.5 4.5" />
            </svg>
        ),
    },
    {
        title: 'Grupos y etiquetas',
        description: 'Separa departamentos en grupos y filtra por país, provincia, tipo de obra o cualquier etiqueta.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4DB2FF" strokeWidth="1.8">
                <path d="M3 7l9-4 9 4-9 4-9-4z" />
                <path d="M3 12l9 4 9-4M3 17l9 4 9-4" />
            </svg>
        ),
    },
    {
        title: 'Trazabilidad completa',
        description: 'Sometimientos, conciliaciones, aprobaciones y pagos con fechas, historial y notificaciones.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4DB2FF" strokeWidth="1.8">
                <path d="M12 8v4l3 2" />
                <circle cx="12" cy="12" r="9" />
            </svg>
        ),
    },
    {
        title: 'Expediente en PDF y Excel',
        description: 'Al cerrar un proyecto, descarga el expediente completo y la plantilla para tu archivo.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4DB2FF" strokeWidth="1.8">
                <path d="M6 3h9l4 4v14H6z" />
                <path d="M14 3v5h5M9 13h7M9 17h7" />
            </svg>
        ),
    },
];

const steps = [
    {
        number: '1',
        title: 'Crea tu cuenta gratis',
        description: 'Nombre, correo y contraseña. En un minuto entras a tu panel.',
        dark: false,
    },
    {
        number: '2',
        title: 'Importa tus proyectos',
        description: 'Sube tus presupuestos de Excel y revisa partidas y capítulos sin costo. Si te invitan a un proyecto, entras directo.',
        dark: false,
    },
    {
        number: '3',
        title: 'Activa cuando estés listo',
        description: 'Eliges el plan de cada proyecto y lo activas con créditos. Ves el costo antes de pagar.',
        dark: true,
    },
];

const navLinks = [
    { href: '#funcionalidades', label: 'Funcionalidades' },
    { href: '#empieza', label: 'Cómo empezar' },
    { href: '#videos', label: 'Videos' },
];

function SiteHeader() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) {
            return;
        }

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setOpen(false);
            }
        };

        // Close the mobile menu if the viewport grows to the desktop layout.
        const desktop = window.matchMedia('(min-width: 768px)');
        const onResize = () => desktop.matches && setOpen(false);

        window.addEventListener('keydown', onKeyDown);
        desktop.addEventListener('change', onResize);

        return () => {
            window.removeEventListener('keydown', onKeyDown);
            desktop.removeEventListener('change', onResize);
        };
    }, [open]);

    const close = () => setOpen(false);

    return (
        <header className="relative border-b border-azul-sobre-oscuro/18 bg-navy">
            <nav className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 py-3 md:gap-8 md:px-6 md:py-4">
                <img src="/brand/cubicapp-horizontal-fondo-oscuro.svg" alt="CubicApp" className="h-7 md:h-9" />

                {/* Desktop */}
                <div className="hidden flex-1 gap-6 text-[15px] font-medium md:flex">
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} className="text-white no-underline hover:text-azul-sobre-oscuro">
                            {link.label}
                        </a>
                    ))}
                </div>
                <Link href={login()} className="hidden px-2 py-3 font-semibold text-white no-underline hover:text-azul-sobre-oscuro md:inline-block">
                    Iniciar sesión
                </Link>
                <Link
                    href={register()}
                    className="ml-auto whitespace-nowrap rounded-md bg-naranja px-3.5 py-2.5 text-sm font-semibold text-navy no-underline hover:brightness-110 md:ml-0 md:px-5 md:py-3 md:text-base"
                >
                    <span className="md:hidden">Crear cuenta</span>
                    <span className="hidden md:inline">Crear cuenta gratis</span>
                </Link>

                {/* Mobile toggle */}
                <button
                    type="button"
                    onClick={() => setOpen((value) => !value)}
                    aria-expanded={open}
                    aria-controls="menu-movil"
                    aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
                    className="inline-flex size-11 flex-none items-center justify-center rounded-md border border-azul-sobre-oscuro/40 text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-azul-sobre-oscuro focus-visible:outline-none md:hidden"
                >
                    {open ? <X className="size-6" strokeWidth={2} /> : <Menu className="size-6" strokeWidth={2} />}
                </button>
            </nav>

            {/* Mobile panel */}
            <div
                id="menu-movil"
                hidden={!open}
                className="absolute inset-x-0 top-full z-50 border-b border-azul-sobre-oscuro/18 bg-navy px-6 pt-2 pb-6 shadow-[0_8px_24px_rgba(11,42,91,.12)] md:hidden"
            >
                <ul className="flex flex-col text-[16px] font-medium">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                onClick={close}
                                className="block border-b border-azul-sobre-oscuro/18 py-3.5 text-white no-underline hover:text-azul-sobre-oscuro"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="mt-5 flex flex-col gap-3">
                    <Link
                        href={login()}
                        className="rounded-md border border-azul-sobre-oscuro/60 px-5 py-3 text-center font-semibold text-white no-underline hover:bg-white/5"
                    >
                        Iniciar sesión
                    </Link>
                    <Link href={register()} className="rounded-md bg-naranja px-5 py-3 text-center font-semibold text-navy no-underline hover:brightness-110">
                        Crear cuenta gratis
                    </Link>
                </div>
            </div>
        </header>
    );
}

export default function Welcome() {
    return (
        <>
            <Head title="De la medición a la certificación" />
            <div className="font-sans text-navy">
                {/* Header */}
                <SiteHeader />

                {/* Hero */}
                <section className="bg-navy bg-blueprint-dark px-4 py-14 text-white md:px-6 md:py-[88px] md:pb-24">
                    <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14">
                        <div className="min-w-0 flex-1 basis-[480px]">
                            <p className="mb-4 inline-block rounded-full bg-naranja-fondo px-3 py-1.5 text-[13px] font-semibold text-naranja-texto">
                                Para contratistas, supervisión y entidades contratantes
                            </p>
                            <h1 className="mb-5 font-display text-4xl leading-[1.1] tracking-[-1px] text-white md:text-[56px] md:leading-[1.07]">
                                De la medición a la certificación, <span className="text-azul-sobre-oscuro">en un solo lugar.</span>
                            </h1>
                            <p className="mb-8 max-w-[540px] text-lg leading-relaxed text-texto-claro-navy">
                                CubicApp centraliza tus cubicaciones, partidas, metrados y adendas. Importa tu presupuesto desde Excel, colabora con todas las partes del contrato y sigue la ejecución física y financiera de cada obra.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <Link href={register()} className="flex-1 rounded-md bg-naranja px-6 py-4 text-center text-base font-semibold text-navy no-underline hover:brightness-110 max-md:basis-full">
                                    Crear cuenta gratis
                                </Link>
                                <a href="#videos" className="flex-1 rounded-md border border-azul-sobre-oscuro px-6 py-4 text-center text-base font-semibold text-white no-underline hover:bg-white/5 max-md:basis-full">
                                    Ver video de 2 minutos
                                </a>
                            </div>
                            <p className="mt-4 text-sm text-texto-claro-navy">
                                Regístrate sin suscripción. Solo pagas con créditos cuando activas un proyecto.
                            </p>
                        </div>
                        <div className="min-w-0 flex-1 basis-[520px] rounded-lg border border-borde bg-white p-5 text-navy shadow-[0_24px_60px_rgba(0,0,0,0.35)] md:p-6">
                            <div className="mb-4 flex items-center justify-between">
                                <div>
                                    <p className="text-xs font-semibold tracking-[0.4px] text-gris-tecnico">PROYECTO · DATOS DE EJEMPLO</p>
                                    <p className="mt-1 font-display text-lg font-medium">Puente sobre río Yaque del Norte</p>
                                </div>
                                <span className="rounded-sm bg-exito-fondo px-2.5 py-1 text-xs font-semibold text-exito">Cubicación 7 aprobada</span>
                            </div>
                            <div className="mb-5 grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-3">
                                <div className="flex items-center justify-between rounded-md bg-superficie p-3 md:block">
                                    <p className="text-xs text-gris-tecnico">Monto contractual</p>
                                    <p className="tabular-nums text-[17px] font-semibold md:mt-1">RD$ 184.5 M</p>
                                </div>
                                <div className="flex items-center justify-between rounded-md bg-superficie p-3 md:block">
                                    <p className="text-xs text-gris-tecnico">Cubicado</p>
                                    <p className="tabular-nums text-[17px] font-semibold md:mt-1">RD$ 112.3 M</p>
                                </div>
                                <div className="flex items-center justify-between rounded-md bg-superficie p-3 md:block">
                                    <p className="text-xs text-gris-tecnico">Adendado</p>
                                    <p className="tabular-nums text-[17px] font-semibold md:mt-1">+8.4 %</p>
                                </div>
                            </div>
                            <HeroChart />
                            <div className="mt-2 flex gap-5 text-[13px] text-gris-tecnico">
                                <span className="flex items-center gap-1.5">
                                    <span className="inline-block h-[3px] w-3 bg-azul-cubo" />Ejecución física 61 %
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <span className="inline-block h-[3px] w-3 bg-naranja" />Ejecución financiera 54 %
                                </span>
                                <span>- - - Tendencia</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Funcionalidades */}
                <section id="funcionalidades" className="px-4 py-14 md:px-6 md:py-[88px]">
                    <div className="mx-auto max-w-[1200px]">
                        <p className="text-[13px] font-semibold tracking-[0.4px] text-naranja-texto uppercase">FUNCIONALIDADES</p>
                        <h2 className="mt-2 mb-7 max-w-[720px] font-display text-[28px] leading-[1.2] font-bold md:mb-12 md:text-[40px]">
                            Todo el ciclo de la cubicación, sin hojas sueltas ni versiones perdidas.
                        </h2>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {features.map((f) => (
                                <div key={f.title} className="grid grid-cols-[48px_1fr] gap-x-3.5 rounded-lg border border-borde p-[18px] md:block md:p-6">
                                    <div className="row-span-2 inline-flex self-start rounded-md bg-navy p-2.5">{f.icon}</div>
                                    <h3 className="font-display text-[17px] font-medium md:mt-4 md:mb-2 md:text-xl">{f.title}</h3>
                                    <p className="mt-1 leading-relaxed text-gris-tecnico md:mt-0">{f.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Empieza gratis */}
                <section id="empieza" className="bg-hielo px-4 py-14 md:px-6 md:py-[88px]">
                    <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
                        <div className="max-w-[760px]">
                            <p className="text-[13px] font-semibold tracking-[0.4px] text-naranja-texto uppercase">EMPIEZA GRATIS</p>
                            <h2 className="mt-2 mb-4 font-display text-[28px] leading-[1.2] font-bold md:text-[40px]">
                                Crea tu cuenta hoy. Pagas solo cuando actives un proyecto.
                            </h2>
                            <p className="text-[17px] leading-relaxed text-gris-tecnico">
                                Sin tarjeta y sin suscripción. Explora la plataforma, importa tus presupuestos y prepara tus proyectos. El plan lo eliges dentro de CubicApp, al momento de activar cada proyecto.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            {steps.map((s) => (
                                <div key={s.number} className={`rounded-lg p-5 md:p-7 ${s.dark ? 'bg-navy text-white' : 'border border-borde bg-white'}`}>
                                    <span className={`tabular-nums inline-flex h-11 w-11 items-center justify-center rounded-md font-display text-lg font-bold ${s.dark ? 'bg-naranja text-navy' : 'bg-navy text-white'}`}>
                                        {s.number}
                                    </span>
                                    <h3 className="mt-4 mb-2 font-display text-xl font-medium">{s.title}</h3>
                                    <p className={`leading-relaxed ${s.dark ? 'text-texto-claro-navy' : 'text-gris-tecnico'}`}>{s.description}</p>
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-4 rounded-xl bg-navy p-5 md:p-8">
                            <div className="min-w-0 flex-1 basis-[320px] text-white">
                                <p className="font-display text-2xl font-bold">Empieza ahora, es gratis</p>
                                <p className="mt-1.5 text-texto-claro-navy">Sin tarjeta de crédito</p>
                            </div>
                            <label htmlFor="land-email" className="sr-only">Correo electrónico</label>
                            <input
                                id="land-email"
                                type="email"
                                placeholder="tu@empresa.com"
                                className="h-[52px] flex-1 basis-[280px] rounded-md border-0 px-4 font-sans text-base max-md:w-full"
                            />
                            <Link href={register()} className="rounded-md bg-naranja px-6 py-4 text-center text-base font-semibold text-navy no-underline hover:brightness-110 max-md:w-full">
                                Crear cuenta gratis
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Videos */}
                <section id="videos" className="bg-navy px-4 py-14 text-white md:px-6 md:py-[88px]">
                    <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-12">
                        <div className="min-w-0 flex-1 basis-[360px]">
                            <p className="text-[13px] font-semibold tracking-[0.4px] text-naranja uppercase">VIDEOS</p>
                            <h2 className="mt-2 mb-4 font-display text-[28px] leading-[1.2] font-bold text-white md:text-4xl">Mira CubicApp en acción</h2>
                            <p className="mb-6 leading-relaxed text-texto-claro-navy">
                                Video promocional y tutoriales paso a paso en nuestro canal de YouTube. Síguenos en Instagram para novedades.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                {/* TODO(fase-2): enlaces reales */}
                                <a href="#" className="rounded-md border border-azul-sobre-oscuro px-[18px] py-3 font-semibold text-white no-underline hover:bg-white/5">
                                    Canal de YouTube
                                </a>
                                <a href="#" className="rounded-md border border-azul-sobre-oscuro px-[18px] py-3 font-semibold text-white no-underline hover:bg-white/5">
                                    Instagram
                                </a>
                            </div>
                        </div>
                        <div className="flex min-w-0 flex-1 basis-[560px] flex-col items-center justify-center gap-3 rounded-lg border border-azul-sobre-oscuro/30 bg-[#123A78] text-texto-claro-navy" style={{ aspectRatio: '16/9' }}>
                            <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-naranja">
                                <Play className="h-7 w-7 fill-navy text-navy" />
                            </span>
                            <span className="text-sm">Video promocional (YouTube)</span>
                        </div>
                    </div>
                </section>

                {/* Espacio para anuncios */}
                <section className="px-6 py-16">
                    <div className="mx-auto flex h-[120px] max-w-[1200px] items-center justify-center rounded-lg border border-dashed border-deshabilitado text-sm text-gris-tecnico">
                        Espacio para anuncios · 1200 × 120
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-navy px-6 py-12 text-texto-claro-navy">
                    <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-8">
                        <img src="/brand/cubicapp-horizontal-fondo-oscuro.svg" alt="CubicApp" className="h-9" />
                        <div className="flex flex-wrap gap-6 text-sm">
                            <a href="#funcionalidades" className="text-white no-underline hover:text-azul-sobre-oscuro">Funcionalidades</a>
                            <a href="#empieza" className="text-white no-underline hover:text-azul-sobre-oscuro">Cómo empezar</a>
                            {/* TODO(fase-2): enlaces reales */}
                            <a href="#" className="text-azul-sobre-oscuro no-underline hover:text-white">YouTube</a>
                            <a href="#" className="text-azul-sobre-oscuro no-underline hover:text-white">Instagram</a>
                        </div>
                        <p className="w-full text-[13px]">© 2026 CubicApp · De la medición a la certificación</p>
                    </div>
                </footer>
            </div>
        </>
    );
}
