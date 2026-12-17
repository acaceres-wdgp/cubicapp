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
        <div className="flex min-h-svh flex-wrap font-sans text-navy">
            {/* Left navy side */}
            <div className="bg-blueprint-dark flex min-w-0 flex-1 basis-[520px] flex-col justify-between gap-12 bg-navy p-12 px-16 text-white max-lg:hidden">
                <Link href={home()}>
                    <img src="/brand/cubicapp-horizontal-fondo-oscuro.svg" alt="CubicApp, volver al inicio" className="h-9" />
                </Link>
                <div className="max-w-[480px]">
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
                <p className="text-[13px] text-texto-claro-navy">De la medición a la certificación</p>
            </div>

            {/* Right form side */}
            <div className="bg-blueprint-light relative flex min-w-0 flex-1 basis-[480px] items-center justify-center overflow-hidden bg-superficie p-6 py-12">
                {/* Decorative symbols */}
                <img src="/brand/cubicapp-simbolo-navy.svg" alt="" aria-hidden="true" className="pointer-events-none absolute -right-[140px] -bottom-[120px] w-[560px] opacity-[0.07] blur-[1.5px]" />
                <img src="/brand/cubicapp-simbolo-navy.svg" alt="" aria-hidden="true" className="pointer-events-none absolute -top-[70px] -left-[60px] w-[220px] opacity-[0.05] blur-[3px]" />
                {/* Orange accent line */}
                <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-naranja max-lg:hidden" />

                {/* Card */}
                <div className="relative w-full max-w-[460px] rounded-xl border border-borde bg-white p-9 shadow-[0_24px_60px_rgba(11,42,91,0.14)]">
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

                    {/* Mobile logo for small screens */}
                    <div className="mb-6 flex justify-center lg:hidden">
                        <Link href={home()}>
                            <img src="/brand/cubicapp-horizontal-color.svg" alt="CubicApp" className="h-8" />
                        </Link>
                    </div>

                    {children}
                </div>
            </div>
        </div>
    );
}
