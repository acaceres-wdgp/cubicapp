import { cn } from '@/lib/utils';

interface ProgressBarProps {
    value: number;
    color?: 'blue' | 'orange' | 'green' | 'navy';
    size?: 'sm' | 'md';
    className?: string;
    label?: string;
}

const colorClass = {
    blue: 'bg-azul-cubo',
    orange: 'bg-naranja',
    green: 'bg-exito',
    navy: 'bg-navy',
};

export function ProgressBar({
    value,
    color = 'blue',
    size = 'md',
    className,
    label,
}: ProgressBarProps) {
    const clamped = Math.max(0, Math.min(100, value));

    return (
        <div
            role="progressbar"
            aria-valuenow={clamped}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={label}
            className={cn(
                'w-full overflow-hidden rounded-full bg-hielo',
                size === 'md' ? 'h-2.5' : 'h-1.5',
                className,
            )}
        >
            <div
                className={cn('h-full rounded-full', colorClass[color])}
                style={{ width: `${clamped}%` }}
            />
        </div>
    );
}
