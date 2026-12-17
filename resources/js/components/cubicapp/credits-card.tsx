import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';

interface CreditsCardProps {
    available: number;
    inUse: number;
    activeProjects: number;
    pendingProjects: number;
    pendingCredits: number;
    className?: string;
}

export function CreditsCard({
    available,
    inUse,
    activeProjects,
    pendingProjects,
    pendingCredits,
    className,
}: CreditsCardProps) {
    const total = available + inUse;
    const usagePercent = total > 0 ? Math.round((inUse / total) * 100) : 0;

    return (
        <div className={cn('rounded-lg bg-navy p-5 text-white shadow-card', className)}>
            <h3 className="font-display text-lg font-semibold">Créditos</h3>

            <p className="tabular-nums mt-3 text-3xl font-bold">{available}</p>
            <span className="text-sm text-texto-claro-navy">disponibles</span>

            {/* Usage bar */}
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div
                    className="h-full rounded-full bg-azul-sobre-oscuro"
                    style={{ width: `${usagePercent}%` }}
                />
            </div>

            <p className="mt-2 text-xs text-texto-claro-navy">
                {inUse} en uso en {activeProjects} proyecto{activeProjects !== 1 ? 's' : ''} activo
                {activeProjects !== 1 ? 's' : ''}
            </p>

            {/* Pending warning */}
            {pendingProjects > 0 && (
                <div className="mt-4 rounded-md bg-naranja-fondo px-3 py-2">
                    <p className="text-xs font-medium text-naranja-texto">
                        {pendingProjects} proyecto{pendingProjects !== 1 ? 's' : ''} pendiente
                        {pendingProjects !== 1 ? 's' : ''} de activación ({pendingCredits} créditos)
                    </p>
                </div>
            )}

            {/* CTA */}
            <Link
                href="/proyectos/activar"
                className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-naranja px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-naranja/90"
            >
                Activar {pendingProjects} proyecto{pendingProjects !== 1 ? 's' : ''}
            </Link>
        </div>
    );
}
