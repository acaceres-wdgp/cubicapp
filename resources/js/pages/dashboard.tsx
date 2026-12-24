import { Head, Link } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import {
    ChevronDown,
    CircleAlert,
    CircleCheck,
    Database,
    Eraser,
    FileText,
    Filter,
    Layers,
    Upload,
    UserPlus,
} from 'lucide-react';
import { useState } from 'react';
import { FilterChip } from '@/components/cubicapp/filter-chip';
import { CertificationChart } from '@/components/cubicapp/panel/certification-chart';
import { CertificationDonut } from '@/components/cubicapp/panel/certification-donut';
import { ProgressBar } from '@/components/cubicapp/progress-bar';
import { StatCard } from '@/components/cubicapp/stat-card';
import PendingInvitationsModal from '@/components/pending-invitations-modal';
import {
    certificationChart,
    certificationStates,
    panelFilters,
    panelKpis,
    panelProgress,
    recentActivity,
    type DemoActivityKind,
    type DemoKpiIcon,
} from '@/data/demo';
import { dashboard } from '@/routes';
import type { DashboardInvitation } from '@/types';

const kpiIcons: Record<DemoKpiIcon, LucideIcon> = {
    contract: FileText,
    addendum: Layers,
    total: Database,
    certified: CircleCheck,
};

const activityIcons: Record<
    DemoActivityKind,
    { icon: LucideIcon; className: string }
> = {
    approved: { icon: CircleCheck, className: 'text-exito' },
    addendum: { icon: FileText, className: 'text-enlace' },
    invited: { icon: UserPlus, className: 'text-enlace' },
    review: { icon: CircleAlert, className: 'text-alerta-texto' },
};

const formatPercent = (value: number) => `${value.toFixed(1)} %`;

type Props = {
    pendingInvitations?: DashboardInvitation[];
};

