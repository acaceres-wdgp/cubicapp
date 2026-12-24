import { Link, usePage } from '@inertiajs/react';
import { authSide } from '@/data/demo';
import { cn } from '@/lib/utils';
import { home, login, register } from '@/routes';
import type { AuthLayoutProps } from '@/types';

const tabClass =
    'flex h-11 flex-1 items-center justify-center rounded-[8px] text-[15px] font-semibold text-navy no-underline hover:text-navy';
const tabActive = 'bg-white shadow-[0_1px_3px_rgba(11,42,91,0.12)]';

/**
 * Layout dividido de acceso: lado navy con el mensaje de marca y lado claro con la tarjeta del formulario.
 * En móvil el lado navy se reduce a logo y título, y la franja naranja pasa a ser horizontal.
 */
export default function AuthSplitLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    const { component } = usePage();
    const isLogin = component === 'auth/login';
    const isRegister = component === 'auth/register';

    return (
        <div className="flex min-h-[900px] flex-wrap font-sans text-navy max-md:min-h-svh max-md:flex-col max-md:flex-nowrap">
            <div className="grid-navy flex min-w-0 flex-[1_1_520px] flex-col justify-between gap-12 px-16 py-12 text-white max-md:flex-none max-md:gap-4 max-md:px-4 max-md:pt-5 max-md:pb-6">
                <Link href={home()} className="self-start">
                    <img
                        src="/brand/cubicapp-horizontal-fondo-oscuro.svg"
                        alt="CubicApp, volver al inicio"
                        className="h-9"
                    />
                </Link>
                <div className="max-w-[480px]">
                    <h1 className="mb-4 font-display text-[40px] leading-[1.15] font-bold text-white max-md:m-0 max-md:text-[26px]">
                        Cada cubicación,{' '}
                        <span className="text-azul-sobre-oscuro">
                            trazable de punta a punta.
                        </span>
                    </h1>
                    <p className="mb-8 text-[17px] leading-[1.6] text-claro-sobre-navy max-md:hidden">
                        Un solo usuario para todos tus proyectos, aunque
                        representes a distintas empresas en cada uno.
                    </p>
                    <div className="flex flex-col gap-3 max-md:hidden">
                        {authSide.organizations.map((org) => (
                            <div
                                key={org.name}
                                className="flex items-center gap-3 rounded-md border border-azul-sobre-oscuro/30 bg-white/[.08] px-4 py-3"
                            >
                                <span
                                    className={cn(
                                        'size-2.5 rounded-[3px]',
                                        org.color === 'blue'
                                            ? 'bg-azul-sobre-oscuro'
                                            : 'bg-naranja',
                                    )}
                                />
                                <span>
                                    {org.name} · <b>{org.role}</b> en{' '}
                                    {org.projects} proyectos
                                </span>
                            </div>
                        ))}
                    </div>
                    <p className="mt-3 text-[13px] text-claro-sobre-navy max-md:hidden">
                        Datos de ejemplo
                    </p>
                </div>
                <p className="text-[13px] text-claro-sobre-navy max-md:hidden">
                    De la medición a la certificación
                </p>
            </div>

            <div className="grid-bg relative flex min-w-0 flex-[1_1_480px] items-center justify-center overflow-hidden px-6 py-12 max-md:flex-1 max-md:items-start max-md:px-4 max-md:pt-7 max-md:pb-10">
                <img
                    src="/brand/cubicapp-simbolo-navy.svg"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-[140px] -bottom-[120px] w-[560px] opacity-[0.07] blur-[1.5px] max-md:-right-[90px] max-md:-bottom-[60px] max-md:w-[300px]"
                />
                <img
                    src="/brand/cubicapp-simbolo-navy.svg"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-[70px] -left-[60px] w-[220px] opacity-[0.05] blur-[3px]"
                />
                <div className="absolute inset-y-0 left-0 w-1.5 bg-naranja max-md:right-0 max-md:bottom-auto max-md:h-[5px] max-md:w-auto" />

                <div className="relative w-full max-w-[460px] rounded-xl border border-borde bg-white p-9 shadow-[0_24px_60px_rgba(11,42,91,0.14)] max-md:rounded-[20px] max-md:px-5 max-md:py-6 [&_h2]:max-md:text-2xl">
                    {(isLogin || isRegister) && (
                        <div className="mb-8 flex rounded-md border border-borde bg-superficie p-1">
                            <Link
                                href={login()}
                                className={cn(tabClass, isLogin && tabActive)}
                                aria-current={isLogin ? 'page' : undefined}
                            >
                                Iniciar sesión
                            </Link>
                            <Link
                                href={register()}
                                className={cn(
                                    tabClass,
                                    isRegister && tabActive,
                                )}
                                aria-current={isRegister ? 'page' : undefined}
                            >
                                Crear cuenta
                            </Link>
                        </div>
                    )}
                    {/* Login y registro ponen su propio título; el resto de pantallas lo recibe del layout. */}
                    {!isLogin && !isRegister && title && (
                        <>
                            <h2 className="mb-2 font-display text-[28px] font-bold">
                                {title}
                            </h2>
                            {description && (
                                <p className="mb-7 text-gris">{description}</p>
                            )}
                        </>
                    )}
                    {children}
                </div>
            </div>
        </div>
    );
}
