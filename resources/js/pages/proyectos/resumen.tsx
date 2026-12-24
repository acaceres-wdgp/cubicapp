import { Head, Link } from '@inertiajs/react';
import {
    Archive,
    Calendar,
    CirclePause,
    CirclePlay,
    FileText,
} from 'lucide-react';
import { projectIcons } from '@/components/cubicapp/proyecto/icons';
import { ProgressBar } from '@/components/cubicapp/progress-bar';
import { StatusBadge } from '@/components/cubicapp/status-badge';
import { projectSummary } from '@/data/demo';
import { cn } from '@/lib/utils';

const hintTone = { orange: 'text-naranja-texto', green: 'text-exito' };

// TODO(fase-2): cargar el resumen del proyecto `projectId`.
export default function ProyectoResumen({
    projectId: _projectId,
}: {
    projectId: string;
}) {
    const { kpis, certification, subscription, progress, term } =
        projectSummary;

    return (
        <>
            <Head title="Resumen del proyecto" />

            <div className="flex flex-wrap gap-2">
                {/* TODO(fase-2): archivar, suspender y activar el proyecto */}
                <button type="button" className="btn btn-outline">
                    <Archive
                        className="size-[18px]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    Archivar
                </button>
                <button type="button" className="btn btn-warning">
                    <CirclePause
                        className="size-[18px]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    Suspender
                </button>
                <button type="button" className="btn btn-disabled" disabled>
                    <CirclePlay
                        className="size-[18px]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    Activar
                </button>
            </div>

            <div className="flex flex-wrap items-stretch gap-5 max-md:flex-col">
                <section className="card min-w-0 flex-[3_1_560px] p-5 max-md:flex-none">
                    <h2 className="mb-3.5 font-display text-lg font-medium">
                        Resumen del proyecto
                    </h2>
                    <div className="grid grid-cols-2 gap-3 leading-[normal] max-md:grid-cols-1 max-md:gap-2.5">
                        {kpis.map((kpi) => {
                            const Icon = projectIcons[kpi.icon];
                            return (
                                <div
                                    key={kpi.label}
                                    className={cn(
                                        'card flex items-start gap-3.5 p-[18px] max-md:p-3.5',
                                        kpi.highlight &&
                                            'border-navy bg-navy text-white',
                                    )}
                                >
                                    <span
                                        className={cn(
                                            'inline-flex size-10 shrink-0 items-center justify-center rounded-md',
                                            kpi.highlight
                                                ? 'bg-white/10 text-azul-sobre-oscuro'
                                                : 'bg-hielo text-enlace',
                                        )}
                                    >
                                        <Icon
                                            className="size-[22px]"
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <div className="min-w-0">
                                        <p
                                            className={cn(
                                                'text-[13px]',
                                                kpi.highlight
                                                    ? 'text-claro-sobre-navy'
                                                    : 'text-gris',
                                            )}
                                        >
                                            {kpi.label}
                                        </p>
                                        <p className="num mt-1 mb-0.5 text-[22px] font-semibold whitespace-nowrap">
                                            {kpi.value}
                                        </p>
                                        {kpi.hint && (
                                            <p
                                                className={cn(
                                                    'num text-xs',
                                                    kpi.hintTone &&
                                                        hintTone[kpi.hintTone],
                                                )}
                                            >
                                                {kpi.hint}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}

                        <div className="card flex items-center gap-3.5 border-[#F5D27A] bg-[#FFF8EE] p-4 max-md:p-3.5">
                            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-alerta-fondo text-alerta-texto">
                                <FileText
                                    className="size-[22px]"
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                            </span>
                            <div className="flex-1">
                                <p className="text-[13px] text-gris">
                                    Estado de la certificación
                                </p>
                                <p className="mt-1 font-semibold">
                                    {certification.number} ·{' '}
                                    <StatusBadge
                                        tone={certification.status.tone}
                                    >
                                        {certification.status.label}
                                    </StatusBadge>
                                </p>
                            </div>
                        </div>

                        {/* TODO(fase-2): renovar la suscripción de este proyecto en el carrito */}
                        <Link
                            href="/carrito"
                            className="card flex items-center gap-3.5 p-4 text-navy no-underline hover:text-navy max-md:p-3.5"
                        >
                            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-hielo text-enlace">
                                <Calendar
                                    className="size-[22px]"
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                            </span>
                            <div className="flex-1">
                                <p className="text-[13px] text-gris">
                                    Suscripción · {subscription.plan}
                                </p>
                                <p className="num mt-1 font-semibold">
                                    Vence el {subscription.expires}
                                </p>
                            </div>
                            <span className="text-sm font-semibold text-enlace">
                                Renovar ›
                            </span>
                        </Link>
                    </div>
                </section>

                <section className="card flex min-w-0 flex-[2_1_340px] flex-col gap-6 p-5 leading-[normal] max-md:flex-none">
                    <h2 className="font-display text-lg font-medium">
                        Avance del proyecto
                    </h2>
                    <div>
                        <div className="flex items-baseline justify-between">
                            <span className="font-semibold">Avance físico</span>
                            <span className="num font-display text-[26px] font-bold text-info">
                                {progress.physical} %
                            </span>
                        </div>
                        <ProgressBar
                            value={progress.physical}
                            color="blue"
                            className="mt-2"
                            label="Avance físico"
                        />
                    </div>
                    <div>
                        <div className="flex items-baseline justify-between">
                            <span className="font-semibold">
                                Avance financiero
                            </span>
                            <span className="num font-display text-[26px] font-bold text-naranja-texto">
                                {progress.financial} %
                            </span>
                        </div>
                        <ProgressBar
                            value={progress.financial}
                            color="orange"
                            className="mt-2"
                            label="Avance financiero"
                        />
                    </div>
                    <p className="rounded-md bg-superficie px-3.5 py-3 text-sm leading-normal text-gris">
                        Vigencia contractual:{' '}
                        <b className="num font-semibold text-navy">
                            {term.range}
                        </b>{' '}
                        · {term.detail}
                    </p>
                </section>
            </div>
        </>
    );
}
