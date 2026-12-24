import { cn } from '@/lib/utils';

interface StatusBadgeProps {
    status: string;
    children?: React.ReactNode;
    className?: string;
}

const statusStyles: Record<string, string> = {
    aprobada: 'bg-exito-fondo text-exito',
    pagada: 'bg-exito-fondo text-exito',
    'en conciliación': 'bg-alerta-fondo text-alerta-texto',
    sometida: 'bg-[#E6F1FF] text-[#0052A3]',
};

export function StatusBadge({ status, children, className }: StatusBadgeProps) {
    const colors = statusStyles[status] ?? 'bg-hielo text-gris-tecnico';

    return (
        <span className={cn('inline-block rounded-sm px-2 py-0.5 text-xs font-semibold', colors, className)}>
            {children ?? status}
        </span>
    );
}
