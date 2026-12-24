import type { LucideIcon } from 'lucide-react';
import type { DemoKpiTone } from '@/data/demo';
import { cn } from '@/lib/utils';

// Fondo, borde e ícono de cada indicador (03-panel-de-control.html, v4).
const toneClass: Record<DemoKpiTone, { card: string; icon: string }> = {
    blue: { card: 'border-[#C9DBF2] bg-hielo', icon: 'text-enlace' },
    green: { card: 'border-[#BFE3C9] bg-exito-fondo', icon: 'text-exito' },
    lightblue: { card: 'border-[#B5CCEC] bg-[#DCE8F8]', icon: 'text-navy' },
    orange: {
        card: 'border-[#F7D3A3] bg-naranja-fondo',
        icon: 'text-naranja-texto',
    },
};

interface PanelKpiCardProps {
    label: string;
    value: string;
    icon: LucideIcon;
    tone: DemoKpiTone;
}

/**
 * Indicador del panel de control: etiqueta y cifra a la izquierda, ícono a la
 * derecha, sobre un fondo de color. No usa `StatCard` porque su estructura
 * (ícono en caja a la izquierda, tarjeta navy) no coincide con el diseño v4.
 */
export function PanelKpiCard({
    label,
    value,
    icon: Icon,
    tone,
}: PanelKpiCardProps) {
    return (
        <div
            className={cn(
                'card flex items-center gap-3 px-5 py-[18px] max-md:p-3.5',
                toneClass[tone].card,
            )}
        >
            <div className="min-w-0 flex-1">
                <p className="text-sm text-navy">{label}</p>
                <p className="num mt-1.5 text-[23px] font-bold whitespace-nowrap">
                    {value}
                </p>
            </div>
            <Icon
                className={cn('size-[30px] flex-none', toneClass[tone].icon)}
                strokeWidth={1.7}
                aria-hidden="true"
            />
        </div>
    );
}