export default function Dashboard({ pendingInvitations = [] }: Props) {
    const [showInvitations, setShowInvitations] = useState(
        pendingInvitations.length > 0,
    );
    const [chips, setChips] = useState(panelFilters.chips);

    return (
        <>
            <Head title="Panel de control" />
            <PendingInvitationsModal
                invitations={pendingInvitations}
                open={pendingInvitations.length > 0 && showInvitations}
                onOpenChange={setShowInvitations}
            />

            {/* Título */}
            <div className="flex flex-wrap items-end gap-4 max-md:flex-col max-md:items-stretch">
                <div className="flex-[1_1_auto] max-md:flex-none">
                    <h1 className="font-display text-[30px] leading-tight font-bold max-md:text-2xl">
                        Panel de control
                    </h1>
                    <p className="mt-0.5 text-gris">
                        Visión consolidada de tu cartera de proyectos · Datos de
                        ejemplo
                    </p>
                </div>
                <span className="num text-sm text-gris">
                    Filtrado:{' '}
                    <b className="text-navy">
                        {panelFilters.shown} de {panelFilters.total} proyectos
                    </b>
                </span>
            </div>

            {/* Barra de filtros */}
            <div className="card flex flex-wrap items-center gap-2 p-2.5">
                {/* TODO(fase-2): abrir el panel de filtros de proyectos desde el panel de control */}
                <Link href="/proyectos" className="btn btn-primary">
                    <Filter
                        className="size-[18px]"
                        strokeWidth={2}
                        aria-hidden="true"
                    />
                    Filtros
                </Link>
                {chips.map((chip) => (
                    <FilterChip
                        key={chip}
                        label={chip}
                        onRemove={() =>
                            setChips((current) =>
                                current.filter((c) => c !== chip),
                            )
                        }
                    />
                ))}
                {panelFilters.hiddenCount > 0 && (
                    // TODO(fase-2): mostrar los filtros restantes
                    <button
                        type="button"
                        className="chip cursor-pointer border border-dashed border-icono-sobre-navy bg-white"
                    >
                        +{panelFilters.hiddenCount} filtro más
                        <ChevronDown
                            className="size-3.5"
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                    </button>
                )}
                <span className="flex-1" />
                <button
                    type="button"
                    className="btn border-0 bg-transparent px-2 text-enlace hover:text-enlace-hover"
                    onClick={() => setChips([])}
                >
                    <Eraser
                        className="size-[18px]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    Limpiar filtros
                </button>
                {/* TODO(fase-2): exportar */}
                <button type="button" className="btn btn-outline">
                    <Upload
                        className="size-[18px]"
                        strokeWidth={2}
                        aria-hidden="true"
                    />
                    Exportar
                </button>
            </div>

            {/* Indicadores */}
            <div className="grid grid-cols-4 gap-3.5 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-2.5">
                {panelKpis.map((kpi) => (
                    <StatCard
                        key={kpi.label}
                        label={kpi.label}
                        value={kpi.value}
                        hint={kpi.hint}
                        hintTone={kpi.hintTone}
                        icon={kpiIcons[kpi.icon]}
                        highlight={kpi.highlight}
                        className={
                            kpi.highlight ? undefined : '[&>span]:text-enlace'
                        }
                    />
                ))}
            </div>

            {/* Gráficos */}
            <div className="flex flex-wrap gap-5 max-md:flex-col">
                <section className="card min-w-0 flex-[3_1_600px] p-5 max-md:flex-none">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                        <h2 className="font-display text-lg font-medium">
                            Certificación mensual y acumulada
                        </h2>
                        <div className="flex gap-4 text-[13px] text-gris">
                            <span className="flex items-center gap-1.5">
                                <span className="h-2.5 w-3 rounded-[2px] bg-azul-cubo" />
                                Mensual (eje izq.)
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="h-0.5 w-4 bg-navy" />
                                Acumulada (eje der.)
                            </span>
                        </div>
                    </div>
                    <CertificationChart data={certificationChart} />
                </section>

                <section className="card min-w-0 flex-[2_1_420px] p-5 max-md:flex-none">
                    <h2 className="mb-3 font-display text-lg font-medium">
                        Estado de certificaciones en curso
                    </h2>
                    <div className="flex flex-wrap items-center gap-5">
                        <CertificationDonut data={certificationStates} />
                        <ul className="flex-[1_1_180px] text-sm">
                            {certificationStates.states.map((state) => (
                                <li
                                    key={state.label}
                                    className="flex items-center gap-2.5 border-b border-hielo py-[7px]"
                                >
                                    <span
                                        className="size-3 flex-none rounded-[3px]"
                                        style={{ background: state.color }}
                                    />
                                    <span className="flex-1">
                                        {state.label}
                                    </span>
                                    <b className="num">
                                        {formatPercent(state.percent)}
                                    </b>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            </div>

            {/* Avance y actividad */}
            <div className="flex flex-wrap gap-5 max-md:flex-col">
                <section className="card flex min-w-0 flex-[2_1_404px] flex-col justify-center gap-[22px] p-[22px] max-md:flex-none">
                    <div>
                        <div className="flex items-baseline justify-between">
                            <span className="font-semibold">Avance físico</span>
                            <span className="num font-display text-[26px] font-bold text-enlace-hover">
                                {formatPercent(panelProgress.physical)}
                            </span>
                        </div>
                        <ProgressBar
                            value={panelProgress.physical}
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
                                {formatPercent(panelProgress.financial)}
                            </span>
                        </div>
                        <ProgressBar
                            value={panelProgress.financial}
                            color="orange"
                            className="mt-2"
                            label="Avance financiero"
                        />
                    </div>
                </section>

                <section className="card min-w-0 flex-[3_1_600px] p-5 max-md:flex-none">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <h2 className="font-display text-lg font-medium">
                            Actividad reciente{' '}
                            <span className="font-sans text-sm font-normal text-gris">
                                · todas las obras
                            </span>
                        </h2>
                        {/* TODO(fase-2): ver toda la actividad */}
                        <a
                            href="#"
                            className="text-sm font-semibold text-enlace underline hover:text-enlace-hover"
                        >
                            Ver todas ›
                        </a>
                    </div>
                    <ul>
                        {recentActivity.map((item) => {
                            const { icon: Icon, className } =
                                activityIcons[item.kind];
                            return (
                                <li
                                    key={item.title}
                                    className="flex items-center gap-3 border-b border-hielo py-[11px]"
                                >
                                    <Icon
                                        className={`size-5 flex-none ${className}`}
                                        strokeWidth={1.8}
                                        aria-hidden="true"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <b className="font-semibold">
                                            {item.title}
                                        </b>{' '}
                                        <span className="text-gris">
                                            · {item.project}
                                        </span>
                                    </div>
                                    <span className="num text-[13px] whitespace-nowrap text-gris">
                                        {item.when}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </section>
            </div>
        </>
    );
}

Dashboard.layout = (props: { currentTeam?: { slug: string } | null }) => ({
    breadcrumbs: [
        {
            title: 'Panel de control',
            href: props.currentTeam ? dashboard(props.currentTeam.slug) : '/',
        },
    ],
});
