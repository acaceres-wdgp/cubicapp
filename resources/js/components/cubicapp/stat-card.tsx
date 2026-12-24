import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { IconBox } from '@/components/cubicapp/icon-box';
import { cn } from '@/lib/utils';

export type StatTone = 'neutral' | 'orange' | 'green' | 'red' | 'blue';

const toneText: Record<StatTone, string> = {
    neutral: 'text-gris',
    orange: 'text-naranja-texto',
    green: 'text-exito',
    red: 'text-error',
    blue: 'text-info',
};

interface StatCardProps {
    label: string;
    value: ReactNode;
    icon?: LucideIcon;
    hint?: ReactNode;
    hintTone?: StatTone;
    /** Tarjeta navy destacada (la primera de cada fila de indicadores). */
    highlight?: boolean;
    className?: string;
}

/** Indicador: ícono, etiqueta, cifra grande y una línea de contexto. */
export function StatCard({
    label,
    value,
    icon,
    hint,
    hintTone = 'neutral',
    highlight = false,
    className,
}: StatCardProps) {
    return (
        <div
            className={cn(
                'card flex items-start gap-3.5 p-[18px] max-md:p-3.5',
                highlight && 'border-navy bg-navy text-white',
                className,
            )}
        >
            {icon && (
                <IconBox icon={icon} variant={highlight ? 'on-navy' : 'ice'} />
            )}
            <div className="min-w-0">
                <p
                    className={cn(
                        'text-[13px]',
                        highlight ? 'text-claro-sobre-navy' : 'text-gris',
                    )}
                >
                    {label}
                </p>
                <p className="num mt-1 mb-0.5 text-[22px] font-semibold whitespace-nowrap max-md:text-xl">
                    {value}
                </p>
                {hint && (
                    <p
                        className={cn(
                            'num text-xs',
                            highlight
                                ? 'text-claro-sobre-navy'
                                : toneText[hintTone],
                        )}
                    >
                        {hint}
                    </p>
                )}
            </div>
        </div>
    );
}
