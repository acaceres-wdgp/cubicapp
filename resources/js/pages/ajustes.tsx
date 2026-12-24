import { Head, Link } from '@inertiajs/react';
import {
    Archive,
    Bell,
    Calendar,
    Check,
    ChevronRight,
    CircleAlert,
    CircleCheck,
    CirclePlay,
    CircleX,
    CloudUpload,
    Database,
    Eye,
    FilePlus,
    Folder,
    Handshake,
    Layers,
    Lock,
    Mail,
    Megaphone,
    MessageCircle,
    MonitorSmartphone,
    Pencil,
    Rocket,
    RotateCcw,
    ShieldCheck,
    Sun,
    Table2,
    Upload,
    X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Fragment, useState } from 'react';
import { Interruptor } from '@/components/cubicapp/cuenta/interruptor';
import { PageTitle } from '@/components/cubicapp/page-title';
import { StatusBadge } from '@/components/cubicapp/status-badge';
import { estadoDosPasos, gruposNotificaciones } from '@/data/demo';
import type { AvisoNotificacion, IconoAviso } from '@/data/demo';
import security from '@/routes/security';
import type { RouteDefinition } from '@/wayfinder';

const iconos: Record<IconoAviso, LucideIcon> = {
    carpeta: Folder,
    cohete: Rocket,
    calendario: Calendar,
    'circulo-x': CircleX,
    archivo: Archive,
    apreton: Handshake,
    play: CirclePlay,
    ojo: Eye,
    alerta: CircleAlert,
    mensaje: MessageCircle,
    check: CircleCheck,
    tabla: Table2,
    capas: Layers,
    adenda: FilePlus,
    monedas: Database,
    lapiz: Pencil,
    nube: CloudUpload,
    subir: Upload,
    megafono: Megaphone,
};

type Canal = 'plataforma' | 'correo';
type Estado = Record<string, Record<Canal, boolean>>;

const todosLosAvisos = gruposNotificaciones.flatMap((g) => g.avisos);

const estadoInicial = (): Estado =>
    Object.fromEntries(
        todosLosAvisos.map((a) => [
            a.id,
            { plataforma: a.plataforma, correo: a.correo },
        ]),
    );

const estadoUniforme = (valor: boolean): Estado =>
    Object.fromEntries(
        todosLosAvisos.map((a) => [
            a.id,
            {
                plataforma: a.obligatorio || valor,
                correo: a.obligatorio || valor,
            },
        ]),
    );

const textoCanal: Record<Canal, string> = {
    plataforma: 'en la plataforma',
    correo: 'por correo',
};

function Icono({ icono, className }: { icono: IconoAviso; className: string }) {
    const Componente = iconos[icono];

    return (
        <Componente
            className={className}
            strokeWidth={1.8}
            aria-hidden="true"
        />
    );
}

function OpcionSeguridad({
    href,
    icon: IconoOpcion,
    titulo,
    texto,
    extra,
}: {
    href: string | RouteDefinition<'get'>;
    icon: LucideIcon;
    titulo: string;
    texto: string;
    extra?: ReactNode;
}) {
    const contenido = (
        <>
            <IconoOpcion
                className="size-[22px] flex-none text-enlace"
                strokeWidth={1.8}
                aria-hidden="true"
            />
            <div className="min-w-0 flex-1 leading-tight">
                <b>{titulo}</b>
                <p className="mt-0.5 text-[13px] text-gris">{texto}</p>
            </div>
            {extra}
            <ChevronRight
                className="size-[18px] flex-none text-gris"
                strokeWidth={2}
                aria-hidden="true"
            />
        </>
    );
    const clase =
        'flex items-center gap-3.5 border-b border-hielo px-1 py-3.5 text-navy no-underline hover:text-navy';

    return typeof href === 'string' ? (
        <a href={href} className={clase}>
            {contenido}
        </a>
    ) : (
        <Link href={href} className={clase}>
            {contenido}
        </Link>
    );
}

