import { Head } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import {
    ChevronDown,
    CircleAlert,
    CircleCheck,
    Database,
    FileText,
    Filter,
    Layers,
    Plus,
    Upload,
    UserPlus,
    X,
} from 'lucide-react';
import { useState } from 'react';
import { FilterChip } from '@/components/cubicapp/filter-chip';
import { CertificationChart } from '@/components/cubicapp/panel/certification-chart';
import { CertificationDonut } from '@/components/cubicapp/panel/certification-donut';
import { PanelKpiCard } from '@/components/cubicapp/panel/panel-kpi-card';
import {
    activeFilters,
    clearedProjectFilters,
    defaultProjectFilters,
    ProjectFiltersSheet,
    type ProjectFilters,
} from '@/components/cubicapp/panel/project-filters-sheet';
import { ProgressBar } from '@/components/cubicapp/progress-bar';
import PendingInvitationsModal from '@/components/pending-invitations-modal';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
    document: { icon: Upload, className: 'text-enlace' },
};

const formatPercent = (value: number) => `${value.toFixed(1)} %`;

type Props = {
    pendingInvitations?: DashboardInvitation[];
};

export default function Dashboard({ pendingInvitations = [] }: Props) {
    const [showInvitations, setShowInvitations] = useState(
        pendingInvitations.length > 0,
    );
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [filters, setFilters] = useState<ProjectFilters>(
        defaultProjectFilters,
    );
    const chips = activeFilters(filters);
    const visibleChips = chips.slice(0, panelFilters.visibleChips);
    const hiddenChips = chips.slice(panelFilters.visibleChips);
    const removeChip = (chip: (typeof chips)[number]) =>
        setFilters((current) => chip.clear(current));

    return (
        <>
            <Head title="Panel de control" />
            <PendingInvitationsModal
                invitations={pendingInvitations}
                open={pendingInvitations.length > 0 && showInvitations}
                onOpenChange={setShowInvitations}
            />

            <h1 className="font-display text-[30px] leading-tight font-bold max-md:text-2xl">
                Panel de control
            </h1>

            {/* Barra de filtros */}
            <div className="flex flex-wrap items-center gap-2.5 max-md:flex-col max-md:items-stretch">
                <div className="flex min-w-0 flex-[1_1_600px] flex-wrap items-center gap-2 max-md:flex-none">
                    <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => setFiltersOpen(true)}
                    >
                        <Filter
                            className="size-[18px]"
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                        Filtros
                    </button>
                    <span
                        className="mx-1 h-7 w-px bg-borde max-md:hidden"
                        aria-hidden="true"
                    />
                    {visibleChips.map((chip) => (
                        <FilterChip
                            key={chip.label}
                            label={chip.label}
                            onRemove={() => removeChip(chip)}
                        />
                    ))}
                    {hiddenChips.length > 0 && (
                        <DropdownMenu modal={false}>
                            <DropdownMenuTrigger className="chip cursor-pointer border border-borde bg-white text-navy">
                                <Plus
                                    className="size-3.5"
                                    strokeWidth={2}
                                    aria-hidden="true"
                                />
                                {hiddenChips.length}{' '}
                                {hiddenChips.length === 1
                                    ? 'filtro más'
                                    : 'filtros más'}
                                <ChevronDown
                                    className="size-3.5"
                                    strokeWidth={2}
                                    aria-hidden="true"
                                />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                align="start"
                                className="bg-white text-navy"
                            >
                                {hiddenChips.map((chip) => (
                                    <DropdownMenuItem
                                        key={chip.label}
                                        className="justify-between gap-3"
                                        aria-label={`Quitar filtro ${chip.label}`}
                                        onSelect={() => removeChip(chip)}
                                    >
                                        {chip.label}
                                        <X
                                            className="size-3.5 text-info"
                                            strokeWidth={2}
                                            aria-hidden="true"
                                        />
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}
                    <button
                        type="button"
                        className="btn btn-outline h-8 px-3 text-[13px]"
                        onClick={() => setFilters(clearedProjectFilters)}
                    >
                        Limpiar filtros
                    </button>
                </div>
                <DropdownMenu modal={false}>
                    <DropdownMenuTrigger className="btn btn-outline">
                        <Upload
                            className="size-[18px]"
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                        Exportar
                        <ChevronDown
                            className="size-4"
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        align="end"
                        className="bg-white text-navy"
                    >
                        {panelFilters.exportOptions.map((option) => (
                            // TODO(fase-2): exportar el panel en este formato
                            <DropdownMenuItem key={option}>
                                {option}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {/* Indicadores */}
            <div className="grid grid-cols-4 gap-3.5 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-2.5">
                {panelKpis.map((kpi) => (
                    <PanelKpiCard
                        key={kpi.label}
                        label={kpi.label}
                        value={kpi.value}
                        tone={kpi.tone}
                        icon={kpiIcons[kpi.icon]}
                    />
                ))}
            </div>

            {/* Gráficos */}
            <div className="flex flex-wrap gap-5 max-md:flex-col">
                <section className="card min-w-0 flex-[3_1_560px] p-5 max-md:flex-none">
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

                <section className="card min-w-0 flex-[2_1_380px] p-5 max-md:flex-none">
                    <h2 className="mb-3 font-display text-lg font-medium">
                        Estado de certificaciones en curso
                    </h2>
                    <div className="flex flex-wrap items-center gap-5">
                        <CertificationDonut data={certificationStates} />
                        <ul className="flex-[1_1_180px] text-sm leading-[normal]">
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
                <section className="card flex min-w-0 flex-[2_1_360px] flex-col justify-center gap-[22px] p-[22px] max-md:flex-none">
                    <div>
                        <div className="flex items-baseline justify-between">
                            <span className="font-semibold">Avance físico</span>
                            <span className="num font-display text-[26px] font-bold text-exito">
                                {formatPercent(panelProgress.physical)}
                            </span>
                        </div>
                        {/* Verde del diseño (#22A04B): ProgressBar solo trae el verde de texto. */}
                        <div
                            role="progressbar"
                            aria-valuenow={panelProgress.physical}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label="Avance físico"
                            className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-hielo"
                        >
                            <div
                                className="h-full rounded-full bg-[#22A04B]"
                                style={{ width: `${panelProgress.physical}%` }}
                            />
                        </div>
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

                <section className="card min-w-0 flex-[3_1_560px] p-5 max-md:flex-none">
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
                                    className="flex items-center gap-3 border-b border-hielo py-[11px] leading-[normal]"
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

            <ProjectFiltersSheet
                open={filtersOpen}
                onOpenChange={setFiltersOpen}
                value={filters}
                onChange={setFilters}
            />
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
