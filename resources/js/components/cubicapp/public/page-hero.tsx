import { Link } from '@inertiajs/react';
import { ChevronRight, House } from 'lucide-react';

interface PageHeroProps {
    title: string;
    subtitle: string;
    /** Migas después del ícono de inicio (la última es la página actual). */
    crumbs: string[];
}

/** Encabezado navy de las páginas internas del sitio público, con su barra de migas. */
export function PageHero({ title, subtitle, crumbs }: PageHeroProps) {
    return (
        <>
            <section className="grid-navy relative overflow-hidden bg-navy px-6 pt-[52px] pb-12 leading-[normal] text-white max-md:px-4 max-md:pt-8 max-md:pb-7">
                <img
                    src="/brand/cubicapp-simbolo-fondo-oscuro.svg"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[-50px] right-[6%] w-[300px] opacity-12"
                />
                <div className="relative mx-auto max-w-[1200px]">
                    <h1 className="m-0 font-display text-[44px] leading-[1.1] font-bold text-white max-md:text-[32px]">
                        {title}
                    </h1>
                    <div className="mt-4 mb-3.5 h-1.5 w-16 rounded-full bg-naranja" />
                    <p className="m-0 max-w-[640px] text-[17px] text-claro-sobre-navy">
                        {subtitle}
                    </p>
                </div>
            </section>
            <div className="bg-hielo px-6 py-3 leading-[normal] max-md:px-4">
                <nav
                    aria-label="Ruta"
                    className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-2 text-[14px] text-navy"
                >
                    <Link
                        href="/"
                        aria-label="Inicio"
                        className="inline-flex text-navy hover:text-navy"
                    >
                        <House className="size-[18px]" strokeWidth={1.8} />
                    </Link>
                    {crumbs.map((crumb) => (
                        <span
                            key={crumb}
                            className="inline-flex items-center gap-2"
                        >
                            <ChevronRight
                                className="size-3.5 text-gris"
                                strokeWidth={2}
                                aria-hidden="true"
                            />
                            {crumb}
                        </span>
                    ))}
                </nav>
            </div>
        </>
    );
}