export default function Ajustes() {
    const [estado, setEstado] = useState<Estado>(estadoInicial);

    const cambiar = (id: string, canal: Canal, valor: boolean) =>
        setEstado((actual) => ({
            ...actual,
            [id]: { ...actual[id], [canal]: valor },
        }));

    const interruptor = (aviso: AvisoNotificacion, canal: Canal) => {
        const control = (
            <Interruptor
                checked={estado[aviso.id][canal]}
                bloqueado={aviso.obligatorio}
                onChange={(valor) => cambiar(aviso.id, canal, valor)}
                aria-label={`${aviso.aviso} ${textoCanal[canal]}`}
            />
        );

        return aviso.obligatorio ? (
            <span className="inline-flex items-center gap-1.5">
                {control}
                <Lock
                    className="size-3.5 text-gris"
                    strokeWidth={1.8}
                    aria-hidden="true"
                />
            </span>
        ) : (
            control
        );
    };

    return (
        <>
            <Head title="Ajustes" />

            <PageTitle
                icon={Sun}
                title="Ajustes"
                subtitle="Configura las notificaciones, la seguridad y otras preferencias de tu cuenta."
            />

            <section className="card p-5">
                <div className="mb-3.5 flex flex-wrap items-center gap-3 max-md:flex-col max-md:items-stretch">
                    <Bell
                        className="size-6 flex-none text-enlace"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    <div className="flex-[1_1_280px] max-md:flex-none">
                        <h2 className="font-display text-[22px] font-bold">
                            Notificaciones
                        </h2>
                        <p className="mt-0.5 text-sm text-gris">
                            Elige qué avisos deseas recibir y por qué canal.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2 max-md:w-full max-md:[&>*]:flex-[1_1_calc(50%-4px)] max-md:[&>*:last-child:nth-child(odd)]:basis-full">
                        <button
                            type="button"
                            className="btn btn-outline justify-center"
                            onClick={() => setEstado(estadoUniforme(true))}
                        >
                            <Check
                                className="size-[18px]"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            Activar todo
                        </button>
                        <button
                            type="button"
                            className="btn btn-outline justify-center"
                            onClick={() => setEstado(estadoUniforme(false))}
                        >
                            <X
                                className="size-[18px]"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            Desactivar todo
                        </button>
                        <button
                            type="button"
                            className="btn btn-outline justify-center"
                            onClick={() => setEstado(estadoInicial())}
                        >
                            <RotateCcw
                                className="size-[18px]"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            Restablecer predeterminadas
                        </button>
                    </div>
                </div>

                {/* Escritorio: tabla */}
                <div className="overflow-x-auto max-md:hidden">
                    <table className="w-full border-collapse text-sm leading-tight">
                        <thead>
                            <tr className="[&>th]:bg-hielo [&>th]:px-3 [&>th]:py-[11px] [&>th]:text-xs [&>th]:font-semibold [&>th]:whitespace-nowrap [&>th]:text-navy">
                                <th className="rounded-tl-md text-left">
                                    Aviso
                                </th>
                                <th className="text-left">Descripción</th>
                                <th className="w-[164px] text-center">
                                    <span className="inline-flex items-center gap-1.5">
                                        <Bell
                                            className="size-4"
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />
                                        En la plataforma
                                    </span>
                                </th>
                                <th className="w-[164px] rounded-tr-md text-center">
                                    <span className="inline-flex items-center gap-1.5">
                                        <Mail
                                            className="size-4"
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />
                                        Por correo
                                    </span>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {gruposNotificaciones.map((grupo) => (
                                <Fragment key={grupo.id}>
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="border-b border-hielo bg-superficie px-3 py-2.5 font-display font-bold"
                                        >
                                            <span className="inline-flex items-center gap-2">
                                                <Icono
                                                    icono={grupo.icono}
                                                    className="size-[18px] text-enlace"
                                                />
                                                {grupo.titulo}
                                            </span>
                                        </td>
                                    </tr>
                                    {grupo.avisos.map((aviso) => (
                                        <tr
                                            key={aviso.id}
                                            className="[&>td]:border-b [&>td]:border-hielo [&>td]:p-3 [&>td]:align-middle"
                                        >
                                            <td className="w-[32%]">
                                                <span className="inline-flex items-center gap-2.5 font-semibold">
                                                    <Icono
                                                        icono={aviso.icono}
                                                        className="size-[18px] flex-none text-gris"
                                                    />
                                                    {aviso.aviso}
                                                </span>
                                            </td>
                                            <td className="text-[13px] text-gris">
                                                {aviso.descripcion}
                                            </td>
                                            <td className="text-center">
                                                {interruptor(
                                                    aviso,
                                                    'plataforma',
                                                )}
                                            </td>
                                            <td className="text-center">
                                                {interruptor(aviso, 'correo')}
                                            </td>
                                        </tr>
                                    ))}
                                </Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Móvil: tarjetas */}
                <div className="md:hidden">
                    {gruposNotificaciones.map((grupo) => (
                        <Fragment key={grupo.id}>
                            <div className="mt-2 flex items-center gap-2 rounded-[8px] bg-superficie px-3 py-2.5 font-display font-bold first:mt-0">
                                <Icono
                                    icono={grupo.icono}
                                    className="size-[18px] text-enlace"
                                />
                                {grupo.titulo}
                            </div>
                            {grupo.avisos.map((aviso) => (
                                <div
                                    key={aviso.id}
                                    className="border-b border-borde px-1 py-3 text-sm"
                                >
                                    <p className="flex items-center gap-2.5 pb-1.5 text-[15px] font-semibold">
                                        <Icono
                                            icono={aviso.icono}
                                            className="size-[18px] flex-none text-gris"
                                        />
                                        {aviso.aviso}
                                    </p>
                                    <p className="pb-1.5 text-[13px] text-gris">
                                        {aviso.descripcion}
                                    </p>
                                    <div className="flex items-center justify-between gap-3 py-1">
                                        <span className="text-[13px] text-gris">
                                            En la plataforma
                                        </span>
                                        {interruptor(aviso, 'plataforma')}
                                    </div>
                                    <div className="flex items-center justify-between gap-3 py-1">
                                        <span className="text-[13px] text-gris">
                                            Por correo
                                        </span>
                                        {interruptor(aviso, 'correo')}
                                    </div>
                                </div>
                            ))}
                        </Fragment>
                    ))}
                </div>

                <p className="mt-2.5 flex items-center gap-1.5 text-[13px] text-gris">
                    <Lock
                        className="size-3.5 flex-none"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    Los avisos con candado son obligatorios y no se pueden
                    desactivar.
                </p>
            </section>

            <section className="card p-5">
                <div className="mb-1.5 flex items-center gap-3">
                    <ShieldCheck
                        className="size-6 flex-none text-enlace"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    <div>
                        <h2 className="font-display text-[22px] font-bold">
                            Seguridad
                        </h2>
                        <p className="mt-0.5 text-sm text-gris">
                            Gestiona el acceso y la protección de tu cuenta.
                        </p>
                    </div>
                </div>
                <OpcionSeguridad
                    href={security.edit()}
                    icon={Lock}
                    titulo="Cambiar contraseña"
                    texto="Actualiza la contraseña de tu cuenta."
                />
                {/* TODO(fase-2): enlazar a la configuración de 2FA */}
                <OpcionSeguridad
                    href="#"
                    icon={ShieldCheck}
                    titulo="Verificación en dos pasos (2FA)"
                    texto="Añade una capa adicional de seguridad a tu cuenta."
                    extra={
                        <StatusBadge tone="neu">{estadoDosPasos}</StatusBadge>
                    }
                />
                {/* TODO(fase-2): enlazar a dispositivos y sesiones */}
                <OpcionSeguridad
                    href="#"
                    icon={MonitorSmartphone}
                    titulo="Dispositivos y sesiones"
                    texto="Administra los dispositivos en los que iniciaste sesión."
                />
            </section>
        </>
    );
}
