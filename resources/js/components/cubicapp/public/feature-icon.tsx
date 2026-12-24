import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeatureIconProps {
    icon: LucideIcon;
    /** navy: fondo navy e ícono celeste; navy-orange: fondo navy e ícono naranja; orange: fondo naranja e ícono navy; ice: fondo hielo e ícono azul enlace. */
    tone?: 'navy' | 'navy-orange' | 'orange' | 'ice';
    size?: 'md' | 'lg' | 'xl';
    className?: string;
}

const tones = {
    navy: 'bg-navy text-azul-sobre-oscuro',
    'navy-orange': 'bg-navy text-naranja',
    orange: 'bg-naranja text-navy',
    ice: 'bg-hielo text-enlace',
};

const sizes = {
    md: 'size-11 rounded-[12px] [&>svg]:size-6', // 24 + 10 + 10
    lg: 'size-12 rounded-[12px] [&>svg]:size-[26px]', // 26 + 11 + 11
    xl: 'size-[52px] rounded-[14px] [&>svg]:size-7', // 28 + 12 + 12
};

/** Cuadro de ícono del sitio público (en el diseño: svg con padding y fondo de color). */
export function FeatureIcon({
    icon: Icon,
    tone = 'navy',
    size = 'lg',
    className,
}: FeatureIconProps) {
    return (
        <span
            className={cn(
                'inline-flex shrink-0 items-center justify-center',
                tones[tone],
                sizes[size],
                className,
            )}
        >
            <Icon strokeWidth={1.8} aria-hidden="true" />
        </span>
    );
}
