import { ChevronDown, Eraser, Filter, Info, Search, X } from 'lucide-react';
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
import { generalFilters, parameterFilters, rangeFilters } from '@/data/demo';

// ─── Estado de los filtros (solo local) ─────────────────────────────────────

export interface ProjectFilters {
    general: Record<string, string>;
    ranges: Record<string, { min: string; max: string }>;
    params: Record<string, string[]>;
}

export const defaultProjectFilters: ProjectFilters = {
    general: Object.fromEntries(
        generalFilters.map((f) => [f.id, f.options[0]]),
    ),
    ranges: Object.fromEntries(
        rangeFilters.map((f) => [f.id, { min: f.min, max: f.max }]),
    ),
    params: Object.fromEntries(parameterFilters.map((f) => [f.id, f.selected])),
};

const clearedProjectFilters: ProjectFilters = {
    general: Object.fromEntries(
        generalFilters.map((f) => [f.id, f.options[0]]),
    ),
    ranges: Object.fromEntries(
        rangeFilters.map((f) => [f.id, { min: '', max: '' }]),
    ),
    params: Object.fromEntries(parameterFilters.map((f) => [f.id, []])),
};

const toNumber = (value: string) => {
    const n = parseFloat(value.replace(',', '.'));
    return Number.isFinite(n) ? n : null;
};

export interface ActiveFilter {
    label: string;
    clear: (filters: ProjectFilters) => ProjectFilters;
}

/** Chips de los filtros activos, en el orden del diseño: parámetros y luego rangos. */
export function activeFilters(filters: ProjectFilters): ActiveFilter[] {
    const result: ActiveFilter[] = [];

    generalFilters.forEach((f) => {
        const value = filters.general[f.id];
        if (value && value !== f.options[0]) {
            result.push({
                label: `${f.label}: ${value}`,
                clear: (s) => ({
                    ...s,
                    general: { ...s.general, [f.id]: f.options[0] },
                }),
            });
        }
    });

    parameterFilters.forEach((f) => {
        (filters.params[f.id] ?? []).forEach((value) => {
            result.push({
                label: `${f.chipPrefix}: ${value}`,
                clear: (s) => ({
                    ...s,
                    params: {
                        ...s.params,
                        [f.id]: (s.params[f.id] ?? []).filter(
                            (v) => v !== value,
                        ),
                    },
                }),
            });
        });
    });

    rangeFilters.forEach((f) => {
        const range = filters.ranges[f.id];
        const min = toNumber(range?.min ?? '');
        const max = toNumber(range?.max ?? '');
        const hasMin = min !== null && min > 0;
        const hasMax = max !== null && max < 100;
        if (!hasMin && !hasMax) return;
        const text =
            hasMin && hasMax
                ? `${min}–${max} %`
                : hasMin
                  ? `≥ ${min} %`
                  : `≤ ${max} %`;
        result.push({
            label: `${f.label} ${text}`,
            clear: (s) => ({
                ...s,
                ranges: { ...s.ranges, [f.id]: { min: '', max: '' } },
            }),
        });
    });

    return result;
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
    value: ProjectFilters;
    onApply: (filters: ProjectFilters) => void;
}

/** Panel lateral «Filtros de proyectos» (05-proyectos-filtros). En móvil ocupa toda la pantalla. */
export function ProjectFiltersSheet({
    open,
    onOpenChange,
    value,
    onApply,
}: ProjectFiltersSheetProps) {
    const [draft, setDraft] = useState<ProjectFilters>(value);
    const [paramQuery, setParamQuery] = useState('');

    // Al abrir, el borrador parte de los filtros aplicados.
    const [wasOpen, setWasOpen] = useState(open);
    if (open !== wasOpen) {
        setWasOpen(open);
        if (open) setDraft(value);
    }

    const chips = activeFilters(draft);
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
                                            {draft.general[f.id]}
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
                                            value={draft.general[f.id]}
                                            onValueChange={(v) =>
                                                setDraft((s) => ({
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

                    <FilterSection title="Ejecución (rangos)" info>
                        {rangeFilters.map((f) => (
                            <div
                                key={f.id}
                                className="grid grid-cols-[110px_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 text-sm"
                            >
                                <span>{f.label}</span>
                                {(['min', 'max'] as const).map((edge) => (
                                    <div
                                        key={edge}
                                        className="flex items-center gap-1.5"
                                    >
                                        {edge === 'min' ? '≥' : '≤'}
                                        <input
                                            className="fld num w-full min-w-0 text-right"
                                            value={
                                                draft.ranges[f.id]?.[edge] ?? ''
                                            }
                                            aria-label={`${f.label} ${edge === 'min' ? 'mínima' : 'máxima'}`}
                                            onChange={(e) =>
                                                setDraft((s) => ({
                                                    ...s,
                                                    ranges: {
                                                        ...s.ranges,
                                                        [f.id]: {
                                                            ...s.ranges[f.id],
                                                            [edge]: e.target
                                                                .value,
                                                        },
                                                    },
                                                }))
                                            }
                                        />
                                    </div>
                                ))}
                            </div>
                        ))}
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
                            const selected = draft.params[f.id] ?? [];
                            const toggle = (option: string, checked: boolean) =>
                                setDraft((s) => ({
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
                                                        setDraft((s) => ({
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
                                        setDraft((s) => chip.clear(s))
                                    }
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Pie fijo */}
                <div className="flex gap-2.5 border-t border-borde bg-white px-6 py-4">
                    <button
                        type="button"
                        className="btn btn-outline flex-1 justify-center"
                        onClick={() => setDraft(clearedProjectFilters)}
                    >
                        <Eraser
                            className="size-[18px]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                        Limpiar filtros
                    </button>
                    <button
                        type="button"
                        className="btn btn-primary flex-1 justify-center"
                        onClick={() => {
                            onApply(draft);
                            onOpenChange(false);
                        }}
                    >
                        Aplicar filtros
                    </button>
                </div>
            </SheetContent>
        </Sheet>
    );
}
