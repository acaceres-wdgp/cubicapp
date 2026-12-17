import { Link, usePage } from '@inertiajs/react';
import { home, login, register } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
}: AuthLayoutProps) {
    const { component } = usePage();
    const isLogin = component === 'auth/login';
    const isRegister = component === 'auth/register';

    return (
        <div className="flex min-h-svh flex-col font-sans text-navy lg:flex-row">
            {/* Left navy side — desktop: full column, mobile: compact header */}
            <div className="bg-blueprint-dark bg-navy text-white max-lg:px-4 max-lg:pt-5 max-lg:pb-6 lg:flex lg:min-w-0 lg:flex-1 lg:basis-[520px] lg:flex-col lg:justify-between lg:gap-12 lg:p-12 lg:px-16">
                <Link href={home()}>
                    <img src="/brand/cubicapp-horizontal-fondo-oscuro.svg" alt="CubicApp, volver al inicio" className="h-9" />
                </Link>
                {/* Mobile: just the title */}
                <h1 className="mt-4 font-display text-[26px] leading-[1.15] text-white lg:hidden">
                    Cada cubicación, <span className="text-azul-sobre-oscuro">trazable de punta a punta.</span>
                </h1>
                {/* Desktop: full content */}
                <div className="hidden max-w-[480px] lg:block">
                    <h1 className="mb-4 font-display text-[40px] leading-[1.15] text-white">
                        Cada cubicación, <span className="text-azul-sobre-oscuro">trazable de punta a punta.</span>
                    </h1>
                    <p className="mb-8 text-[17px] leading-relaxed text-texto-claro-navy">
                        Un solo usuario para todos tus proyectos, aunque representes a distintas empresas en cada uno.
                    </p>
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3 rounded-md border border-azul-sobre-oscuro/30 bg-white/[.08] px-4 py-3">
                            <span className="h-2.5 w-2.5 rounded-[3px] bg-azul-sobre-oscuro" />
                            <span>Constructora Hidalgo · <b>Contratista</b> en 4 proyectos</span>
                        </div>
                        <div className="flex items-center gap-3 rounded-md border border-azul-sobre-oscuro/30 bg-white/[.08] px-4 py-3">
                            <span className="h-2.5 w-2.5 rounded-[3px] bg-naranja" />
                            <span>Supervisora Norte · <b>Supervisión</b> en 2 proyectos</span>
                        </div>
                    </div>
                    <p className="mt-3 text-[13px] text-texto-claro-navy">Datos de ejemplo</p>
                </div>
                <p className="hidden text-[13px] text-texto-claro-navy lg:block">De la medición a la certificación</p>
            </div>

            {/* Right form side */}
            <div className="bg-blueprint-light relative flex min-w-0 flex-1 overflow-hidden bg-superficie px-4 pt-7 pb-10 max-lg:items-start lg:basis-[480px] lg:items-center lg:justify-center lg:p-6 lg:py-12">
                {/* Decorative symbols */}
                <img src="/brand/cubicapp-simbolo-navy.svg" alt="" aria-hidden="true" className="pointer-events-none absolute -right-[140px] -bottom-[120px] w-[300px] opacity-[0.07] blur-[1.5px] md:w-[560px]" />
                <img src="/brand/cubicapp-simbolo-navy.svg" alt="" aria-hidden="true" className="pointer-events-none absolute -top-[70px] -left-[60px] w-[220px] opacity-[0.05] blur-[3px]" />
                {/* Orange accent line — vertical on desktop, horizontal on mobile */}
                <div className="absolute top-0 left-0 h-[5px] w-full bg-naranja lg:top-0 lg:bottom-0 lg:h-auto lg:w-1.5" />

                {/* Card */}
                <div className="relative mx-auto w-full max-w-[460px] rounded-[20px] border border-borde bg-white px-5 py-6 shadow-[0_24px_60px_rgba(11,42,91,0.14)] lg:rounded-xl lg:p-9">
                    {/* Tabs */}
                    {(isLogin || isRegister) && (
                        <div className="mb-8 flex rounded-md border border-borde bg-superficie p-1">
                            <Link
                                href={login()}
                                className={`flex-1 rounded-lg py-2.5 text-center text-[15px] font-semibold no-underline transition ${isLogin ? 'bg-white text-navy shadow-[0_1px_3px_rgba(11,42,91,0.12)]' : 'text-navy'}`}
                            >
                                Iniciar sesión
                            </Link>
                            <Link
                                href={register()}
                                className={`flex-1 rounded-lg py-2.5 text-center text-[15px] font-semibold no-underline transition ${isRegister ? 'bg-white text-navy shadow-[0_1px_3px_rgba(11,42,91,0.12)]' : 'text-navy'}`}
                            >
                                Crear cuenta
                            </Link>
                        </div>
                    )}

                    {children}
                </div>
            </div>
        </div>
    );
}
