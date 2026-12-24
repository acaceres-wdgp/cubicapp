import { Link, usePage } from '@inertiajs/react';
import {
    ChevronDown,
    CirclePlay,
    HelpCircle,
    Instagram,
    Linkedin,
    LogIn,
    Mail,
    Menu,
    MessageCircle,
    Phone,
    X,
    Youtube,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { login, register } from '@/routes';

const resources = [
    { href: '/como-funciona', label: '¿Cómo funciona?', icon: HelpCircle },
    { href: '/#videos', label: 'Videos', icon: CirclePlay },
    { href: '/contacto', label: 'Contacto', icon: Phone },
];

function isActive(url: string, href: string) {
    const path = url.split('?')[0].split('#')[0];

    return href === '/' ? path === '/' : path.startsWith(href);
}

function SiteHeader() {
    const { url } = usePage();
    const [open, setOpen] = useState(false);
    const [resourcesOpen, setResourcesOpen] = useState(false);
    const resourcesActive = resources.some(
        (item) => item.href !== '/#videos' && isActive(url, item.href),
    );

    useEffect(() => {
        if (!open) {
            return;
        }

        const onKeyDown = (event: KeyboardEvent) =>
            event.key === 'Escape' && setOpen(false);
        const desktop = window.matchMedia('(min-width: 768px)');
        const onChange = () => desktop.matches && setOpen(false);

        window.addEventListener('keydown', onKeyDown);
        desktop.addEventListener('change', onChange);

        return () => {
            window.removeEventListener('keydown', onKeyDown);
            desktop.removeEventListener('change', onChange);
        };
    }, [open]);

    const navLink = (href: string, label: string) => (
        <Link
            href={href}
            className={cn(
                'inline-flex items-center gap-1.5 rounded-[8px] px-3.5 py-[9px] text-white no-underline hover:bg-white/[.08] hover:text-white',
                isActive(url, href) && 'bg-enlace hover:bg-enlace',
            )}
        >
            {label}
        </Link>
    );

    return (
        <header className="relative z-10 border-b border-azul-sobre-oscuro/18 bg-navy">
            <nav className="mx-auto flex max-w-[1200px] items-center gap-6 px-6 py-3.5 leading-[normal] max-md:gap-3 max-md:px-4 max-md:py-3">
                <Link href="/" className="flex-none">
                    <img
                        src="/brand/cubicapp-horizontal-fondo-oscuro.svg"
                        alt="CubicApp, inicio"
                        className="block h-[34px] max-md:h-7"
                    />
                </Link>

                <div className="flex flex-auto items-center justify-center gap-1 text-[15px] font-medium max-md:hidden">
                    {navLink('/', 'Inicio')}
                    {navLink('/nosotros', 'Nosotros')}
                    <div className="group relative">
                        <button
                            type="button"
                            aria-haspopup="true"
                            className={cn(
                                'inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] px-3.5 py-[9px] text-white hover:bg-white/[.08]',
                                resourcesActive && 'bg-enlace hover:bg-enlace',
                            )}
                        >
                            Recursos{' '}
                            <ChevronDown className="size-4" strokeWidth={2} />
                        </button>
                        <div className="invisible absolute top-full left-0 z-20 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                            <div className="min-w-[220px] rounded-[12px] bg-white p-1.5 text-[15px] shadow-[0_8px_24px_rgba(11,42,91,0.18)]">
                                {resources.map(
                                    ({ href, label, icon: Icon }) => (
                                        <Link
                                            key={href}
                                            href={href}
                                            className="flex items-center gap-2.5 rounded-[8px] px-3 py-2.5 font-medium text-navy no-underline hover:bg-hielo hover:text-navy"
                                        >
                                            <Icon
                                                className="size-[18px] text-enlace"
                                                strokeWidth={1.8}
                                            />
                                            {label}
                                        </Link>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>
                    {navLink('/preguntas-frecuentes', 'FAQs')}
                </div>

                <span className="h-7 w-px bg-white/20 max-md:hidden" />
                <Link
                    href={login()}
                    className="inline-flex items-center gap-2 rounded-md border border-white/45 px-4 py-2.5 font-semibold whitespace-nowrap text-white no-underline hover:text-white max-md:hidden"
                >
                    <LogIn className="size-[18px]" strokeWidth={1.8} />
                    Iniciar sesión
                </Link>
                <Link
                    href={register()}
                    className="rounded-md bg-naranja px-[18px] py-[11px] font-semibold whitespace-nowrap text-navy no-underline hover:text-navy max-md:ml-auto max-md:px-3.5 max-md:py-2.5 max-md:text-sm"
                >
                    Crear cuenta
                </Link>
                <button
                    type="button"
                    onClick={() => setOpen((value) => !value)}
                    aria-expanded={open}
                    aria-controls="menu-publico"
                    aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
                    className="inline-flex size-11 flex-none cursor-pointer items-center justify-center rounded-md border border-azul-sobre-oscuro/40 bg-transparent text-white md:hidden"
                >
                    {open ? (
                        <X className="size-5" strokeWidth={2} />
                    ) : (
                        <Menu className="size-5" strokeWidth={2} />
                    )}
                </button>
            </nav>

            <div
                id="menu-publico"
                hidden={!open}
                className="absolute inset-x-0 top-full z-50 border-b border-azul-sobre-oscuro/18 bg-navy px-4 pt-1 pb-5 shadow-[0_8px_24px_rgba(11,42,91,.12)] md:hidden"
            >
                <ul className="flex flex-col text-base font-medium">
                    {[
                        { href: '/', label: 'Inicio' },
                        { href: '/nosotros', label: 'Nosotros' },
                    ].map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className="block border-b border-white/12 py-3.5 text-white no-underline hover:text-azul-sobre-oscuro"
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                    <li className="border-b border-white/12">
                        <button
                            type="button"
                            onClick={() => setResourcesOpen((value) => !value)}
                            aria-expanded={resourcesOpen}
                            className="flex w-full cursor-pointer items-center justify-between py-3.5 text-white"
                        >
                            Recursos{' '}
                            <ChevronDown
                                className={cn(
                                    'size-4 transition',
                                    resourcesOpen && 'rotate-180',
                                )}
                                strokeWidth={2}
                            />
                        </button>
                        {resourcesOpen && (
                            <ul className="pb-2 pl-3">
                                {resources.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            onClick={() => setOpen(false)}
                                            className="block py-2.5 text-claro-sobre-navy no-underline hover:text-white"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                    <li>
                        <Link
                            href="/preguntas-frecuentes"
                            onClick={() => setOpen(false)}
                            className="block border-b border-white/12 py-3.5 text-white no-underline hover:text-azul-sobre-oscuro"
                        >
                            FAQs
                        </Link>
                    </li>
                </ul>
                <Link
                    href={login()}
                    className="mt-5 flex items-center justify-center gap-2 rounded-md border border-white/45 px-4 py-3 font-semibold text-white no-underline hover:text-white"
                >
                    <LogIn className="size-[18px]" strokeWidth={1.8} />
                    Iniciar sesión
                </Link>
            </div>
        </header>
    );
}

function FooterColumn({
    title,
    children,
}: {
    title: string;
    children: ReactNode;
}) {
    return (
        <div className="flex-[1_1_150px] border-l border-white/12 pl-7 max-md:flex-[1_1_40%] max-md:border-0 max-md:pl-0">
            <p className="mb-2.5 font-semibold text-white">{title}</p>
            {children}
        </div>
    );
}

const footerLink =
    'block py-[3px] text-claro-sobre-navy no-underline hover:text-white';

function SiteFooter() {
    return (
        <footer className="bg-navy px-6 pt-12 pb-7 text-[15px] text-claro-sobre-navy">
            <div className="mx-auto max-w-[1200px]">
                <div className="flex flex-wrap items-start gap-7 max-md:gap-6">
                    <div className="flex-[1_1_230px] max-md:flex-[1_1_40%]">
                        <img
                            src="/brand/cubicapp-horizontal-fondo-oscuro.svg"
                            alt="CubicApp"
                            className="block h-[34px]"
                        />
                        <p className="mt-3.5 max-w-[240px] text-sm">
                            De la medición a la certificación.
                        </p>
                    </div>
                    <FooterColumn title="Enlaces">
                        <Link href="/" className={footerLink}>
                            Inicio
                        </Link>
                        <Link href="/nosotros" className={footerLink}>
                            Nosotros
                        </Link>
                        <Link
                            href="/preguntas-frecuentes"
                            className={footerLink}
                        >
                            FAQs
                        </Link>
                    </FooterColumn>
                    <FooterColumn title="Recursos">
                        <Link href="/como-funciona" className={footerLink}>
                            ¿Cómo funciona?
                        </Link>
                        <Link href="/#videos" className={footerLink}>
                            Videos
                        </Link>
                        <Link href="/contacto" className={footerLink}>
                            Contacto
                        </Link>
                    </FooterColumn>
                    <FooterColumn title="Contáctanos">
                        {/* TODO(fase-2): número real de WhatsApp */}
                        <a
                            href="https://wa.me/"
                            className={cn(
                                footerLink,
                                'flex items-center gap-2',
                            )}
                        >
                            <MessageCircle
                                className="size-[18px]"
                                strokeWidth={1.8}
                            />
                            Escríbenos por WhatsApp
                        </a>
                        <a
                            href="mailto:info@cubicapp.com"
                            className={cn(
                                footerLink,
                                'flex items-center gap-2',
                            )}
                        >
                            <Mail className="size-[18px]" strokeWidth={1.8} />
                            info@cubicapp.com
                        </a>
                    </FooterColumn>
                    <FooterColumn title="Síguenos">
                        <div className="flex gap-2">
                            {[
                                { label: 'LinkedIn', icon: Linkedin },
                                { label: 'YouTube', icon: Youtube },
                                { label: 'Instagram', icon: Instagram },
                            ].map(({ label, icon: Icon }) => (
                                // TODO(fase-2): enlaces reales de redes sociales
                                <a
                                    key={label}
                                    href="#"
                                    aria-label={label}
                                    className="inline-flex size-10 items-center justify-center rounded-md bg-white/[.08] text-claro-sobre-navy hover:text-white"
                                >
                                    <Icon
                                        className="size-5"
                                        strokeWidth={1.8}
                                    />
                                </a>
                            ))}
                        </div>
                    </FooterColumn>
                </div>
                <div className="mt-9 flex flex-wrap justify-between gap-4 border-t border-white/12 pt-5 text-[13px]">
                    <span>© 2026 CubicApp. Todos los derechos reservados.</span>
                    <span className="flex gap-5">
                        {/* TODO(fase-2): páginas legales */}
                        <a
                            href="#"
                            className="text-claro-sobre-navy no-underline hover:text-white"
                        >
                            Términos de uso
                        </a>
                        <a
                            href="#"
                            className="text-claro-sobre-navy no-underline hover:text-white"
                        >
                            Política de privacidad
                        </a>
                    </span>
                </div>
            </div>
        </footer>
    );
}

/** Layout del sitio público: encabezado navy con menú, contenido y pie navy. */
export default function PublicLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-svh bg-white font-sans text-navy">
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
        </div>
    );
}
