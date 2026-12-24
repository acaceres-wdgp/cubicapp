import {
    Calendar,
    ChevronDown,
    Eraser,
    Filter,
    Info,
    Search,
    X,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { FilterChip } from '@/components/cubicapp/filter-chip';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetTitle,
} from '@/components/ui/sheet';
import {
    generalFilters,
    parameterFilters,
    paymentDateFilter,
} from '@/data/demo';

// ─── Estado de los filtros (solo local) ─────────────────────────────────────

export interface ProjectFilters {
    general: Record<string, string>;
    /** Fecha de pago de las certificaciones («Desde» y «Hasta»); vacío = sin filtro. */
    paymentDate: { from: string; to: string };
    params: Record<string, string[]>;
}

export const defaultProjectFilters: ProjectFilters = {
    general: Object.fromEntries(
        generalFilters.map((f) => [f.id, f.options[0]]),
    ),
    paymentDate: { from: paymentDateFilter.from, to: paymentDateFilter.to },
    params: Object.fromEntries(parameterFilters.map((f) => [f.id, f.selected])),
};

export const clearedProjectFilters: ProjectFilters = {
    general: Object.fromEntries(
        generalFilters.map((f) => [f.id, f.options[0]]),
    ),
    paymentDate: { from: '', to: '' },
    params: Object.fromEntries(parameterFilters.map((f) => [f.id, []])),
};

export interface ActiveFilter {
    label: string;
    clear: (filters: ProjectFilters) => ProjectFilters;
}

const generalSummary = (filters: ProjectFilters) =>
    generalFilters.flatMap((f) => {
        const value = filters.general[f.id];
        return value && value !== f.options[0]
            ? [
                  {
                      label: `${f.label}: ${value}`,
                      clear: (s: ProjectFilters) => ({
                          ...s,
                          general: { ...s.general, [f.id]: f.options[0] },
                      }),
                  },
              ]
            : [];
    });

const paramSummary = (filters: ProjectFilters) =>
    parameterFilters.flatMap((f) =>
        (filters.params[f.id] ?? []).map((value) => ({
            label: `${f.chipPrefix}: ${value}`,
            clear: (s: ProjectFilters) => ({
                ...s,
                params: {
                    ...s.params,
                    [f.id]: (s.params[f.id] ?? []).filter((v) => v !== value),
                },
            }),
        })),
    );

const dateChip = (edge: 'from' | 'to', value: string): ActiveFilter => ({
    label: `${edge === 'from' ? 'Desde' : 'Hasta'}: ${value}`,
    clear: (s) => ({ ...s, paymentDate: { ...s.paymentDate, [edge]: '' } }),
});

/** Chips de los filtros activos, en el orden del diseño: generales, parámetros y fechas de pago. */
export function activeFilters(filters: ProjectFilters): ActiveFilter[] {
    const { from, to } = filters.paymentDate;
    return [
        ...generalSummary(filters),
        ...paramSummary(filters),
        ...(from ? [dateChip('from', from)] : []),
        ...(to ? [dateChip('to', to)] : []),
    ];
}

/**
 * Resumen de los filtros activos para la franja informativa de Proyectos
 * («País: RD · Tipo: Edificación · Fecha de pago: 01 sep 2026 – 30 sep 2026»).
 */
export function filterSummary(filters: ProjectFilters): string[] {
    const { from, to } = filters.paymentDate;
    const dates =
        from && to
            ? [`${paymentDateFilter.label}: ${from} – ${to}`]
            : [
                  ...(from ? [dateChip('from', from).label] : []),
                  ...(to ? [dateChip('to', to).label] : []),
              ];
    return [
        ...generalSummary(filters).map((c) => c.label),
        ...paramSummary(filters).map((c) => c.label),
        ...dates,
    ];
}

// ─── Piezas del panel ───────────────────────────────────────────────────────

function FilterSection({
    title,
    info,
    children,
}: {
    title: string;
    info?: boolean;
    children: ReactNode;
}) {
    const [open, setOpen] = useState(true);

    return (
        <Collapsible
            open={open}
            onOpenChange={setOpen}
            className="border-t border-hielo py-4"
        >
            <CollapsibleTrigger className="flex cursor-pointer items-center gap-2 font-display text-base font-bold">
                <ChevronDown
                    className={`size-4 transition-transform ${open ? '' : '-rotate-90'}`}
                    strokeWidth={2}
                    aria-hidden="true"
                />
                {title}
                {info && (
                    <Info
                        className="size-4 text-enlace"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                )}
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-3 flex flex-col gap-3">
                {children}
            </CollapsibleContent>
        </Collapsible>
    );
}

