import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface IconBoxProps {
    icon: LucideIcon;
    variant?: 'navy' | 'ice' | 'on-navy' | 'warning';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

const variants = {
    navy: 'bg-navy text-azul-sobre-oscuro',
    ice: 'bg-hielo text-navy',
    'on-navy': 'bg-white/10 text-azul-sobre-oscuro',
    warning: 'bg-alerta-fondo text-alerta-texto',
};

const sizes = {
    sm: 'size-9 rounded-[8px] [&>svg]:size-[18px]',
    md: 'size-10 rounded-md [&>svg]:size-5',
    lg: 'size-12 rounded-md [&>svg]:size-6',
};

/** Ícono dentro de un cuadro de color, como en los indicadores y títulos del diseño. */
export function IconBox({
    icon: Icon,
    variant = 'ice',
    size = 'md',
    className,
}: IconBoxProps) {
    return (
        <span
            className={cn(
                'inline-flex shrink-0 items-center justify-center',
                variants[variant],
                sizes[size],
                className,
            )}
        >
            <Icon strokeWidth={1.8} aria-hidden="true" />
        </span>
    );
}
