import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CtaLinkProps {
    href: string;
    variant?: 'orange' | 'outline-light' | 'outline-blue';
    /** Enlace externo o ancla: usa <a> en lugar de Link de Inertia. */
    external?: boolean;
    className?: string;
    children: ReactNode;
}

const variants = {
    orange: 'bg-naranja px-[22px] py-3.5 text-navy hover:text-navy hover:brightness-105',
    'outline-light':
        'border border-azul-sobre-oscuro px-[22px] py-[13px] text-white hover:bg-white/[.08] hover:text-white',
    'outline-blue':
        'border border-enlace bg-white px-[22px] py-[13px] text-enlace hover:text-enlace-hover',
};

/** Botón grande de llamada a la acción del sitio público (en móvil ocupa todo el ancho, como .m-btn). */
export function CtaLink({
    href,
    variant = 'orange',
    external = false,
    className,
    children,
}: CtaLinkProps) {
    const classes = cn(
        'inline-flex items-center gap-2 rounded-md font-semibold no-underline max-md:flex-[1_1_100%] max-md:justify-center max-md:text-center',
        variants[variant],
        className,
    );

    return external ? (
        <a href={href} className={classes}>
            {children}
        </a>
    ) : (
        <Link href={href} className={classes}>
            {children}
        </Link>
    );
}