const fieldButton =
    'fld flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 text-left';

// ─── Panel ──────────────────────────────────────────────────────────────────

interface ProjectFiltersSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** Los filtros se aplican al momento: cada cambio llama a `onChange`. */
    value: ProjectFilters;
    onChange: (filters: ProjectFilters) => void;
}

/** Panel lateral «Filtros de proyectos» (05-proyectos-filtros). En móvil ocupa toda la pantalla. */
export function ProjectFiltersSheet({
    open,
    onOpenChange,
    value: filters,
    onChange,
}: ProjectFiltersSheetProps) {
    const [paramQuery, setParamQuery] = useState('');
    const update = (change: (s: ProjectFilters) => ProjectFilters) =>
        onChange(change(filters));

    const chips = activeFilters(filters);
    const visibleParams = parameterFilters.filter((f) =>
        f.label.toLowerCase().includes(paramQuery.trim().toLowerCase()),
    );

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent
                side="right"
                className="w-[460px] max-w-full gap-0 border-l-0 bg-white text-navy shadow-[-12px_0_32px_rgba(11,42,91,0.2)] max-md:w-full sm:max-w-[460px] [&>button:last-child]:hidden [[data-slot=sheet-overlay]:has(+&)]:bg-navy/45"
            >
                {/* Encabezado */}
                <div className="flex items-start gap-3 px-6 pt-[22px] pb-3.5">
                    <Filter
                        className="size-[26px] flex-none text-enlace"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                        <SheetTitle className="font-display text-[22px] leading-tight font-bold text-navy">
                            Filtros de proyectos
                        </SheetTitle>
                        <SheetDescription className="mt-0.5 text-sm text-gris">
                            Selecciona los criterios para filtrar los proyectos.
                        </SheetDescription>
                    </div>
                    <SheetClose
                        className="icon-btn"
                        aria-label="Cerrar filtros"
                    >
                        <X
                            className="size-[18px]"
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                    </SheetClose>
                </div>

                {/* Cuerpo */}
                <div className="flex-1 overflow-y-auto px-6">
                    <FilterSection title="Generales">
                        {generalFilters.map((f) => (
                            <div
                                key={f.id}
                                className="grid grid-cols-[150px_minmax(0,1fr)] items-center gap-3"
                            >
                                <label
                                    htmlFor={`filtro-${f.id}`}
                                    className="text-sm"
                                >
                                    {f.label}
                                </label>
                                <DropdownMenu modal={false}>
                                    <DropdownMenuTrigger
                                        id={`filtro-${f.id}`}
                                        className={fieldButton}
                                    >
                                        <span className="truncate">
                                            {filters.general[f.id]}
                                        </span>
                                        <ChevronDown
                                            className="size-4 flex-none"
                                            strokeWidth={2}
                                            aria-hidden="true"
                                        />
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        align="end"
                                        className="min-w-(--radix-dropdown-menu-trigger-width) bg-white text-navy"
                                    >
                                        <DropdownMenuRadioGroup
                                            value={filters.general[f.id]}
                                            onValueChange={(v) =>
                                                update((s) => ({
                                                    ...s,
                                                    general: {
                                                        ...s.general,
                                                        [f.id]: v,
                                                    },
                                                }))
                                            }
                                        >
                                            {f.options.map((option) => (
                                                <DropdownMenuRadioItem
                                                    key={option}
                                                    value={option}
                                                >
                                                    {option}
                                                </DropdownMenuRadioItem>
                                            ))}
                                        </DropdownMenuRadioGroup>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        ))}
                    </FilterSection>

                    <FilterSection title="Pagos de certificaciones" info>
                        <p className="text-sm">{paymentDateFilter.label}</p>
                        <div className="flex flex-wrap gap-3">
                            {(['from', 'to'] as const).map((edge) => (
                                <div
                                    key={edge}
                                    className="flex min-w-0 flex-[1_1_160px] items-center gap-2"
                                >
                                    <label
                                        htmlFor={`filtro-fecha-${edge}`}
                                        className="flex-none text-sm"
                                    >
                                        {edge === 'from' ? 'Desde' : 'Hasta'}
                                    </label>
                                    {/* TODO(fase-2): selector de fecha */}
                                    <button
                                        type="button"
                                        id={`filtro-fecha-${edge}`}
                                        className="fld num flex min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 text-left"
                                    >
                                        {filters.paymentDate[edge]}
                                        <Calendar
                                            className="size-[18px] flex-none text-enlace"
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </FilterSection>

                    <FilterSection title="Etiquetas / parámetros" info>
                        <div className="relative">
                            <Search
                                className="pointer-events-none absolute top-3 left-3 size-[18px] text-gris"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            <input
                                className="fld w-full pl-[38px]"
                                placeholder="Buscar parámetro..."
                                aria-label="Buscar parámetro"
                                value={paramQuery}
                                onChange={(e) => setParamQuery(e.target.value)}
                            />
                        </div>
                        {visibleParams.map((f) => {
                            const selected = filters.params[f.id] ?? [];
                            const toggle = (option: string, checked: boolean) =>
                                update((s) => ({
                                    ...s,
                                    params: {
                                        ...s.params,
                                        [f.id]: checked
                                            ? [
                                                  ...(s.params[f.id] ?? []),
                                                  option,
                                              ]
                                            : (s.params[f.id] ?? []).filter(
                                                  (v) => v !== option,
                                              ),
                                    },
                                }));

                            return (
                                <div
                                    key={f.id}
                                    className="grid grid-cols-[150px_minmax(0,1fr)] items-center gap-3"
                                >
                                    <label
                                        htmlFor={`filtro-${f.id}`}
                                        className="text-sm"
                                    >
                                        {f.label}
                                    </label>
                                    <div className="relative">
                                        <DropdownMenu modal={false}>
                                            <DropdownMenuTrigger
                                                id={`filtro-${f.id}`}
                                                className={fieldButton}
                                            >
                                                {selected.length === 0 ? (
                                                    <span className="truncate">
                                                        {f.empty}
                                                    </span>
                                                ) : (
                                                    <span />
                                                )}
                                                <ChevronDown
                                                    className="size-4 flex-none"
                                                    strokeWidth={2}
                                                    aria-hidden="true"
                                                />
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent
                                                align="end"
                                                className="min-w-(--radix-dropdown-menu-trigger-width) bg-white text-navy"
                                            >
                                                <DropdownMenuItem
                                                    onSelect={() =>
                                                        update((s) => ({
                                                            ...s,
                                                            params: {
                                                                ...s.params,
                                                                [f.id]: [],
                                                            },
                                                        }))
                                                    }
                                                >
                                                    {f.empty}
                                                </DropdownMenuItem>
                                                {f.options.map((option) => (
                                                    <DropdownMenuCheckboxItem
                                                        key={option}
                                                        checked={selected.includes(
                                                            option,
                                                        )}
                                                        onCheckedChange={(
                                                            checked,
                                                        ) =>
                                                            toggle(
                                                                option,
                                                                checked ===
                                                                    true,
                                                            )
                                                        }
                                                        onSelect={(e) =>
                                                            e.preventDefault()
                                                        }
                                                    >
                                                        {option}
                                                    </DropdownMenuCheckboxItem>
                                                ))}
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                        {/* Valores elegidos sobre el campo (fuera del botón para poder quitarlos). */}
                                        {selected.length > 0 && (
                                            <div className="pointer-events-none absolute inset-y-0 left-3 flex max-w-[calc(100%-44px)] items-center gap-1 overflow-hidden">
                                                {selected.map((option) => (
                                                    <FilterChip
                                                        key={option}
                                                        label={option}
                                                        onRemove={() =>
                                                            toggle(
                                                                option,
                                                                false,
                                                            )
                                                        }
                                                        className="pointer-events-auto h-[26px] [&_svg]:size-3"
                                                    />
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </FilterSection>

                    <div className="border-t border-hielo py-4">
                        <p className="mb-2.5 font-bold">
                            Filtros activos ({chips.length})
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            {chips.map((chip) => (
                                <FilterChip
                                    key={chip.label}
                                    label={chip.label}
                                    onRemove={() =>
                                        update((s) => chip.clear(s))
                                    }
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Pie fijo */}
                <div className="flex items-center gap-3 border-t border-borde bg-white px-6 py-4">
                    <button
                        type="button"
                        className="btn btn-outline min-w-[180px] justify-center"
                        onClick={() => onChange(clearedProjectFilters)}
                    >
                        <Eraser
                            className="size-[18px]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                        Limpiar filtros
                    </button>
                    <span className="text-[13px] text-gris">
                        Los filtros se aplican al momento.
                    </span>
                </div>
            </SheetContent>
        </Sheet>
    );
}
