import { cn } from '@/lib/utils';

interface StatCardProps {
    label: string;
    value: string;
    subtitle?: string;
    subtitleColor?: string;
    progress?: { value: number; color: string };
    className?: string;
}

export function StatCard({ label, value, subtitle, subtitleColor, progress, className }: StatCardProps) {
    return (
        <div className={cn('rounded-lg border border-borde bg-white p-4 shadow-card', className)}>
            <span className="text-[13px] text-gris-tecnico">{label}</span>

            <p className="tabular-nums mt-2 text-2xl font-semibold">{value}</p>

            {subtitle && (
                <p className={cn('mt-1 text-xs text-gris-tecnico', subtitleColor)}>{subtitle}</p>
            )}

            {progress && (
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-hielo">
                    <div
                        className={cn('h-full rounded-full', progress.color)}
                        style={{ width: `${progress.value}%` }}
                    />
                </div>
            )}
        </div>
    );
}
