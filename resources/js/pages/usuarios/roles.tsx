import { Head } from '@inertiajs/react';
import {
    Check,
    ChevronDown,
    ChevronRight,
    Ellipsis,
    Info,
    Layers,
    Pencil,
    Plus,
    Search,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/cubicapp/status-badge';
import { UserAvatar } from '@/components/cubicapp/usuarios/shared';
import {
    adminRoleDetail,
    permissionColumns,
    roles,
    rolesSummary,
    type DemoPermission,
} from '@/data/demo';
import { cn } from '@/lib/utils';

function PermissionMark({ value }: { value: DemoPermission }) {
    if (value === 'yes') {
        return (
            <span
                role="img"
                aria-label="Permitido"
                className="inline-flex size-[18px] items-center justify-center rounded-[4px] bg-enlace align-middle"
            >
                <Check
                    className="size-3 text-white"
                    strokeWidth={2.5}
                    aria-hidden="true"
                />
            </span>
        );
    }

    if (value === 'na') {
        return (
            <span
                role="img"
                aria-label="No aplica"
                className="relative inline-block size-[18px] rounded-[4px] border-[1.5px] border-[#C5CEDB] bg-[#EEF1F5] align-middle"
            >
                <span className="absolute top-[6.5px] right-[3px] left-[3px] h-0.5 bg-[#9AA5B8]" />
            </span>
        );
    }

    return (
        <span
            role="img"
            aria-label="No permitido"
            className="inline-block size-[18px] rounded-[4px] border-[1.5px] border-[#9AA5B8] bg-white align-middle"
        />
    );
}

export default function UsuariosRoles() {
    // El diseño solo muestra el detalle del Administrador: elegir otro rol cambia solo el resaltado.
    // TODO(fase-2): cargar el detalle y los permisos del rol seleccionado.
    const [selectedRole, setSelectedRole] = useState(roles[0].id);
    const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
    const detail = adminRoleDetail;

    return (
        <>
            <Head title="Roles y permisos" />

            <div className="flex min-w-0 flex-wrap items-start gap-5 max-md:flex-col max-md:items-stretch">
                <div className="card min-w-0 flex-[0_1_358px] p-[18px] max-md:w-full max-md:flex-auto">
                    <h2 className="font-display text-lg font-bold">
                        Roles de la organización
                    </h2>
                    <p className="mt-0.5 mb-3 text-[13px] text-gris">
                        {rolesSummary}
                    </p>
                    <div className="mb-3 flex gap-2">
                        {/* TODO(fase-2): crear rol */}
                        <button type="button" className="btn btn-primary">
                            <Plus
                                className="size-[18px]"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            Nuevo rol
                        </button>
                        <div className="relative min-w-0 flex-1">
                            <Search
                                className="pointer-events-none absolute top-[13px] left-2.5 size-4 text-gris"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            <input
                                type="search"
                                className="fld w-full pl-8"
                                placeholder="Buscar rol..."
                                aria-label="Buscar rol"
                            />
                        </div>
                    </div>

                    <ul>
                        {roles.map((role) => {
                            const active = role.id === selectedRole;

                            return (
                                <li
                                    key={role.id}
                                    className={cn(
                                        'flex items-center gap-2.5 rounded-md',
                                        active
                                            ? 'bg-hielo shadow-[inset_3px_0_0_var(--color-enlace)]'
                                            : 'border-b border-hielo',
                                    )}
                                >
                                    <button
                                        type="button"
                                        className="min-w-0 flex-1 cursor-pointer py-3 pl-3.5 text-left leading-[normal]"
                                        aria-pressed={active}
                                        onClick={() => setSelectedRole(role.id)}
                                    >
                                        <b className="block font-semibold">
                                            {role.name}
                                        </b>
                                        <span className="mt-0.5 block text-[13px] text-gris">
                                            {role.users}
                                            {role.system && ' · Sistema'}
                                        </span>
                                    </button>
                                    {active ? (
                                        <ChevronRight
                                            className="mr-3.5 size-4 text-enlace"
                                            strokeWidth={2}
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        // TODO(fase-2): opciones del rol
                                        <button
                                            type="button"
                                            className="icon-btn mr-3.5 border-0 text-gris"
                                            aria-label={`Opciones de ${role.name}`}
                                        >
                                            <Ellipsis
                                                className="size-[18px]"
                                                strokeWidth={2}
                                                aria-hidden="true"
                                            />
                                        </button>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <div className="card min-w-0 flex-[1_1_600px] overflow-hidden max-md:w-full max-md:flex-auto">
                    <div className="flex flex-wrap items-center gap-3.5 border-b border-borde px-5 py-[18px] max-md:flex-col max-md:items-stretch">
                        <div className="flex min-w-0 flex-[1_1_320px] items-center gap-3 max-md:flex-auto max-md:items-start">
                            <UserAvatar
                                initials={detail.initials}
                                color={detail.avatarColor}
                                size={40}
                            />
                            <div className="min-w-0 leading-[normal]">
                                <div className="flex flex-wrap items-center gap-2">
                                    <b className="font-display text-[19px] font-bold">
                                        {detail.name}
                                    </b>
                                    <StatusBadge tone="info">
                                        {detail.badge}
                                    </StatusBadge>
                                </div>
                                <p className="mt-0.5 text-[13px] text-gris">
                                    {detail.description}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2 max-md:w-full max-md:[&>*]:flex-[1_1_calc(50%-4px)] max-md:[&>*]:justify-center max-md:[&>:last-child:nth-child(odd)]:basis-full">
                            {/* TODO(fase-2): duplicar rol */}
                            <button type="button" className="btn btn-outline">
                                <Layers
                                    className="size-[18px]"
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                                Duplicar
                            </button>
                            {/* Rol del sistema: Editar y Eliminar deshabilitados. */}
                            <button
                                type="button"
                                className="btn btn-outline opacity-45"
                                disabled
                            >
                                <Pencil
                                    className="size-[18px]"
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                                Editar
                            </button>
                            <button
                                type="button"
                                className="btn btn-outline opacity-45"
                                disabled
                            >
                                <Trash2
                                    className="size-[18px]"
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                                Eliminar
                            </button>
                        </div>
                    </div>

                    <div className="px-5 py-[18px]">
                        <h3 className="mb-3 font-display text-lg font-bold">
                            Permisos del panel de control
                        </h3>
                        <div className="mb-3.5 flex items-center gap-2.5 rounded-md bg-alerta-fondo px-3.5 py-[11px] text-sm text-alerta-texto">
                            <Info
                                className="size-[18px] flex-none"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            <span>
                                {detail.notice} <b>Duplicar</b>.
                            </span>
                        </div>

                        {/* En móvil la matriz se desplaza en horizontal dentro de la tarjeta (excepción permitida). */}
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[600px] border-collapse text-sm">
                                <thead>
                                    <tr>
                                        <th
                                            scope="col"
                                            className="rounded-tl-md bg-hielo px-3 py-[11px] text-left text-xs font-semibold whitespace-nowrap"
                                        >
                                            Módulo / permiso
                                        </th>
                                        {permissionColumns.map(
                                            (column, index) => (
                                                <th
                                                    key={column}
                                                    scope="col"
                                                    className={cn(
                                                        'bg-hielo px-3 py-[11px] text-center text-xs font-semibold whitespace-nowrap',
                                                        index ===
                                                            permissionColumns.length -
                                                                1 &&
                                                            'rounded-tr-md',
                                                    )}
                                                >
                                                    {column}
                                                </th>
                                            ),
                                        )}
                                    </tr>
                                </thead>
                                {detail.permissions.map((group) => {
                                    const isCollapsed = collapsed[group.module];

                                    return (
                                        <tbody key={group.module}>
                                            <tr>
                                                <td
                                                    colSpan={6}
                                                    className="border-b border-hielo bg-superficie p-0"
                                                >
                                                    <button
                                                        type="button"
                                                        className="inline-flex w-full cursor-pointer items-center gap-1.5 px-3 py-2.5 text-left font-bold"
                                                        aria-expanded={
                                                            !isCollapsed
                                                        }
                                                        onClick={() =>
                                                            setCollapsed(
                                                                (current) => ({
                                                                    ...current,
                                                                    [group.module]:
                                                                        !isCollapsed,
                                                                }),
                                                            )
                                                        }
                                                    >
                                                        <ChevronDown
                                                            className={cn(
                                                                'size-3.5 transition-transform',
                                                                isCollapsed &&
                                                                    '-rotate-90',
                                                            )}
                                                            strokeWidth={2}
                                                            aria-hidden="true"
                                                        />
                                                        {group.module}
                                                    </button>
                                                </td>
                                            </tr>
                                            {!isCollapsed &&
                                                group.rows.map((row) => (
                                                    <tr key={row.name}>
                                                        <td className="border-b border-hielo p-3 pl-8">
                                                            {row.name}
                                                        </td>
                                                        {row.values.map(
                                                            (value, index) => (
                                                                <td
                                                                    key={
                                                                        permissionColumns[
                                                                            index
                                                                        ]
                                                                    }
                                                                    className="border-b border-hielo p-3 text-center"
                                                                >
                                                                    <PermissionMark
                                                                        value={
                                                                            value
                                                                        }
                                                                    />
                                                                </td>
                                                            ),
                                                        )}
                                                    </tr>
                                                ))}
                                        </tbody>
                                    );
                                })}
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
