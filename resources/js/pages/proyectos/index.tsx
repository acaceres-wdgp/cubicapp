import { Head, Link } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import {
    Archive,
    ChevronDown,
    ChevronRight,
    CircleCheck,
    CirclePause,
    Clock,
    Ellipsis,
    Filter,
    Folder,
    Info,
    Layers,
    Pencil,
    Plus,
    Search,
    Trash2,
    Upload,
} from 'lucide-react';
import { useState } from 'react';
import {
    activeFilters,
    defaultProjectFilters,
    filterSummary,
    ProjectFiltersSheet,
    type ProjectFilters,
} from '@/components/cubicapp/panel/project-filters-sheet';
import {
    ResponsiveTable,
    type Column,
} from '@/components/cubicapp/responsive-table';
import { StatusBadge } from '@/components/cubicapp/status-badge';
import {
    departments,
    departmentTreeDefaults,
    projectRows,
    templateStates,
    type DemoProjectRow,
    type DemoTemplateStateIcon,
} from '@/data/demo';
import { cn } from '@/lib/utils';

const stateIcons: Record<DemoTemplateStateIcon, LucideIcon> = {
    all: Layers,
    active: CircleCheck,
    pending: Clock,
    suspended: CirclePause,
    archived: Archive,
};

const projectHref = (id: string) => `/proyectos/${id}/resumen`;

const columns: Column<DemoProjectRow>[] = [
    {
        key: 'name',
        header: 'Proyecto',
        className: 'whitespace-nowrap',
        render: (p) => (
            <Link
                href={projectHref(p.id)}
                className="font-semibold text-navy underline hover:text-enlace"
            >
                {p.name}
            </Link>
        ),
    },
    {
        key: 'contractor',
        header: 'Contratista',
        className: 'whitespace-nowrap',
        render: (p) => p.contractor,
    },
    {
        key: 'contract',
        header: 'Monto contractual',
        align: 'right',
        render: (p) => p.contractAmount,
    },
    {
        key: 'certified',
        header: 'Certificado',
        align: 'right',
        render: (p) => p.certified,
    },
    {
        key: 'physical',
        header: 'Ejec. física',
        render: (p) => (
            <div className="flex items-center gap-2">
                <div className="h-1.5 min-w-[60px] flex-1 rounded-full bg-hielo">
                    <div
                        className="h-1.5 rounded-full bg-azul-cubo"
                        style={{ width: `${p.physical}%` }}
                    />
                </div>
                <span className="num font-semibold whitespace-nowrap">
                    {p.physical.toFixed(1)} %
                </span>
            </div>
        ),
    },
    {
        key: 'status',
        header: 'Estado',
        render: (p) => (
            <StatusBadge tone={p.status.tone}>{p.status.label}</StatusBadge>
        ),
    },
    {
        key: 'actions',
        header: '',
        render: () => (
            // TODO(fase-2): menú de acciones del proyecto
            <button type="button" className="icon-btn" aria-label="Acciones">
                <Ellipsis
                    className="size-4"
                    strokeWidth={1.8}
                    aria-hidden="true"
                />
            </button>
        ),
    },
];

