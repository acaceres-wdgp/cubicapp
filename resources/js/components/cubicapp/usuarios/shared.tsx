import {
    ChevronDown,
    CircleAlert,
    CircleCheck,
    CircleMinus,
    Clock,
    Search,
    UserPlus,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { DemoUserKpi } from '@/data/demo';
import { cn } from '@/lib/utils';

/** Círculo con iniciales (avatar de usuario o rol). */
export function UserAvatar({
    initials,
    color,
    size = 32,
}: {
    initials: string;
    color: string;
    size?: 32 | 40;
}) {
    return (
        <span
            aria-hidden="true"
            className={cn(
                'inline-flex flex-none items-center justify-center rounded-full font-bold text-white',
                size === 32 ? 'size-8 text-xs' : 'size-10 text-sm',
            )}
            style={{ backgroundColor: color }}
        >
            {initials}
        </span>
    );
}

const kpiIcons: Record<
    NonNullable<DemoUserKpi['icon']>,
    { icon: LucideIcon; className: string }
> = {
    ok: { icon: CircleCheck, className: 'text-exito' },
    pending: { icon: Clock, className: 'text-alerta-texto' },
    inactive: { icon: CircleMinus, className: 'text-gris' },
    expired: { icon: CircleAlert, className: 'text-error' },
};

/** Indicador pequeño de Usuarios e Invitaciones: cifra grande, etiqueta e ícono a la derecha. */
export function MiniKpi({ kpi }: { kpi: DemoUserKpi }) {
    const icon = kpi.icon ? kpiIcons[kpi.icon] : null;

    return (
        <div className="card flex items-start gap-2.5 px-[18px] py-4">
            <div className="min-w-0 flex-1">
                <p className="num font-display text-[26px] leading-tight font-bold">
                    {kpi.value}
                </p>
                <p className="mt-0.5 text-sm text-gris">{kpi.label}</p>
            </div>
            {icon && (
                <icon.icon
                    className={cn('size-[22px] flex-none', icon.className)}
                    strokeWidth={2}
                    aria-hidden="true"
                />
            )}
        </div>
    );
}

/** Botón naranja «Invitar usuario» con chevron. */
export function InviteUserButton() {
    // TODO(fase-2): el diseño muestra el botón como desplegable, pero el HTML no define sus opciones.
    return (
        <button type="button" className="btn btn-orange max-md:w-full">
            <UserPlus
                className="size-[18px]"
                strokeWidth={2}
                aria-hidden="true"
            />
            Invitar usuario
            <ChevronDown
                className="size-4"
                strokeWidth={2}
                aria-hidden="true"
            />
        </button>
    );
}

/** Buscador con lupa (estilo `.fld`, máximo 340 px). */
export function SearchField({
    placeholder,
    label,
}: {
    placeholder: string;
    label: string;
}) {
    return (
        <div className="relative min-w-0 flex-[1_1_280px] max-md:flex-none">
            <Search
                className="pointer-events-none absolute top-3 left-3 size-[18px] text-gris"
                strokeWidth={1.8}
                aria-hidden="true"
            />
            <input
                type="search"
                className="fld w-full max-w-[340px] pl-10 max-md:max-w-none"
                placeholder={placeholder}
                aria-label={label}
            />
        </div>
    );
}

const fieldButton =
    'fld flex cursor-pointer items-center gap-2 max-md:min-w-0 max-md:flex-[1_1_calc(50%-4px)] max-md:justify-center max-md:whitespace-normal max-md:leading-tight';

/** Filtro desplegable «Etiqueta: valor» con opciones de selección única. */
export function FilterDropdown({
    label,
    value,
    options,
    onChange,
}: {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
}) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger className={fieldButton}>
                <span>
                    {label}: {value}
                </span>
                <ChevronDown
                    className="size-4 flex-none"
                    strokeWidth={2}
                    aria-hidden="true"
                />
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                className="min-w-48 bg-white text-navy"
            >
                {/* TODO(fase-2): filtrar los datos reales al elegir una opción */}
                <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
                    {options.map((option) => (
                        <DropdownMenuRadioItem key={option} value={option}>
                            {option}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

/** Selector de columnas visibles. */
export function ColumnsDropdown({
    columns,
    visible,
    onToggle,
    icon: Icon,
}: {
    columns: { key: string; label: string }[];
    visible: Record<string, boolean>;
    onToggle: (key: string) => void;
    icon: LucideIcon;
}) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger className={fieldButton}>
                <Icon
                    className="size-4 flex-none"
                    strokeWidth={1.8}
                    aria-hidden="true"
                />
                Columnas
                <ChevronDown
                    className="size-4 flex-none"
                    strokeWidth={2}
                    aria-hidden="true"
                />
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                className="min-w-48 bg-white text-navy"
            >
                {columns.map((column) => (
                    <DropdownMenuCheckboxItem
                        key={column.key}
                        checked={visible[column.key]}
                        onCheckedChange={() => onToggle(column.key)}
                        onSelect={(event) => event.preventDefault()}
                    >
                        {column.label}
                    </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
