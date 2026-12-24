import { Head } from '@inertiajs/react';
import {
    Building,
    Camera,
    ChevronDown,
    Clock,
    ImageIcon,
    Info,
    Lock,
    Pencil,
    Trash2,
    Upload,
    UserRound,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { StatusBadge } from '@/components/cubicapp/status-badge';
import {
    esAdmin,
    perfilOrganizacion,
    perfilUsuario,
    zonaHoraria,
} from '@/data/demo';
import { cn } from '@/lib/utils';

function Tarjeta({
    icon: Icono,
    titulo,
    descripcion,
    children,
}: {
    icon: LucideIcon;
    titulo: string;
    descripcion: string;
    children: ReactNode;
}) {
    return (
        <section className="card min-w-0 flex-[1_1_520px] overflow-hidden max-md:flex-none">
            <div className="flex items-center gap-3 border-b border-borde bg-superficie px-5 py-4">
                <Icono
                    className="size-6 flex-none text-enlace"
                    strokeWidth={1.8}
                    aria-hidden="true"
                />
                <div>
                    <h2 className="font-display text-[19px] font-bold">
                        {titulo}
                    </h2>
                    <p className="text-[13px] text-gris">{descripcion}</p>
                </div>
            </div>
            <div className="flex flex-wrap gap-6 p-5 max-md:flex-col">
                {children}
            </div>
        </section>
    );
}

function Campo({
    etiqueta,
    valor,
    accion,
}: {
    etiqueta: string;
    valor: string;
    accion?: ReactNode;
}) {
    return (
        <div className="grid grid-cols-[104px_minmax(0,1fr)_auto] items-center gap-2.5 border-b border-hielo py-2.5 leading-tight">
            <b className="text-sm">{etiqueta}</b>
            <span className="min-w-0 [overflow-wrap:anywhere]">{valor}</span>
            {accion}
        </div>
    );
}

function Editar({ campo }: { campo: string }) {
    return (
        // TODO(fase-2): editar el campo
        <button
            type="button"
            className="icon-btn border-0"
            aria-label={`Editar ${campo}`}
        >
            <Pencil
                className="size-4 text-enlace"
                strokeWidth={1.8}
                aria-hidden="true"
            />
        </button>
    );
}

export default function Perfil() {
    return (
        <>
            <Head title="Mi perfil" />

            <div className="flex flex-wrap items-center gap-3.5">
                <h1 className="flex-1 font-display text-[30px] leading-tight font-bold max-md:text-2xl">
                    Mi perfil
                </h1>
                {esAdmin ? (
                    <StatusBadge tone="navy" size="md">
                        Administrador de la organización
                    </StatusBadge>
                ) : (
                    <StatusBadge tone="neu" size="md">
                        Usuario
                    </StatusBadge>
                )}
            </div>

            <div className="flex flex-wrap items-stretch gap-5 max-md:flex-col">
                <Tarjeta
                    icon={UserRound}
                    titulo="Información personal"
                    descripcion="Datos de tu cuenta."
                >
                    <div className="flex-[0_0_150px] text-center max-md:flex-none">
                        <div className="relative mx-auto flex size-[110px] items-center justify-center rounded-full bg-enlace font-display text-[38px] font-bold text-white">
                            {perfilUsuario.iniciales}
                            <span className="absolute right-[-2px] bottom-0.5 flex size-[34px] items-center justify-center rounded-full border-[3px] border-white bg-naranja">
                                <Camera
                                    className="size-4 text-navy"
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                            </span>
                        </div>
                        {/* TODO(fase-2): subir foto de perfil */}
                        <a
                            href="#"
                            className="mt-2.5 block font-semibold text-enlace underline hover:text-enlace-hover"
                        >
                            Cambiar foto
                        </a>
                        <p className="mt-0.5 text-xs text-gris">
                            JPG, PNG o SVG
                            <br />
                            Máx. 2 MB
                        </p>
                    </div>
                    <div className="min-w-0 flex-[1_1_280px] max-md:flex-none">
                        <Campo
                            etiqueta="Nombre:"
                            valor={perfilUsuario.nombre}
                            accion={<Editar campo="Nombre" />}
                        />
                        <Campo
                            etiqueta="Apellido:"
                            valor={perfilUsuario.apellido}
                            accion={<Editar campo="Apellido" />}
                        />
                        <Campo
                            etiqueta="Cargo:"
                            valor={perfilUsuario.cargo}
                            accion={<Editar campo="Cargo" />}
                        />
                        <Campo
                            etiqueta="Correo:"
                            valor={perfilUsuario.correo}
                            accion={
                                <span className="inline-flex gap-1">
                                    <Lock
                                        className="size-4 text-gris"
                                        strokeWidth={1.8}
                                        aria-hidden="true"
                                    />
                                    <Info
                                        className="size-4 text-enlace"
                                        strokeWidth={1.8}
                                        aria-hidden="true"
                                    />
                                </span>
                            }
                        />
                    </div>
                </Tarjeta>

                <Tarjeta
                    icon={Building}
                    titulo="Mi organización"
                    descripcion="Datos de la empresa u organización."
                >
                    <div className="flex-[0_0_170px] text-center max-md:flex-none">
                        <div
                            className={cn(
                                'mx-auto flex h-[84px] w-[150px] items-center justify-center rounded-[12px] border-2 border-dashed bg-superficie',
                                esAdmin ? 'border-enlace' : 'border-borde',
                            )}
                        >
                            <ImageIcon
                                className="size-[30px] text-deshabilitado"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                        </div>
                        <p
                            className={cn(
                                'mt-2 text-sm font-semibold',
                                esAdmin ? 'text-enlace' : 'text-navy',
                            )}
                        >
                            Logo de la organización
                        </p>
                        <p className="mt-0.5 text-xs leading-[1.4] text-gris">
                            JPG, PNG o SVG · máx. 2 MB
                            <br />
                            Recomendado 400 × 200 px
                        </p>
                        {esAdmin && (
                            <span className="mt-2 flex flex-col items-center gap-1.5">
                                {/* TODO(fase-2): cambiar el logo de la organización */}
                                <a
                                    href="#"
                                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-enlace underline hover:text-enlace-hover"
                                >
                                    <Upload
                                        className="size-4"
                                        strokeWidth={2}
                                        aria-hidden="true"
                                    />
                                    Cambiar
                                </a>
                                {/* TODO(fase-2): quitar el logo de la organización */}
                                <a
                                    href="#"
                                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-error underline hover:text-error"
                                >
                                    <Trash2
                                        className="size-4"
                                        strokeWidth={2}
                                        aria-hidden="true"
                                    />
                                    Quitar logo
                                </a>
                            </span>
                        )}
                    </div>
                    <div className="min-w-0 flex-[1_1_240px] max-md:flex-none">
                        <Campo
                            etiqueta="Organización:"
                            valor={perfilOrganizacion.nombre}
                            accion={
                                esAdmin ? (
                                    <Editar campo="Organización" />
                                ) : undefined
                            }
                        />
                        <Campo
                            etiqueta="Siglas:"
                            valor={perfilOrganizacion.siglas}
                            accion={
                                esAdmin ? <Editar campo="Siglas" /> : undefined
                            }
                        />
                        {!esAdmin && (
                            <div className="mt-3.5 flex gap-2.5 rounded-md bg-info-fondo px-3.5 py-3 text-sm leading-[1.45] text-info">
                                <Info
                                    className="mt-px size-[18px] flex-none"
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                                La edición de los datos de la organización está
                                disponible solo para administradores.
                            </div>
                        )}
                    </div>
                </Tarjeta>
            </div>

            <section className="card flex flex-wrap items-center gap-3.5 px-5 py-[18px] max-md:flex-col max-md:items-stretch">
                <Clock
                    className="size-[26px] flex-none text-enlace"
                    strokeWidth={1.8}
                    aria-hidden="true"
                />
                <div className="flex-[1_1_300px] max-md:flex-none">
                    <h2 className="font-display text-lg font-bold">
                        Zona horaria
                    </h2>
                    <p className="mt-0.5 text-sm text-gris">
                        Se usa para fechas, vencimientos y notificaciones.
                    </p>
                </div>
                {/* TODO(fase-2): selector de zona horaria */}
                <button
                    type="button"
                    className="fld flex min-w-[300px] cursor-pointer items-center justify-between gap-3 max-md:min-w-0"
                    aria-label={`Zona horaria: ${zonaHoraria}`}
                >
                    {zonaHoraria}
                    <ChevronDown
                        className="size-4"
                        strokeWidth={2}
                        aria-hidden="true"
                    />
                </button>
            </section>
        </>
    );
}