export default function ProyectosIndex() {
    const [query, setQuery] = useState('');
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [filters, setFilters] = useState<ProjectFilters>(
        defaultProjectFilters,
    );
    const [expanded, setExpanded] = useState<string[]>(
        departmentTreeDefaults.expanded,
    );
    const [selectedDepartment, setSelectedDepartment] = useState(
        departmentTreeDefaults.selected,
    );
    const [selectedState, setSelectedState] =
        useState<DemoTemplateStateIcon>('all');

    const chips = activeFilters(filters);
    const summary = filterSummary(filters);
    const department = departments.find((d) => d.id === selectedDepartment);
    const toggleExpanded = (id: string) =>
        setExpanded((current) =>
            current.includes(id)
                ? current.filter((x) => x !== id)
                : [...current, id],
        );

    return (
        <>
            <Head title="Proyectos" />

            <h1 className="font-display text-[30px] leading-tight font-bold max-md:text-2xl">
                Proyectos
            </h1>

            {/* Buscador y acciones */}
            <div className="flex flex-wrap items-center gap-2.5 max-md:flex-col max-md:items-stretch">
                <div className="relative flex-[1_1_360px] max-md:flex-none">
                    <Search
                        className="pointer-events-none absolute top-[11px] left-3 size-5 text-gris"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    <label htmlFor="buscar-proyecto" className="sr-only">
                        Buscar proyecto
                    </label>
                    <input
                        id="buscar-proyecto"
                        className="fld w-full pl-[42px]"
                        placeholder="Buscar proyecto por nombre, código o palabra clave..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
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
                    Filtros ({chips.length})
                </button>
                {/* TODO(fase-2): crear proyecto */}
                <button type="button" className="btn btn-primary">
                    <Plus
                        className="size-[18px]"
                        strokeWidth={2}
                        aria-hidden="true"
                    />
                    Nuevo proyecto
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

            <div className="flex flex-wrap items-start gap-5 max-md:flex-col max-md:items-stretch">
                {/* Árbol de departamentos */}
                <section className="card min-w-0 flex-[0_1_312px] p-4 max-md:flex-none">
                    <div className="mb-2.5 flex items-start gap-2">
                        <div className="flex-1">
                            <h2 className="font-display text-lg font-bold">
                                Departamentos
                            </h2>
                            <p className="mt-0.5 text-[13px] text-gris">
                                Clasificación de proyectos
                            </p>
                        </div>
                        {/* TODO(fase-2): editar y eliminar departamentos */}
                        <button
                            type="button"
                            className="icon-btn"
                            aria-label="Editar departamentos"
                        >
                            <Pencil
                                className="size-4 text-enlace"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                        </button>
                        <button
                            type="button"
                            className="icon-btn"
                            aria-label="Eliminar departamento"
                        >
                            <Trash2
                                className="size-4 text-error"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                        </button>
                    </div>

                    <ul>
                        {departments.map((d) => {
                            const isOpen = expanded.includes(d.id);
                            const isSelected = selectedDepartment === d.id;
                            const Chevron = isOpen ? ChevronDown : ChevronRight;
                            return (
                                <li key={d.id}>
                                    <div
                                        className={cn(
                                            'flex items-center gap-2 rounded-[8px] px-2.5 py-[9px] font-semibold',
                                            isSelected &&
                                                'bg-info-fondo text-info',
                                        )}
                                    >
                                        <button
                                            type="button"
                                            className="flex cursor-pointer text-gris"
                                            aria-label={`${isOpen ? 'Contraer' : 'Desplegar'} ${d.name}`}
                                            aria-expanded={isOpen}
                                            onClick={() => toggleExpanded(d.id)}
                                        >
                                            <Chevron
                                                className="size-4"
                                                strokeWidth={2}
                                                aria-hidden="true"
                                            />
                                        </button>
                                        <button
                                            type="button"
                                            className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left"
                                            aria-pressed={isSelected}
                                            onClick={() =>
                                                setSelectedDepartment(d.id)
                                            }
                                        >
                                            <Folder
                                                className={cn(
                                                    'size-[18px] flex-none',
                                                    isSelected
                                                        ? 'text-enlace'
                                                        : 'text-gris',
                                                )}
                                                strokeWidth={1.8}
                                                aria-hidden="true"
                                            />
                                            <span className="flex-1">
                                                {d.name}
                                            </span>
                                            <span className="num font-medium text-gris">
                                                {d.count}
                                            </span>
                                        </button>
                                    </div>
                                    {isOpen &&
                                        d.projects.map((p) => (
                                            <Link
                                                key={p.name}
                                                href={projectHref(p.id)}
                                                className="block py-1.5 pr-2.5 pl-[58px] text-sm text-navy no-underline hover:text-enlace"
                                            >
                                                {p.name}
                                            </Link>
                                        ))}
                                </li>
                            );
                        })}
                    </ul>

                    {/* TODO(fase-2): crear departamento */}
                    <button
                        type="button"
                        className="btn mt-2.5 w-full justify-center border border-dashed border-icono-sobre-navy bg-transparent text-enlace"
                    >
                        <Plus
                            className="size-4"
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                        Nuevo departamento
                    </button>
                </section>

                <div className="flex min-w-0 flex-[1_1_600px] flex-col gap-3.5 max-md:flex-none">
                    {/* Estado de plantillas */}
                    <section className="card p-3.5">
                        <p className="mb-2.5 font-semibold">
                            Estado de plantillas
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {templateStates.map((s) => {
                                const Icon = stateIcons[s.id];
                                const active = selectedState === s.id;
                                return (
                                    <button
                                        key={s.id}
                                        type="button"
                                        aria-pressed={active}
                                        onClick={() => setSelectedState(s.id)}
                                        className={cn(
                                            'flex min-w-[88px] flex-[1_1_0] cursor-pointer flex-col items-center justify-center gap-1 rounded-md border px-1.5 py-2.5 text-sm font-semibold max-md:min-w-0 max-md:flex-[1_1_calc(33.3%-6px)] max-md:text-[13px]',
                                            active
                                                ? 'border-navy bg-navy text-white'
                                                : 'border-borde bg-white text-navy',
                                        )}
                                    >
                                        <span className="flex items-center gap-1.5">
                                            <Icon
                                                className={cn(
                                                    'size-4',
                                                    active
                                                        ? 'text-azul-sobre-oscuro'
                                                        : 'text-enlace',
                                                )}
                                                strokeWidth={1.8}
                                                aria-hidden="true"
                                            />
                                            {s.label}
                                        </span>
                                        <span className="num text-lg font-bold">
                                            {s.count}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    {/* Franja informativa */}
                    <div className="flex flex-wrap items-center gap-2.5 rounded-md bg-alerta-fondo px-3.5 py-[11px] text-sm">
                        <Info
                            className="size-[18px] flex-none text-alerta-texto"
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                        {department && (
                            <span>
                                <b>Mostrando:</b> {department.name} (
                                {department.count} proyectos)
                            </span>
                        )}
                        {summary.length > 0 && (
                            <>
                                <span className="text-alerta-texto max-md:hidden">
                                    |
                                </span>
                                <span>
                                    <b>Filtros:</b> {summary.join(' · ')}
                                </span>
                            </>
                        )}
                    </div>

                    {/* Tabla */}
                    <ResponsiveTable
                        className="card p-2"
                        columns={columns}
                        rows={projectRows}
                        rowKey={(p) => p.name}
                        minWidth={900}
                    />
                </div>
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
