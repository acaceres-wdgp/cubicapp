import { Head } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import {
    ArrowUpDown,
    CalendarDays,
    ChevronDown,
    CircleCheck,
    Clock,
    CreditCard,
    FileText,
    Layers,
    Search,
    ShoppingCart,
    Tag,
    Undo2,
} from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { Pagination } from '@/components/cubicapp/pagination';
import { ResponsiveTable } from '@/components/cubicapp/responsive-table';
import type { Column } from '@/components/cubicapp/responsive-table';
import {
    compras,
    filtrosCompras,
    paginasCompras,
    resumenCompras,
    totalCompras,
} from '@/data/demo';
import type { Compra, EstadoCompra, MarcaPago } from '@/data/demo';
import { cn } from '@/lib/utils';

const estados: Record<
    EstadoCompra,
    { etiqueta: string; clase: string; icono: LucideIcon }
> = {
    pagado: { etiqueta: 'Pagado', clase: 'st-ok', icono: CircleCheck },
    pendiente: { etiqueta: 'Pendiente', clase: 'st-rev', icono: Clock },
    reembolsado: { etiqueta: 'Reembolsado', clase: 'st-info', icono: Undo2 },
};

function Ordenable({ children }: { children: ReactNode }) {
    return (
        <span className="inline-flex items-center gap-1">
            {children}
            {/* TODO(fase-2): ordenar la tabla */}
            <ArrowUpDown
                className="size-[13px] text-gris"
                strokeWidth={2}
                aria-hidden="true"
            />
        </span>
    );
}

function LogoPago({ marca }: { marca: MarcaPago }) {
    const base =
        'inline-flex h-6 w-[38px] flex-none items-center justify-center rounded-[4px]';

    if (marca === 'visa') {
        return (
            <span
                className={cn(
                    base,
                    'bg-[#1A1F71] text-[11px] font-extrabold tracking-[.02em] text-white italic',
                )}
            >
                VISA
            </span>
        );
    }

    if (marca === 'mastercard') {
        return (
            <span
                aria-label="Mastercard"
                role="img"
                className={cn(base, 'border border-borde bg-white')}
            >
                <svg
                    width="26"
                    height="16"
                    viewBox="0 0 26 16"
                    aria-hidden="true"
                >
                    <circle cx="9" cy="8" r="7" fill="#EB001B" />
                    <circle
                        cx="17"
                        cy="8"
                        r="7"
                        fill="#F79E1B"
                        fillOpacity=".9"
                    />
                </svg>
            </span>
        );
    }

    return (
        <span className={cn(base, 'bg-hielo')}>
            <CreditCard
                className="size-[18px] text-enlace"
                strokeWidth={1.8}
                aria-hidden="true"
            />
        </span>
    );
}

const columnas: Column<Compra>[] = [
    {
        key: 'fecha',
        header: <Ordenable>Fecha</Ordenable>,
        mobileLabel: 'Fecha',
        render: (c) => <span className="num whitespace-nowrap">{c.fecha}</span>,
    },
    {
        key: 'orden',
        header: <Ordenable>Orden / ID</Ordenable>,
        mobileLabel: 'Orden / ID',
        className: 'num whitespace-nowrap font-semibold',
        render: (c) => <span className="font-semibold">{c.orden}</span>,
    },
    {
        key: 'detalle',
        header: 'Detalle / Proyectos',
        render: (c) => (
            // TODO(fase-2): abrir el detalle de la compra
            <a
                href="#"
                className="text-enlace underline hover:text-enlace-hover"
            >
                {c.detalle}
            </a>
        ),
    },
    {
        key: 'metodo',
        header: 'Método / Plazo',
        className: 'whitespace-nowrap',
        render: (c) => (
            <span className="inline-flex items-center gap-2">
                <LogoPago marca={c.marca} />
                <span>
                    <span className="block text-[13px]">{c.metodo}</span>
                    <span className="text-xs text-gris">{c.plazo}</span>
                </span>
            </span>
        ),
    },
    {
        key: 'total',
        header: <Ordenable>Total (USD)</Ordenable>,
        mobileLabel: 'Total (USD)',
        align: 'right',
        render: (c) => <span className="font-semibold">{c.total}</span>,
    },
    {
        key: 'estado',
        header: 'Estado',
        render: (c) => {
            const estado = estados[c.estado];
            const Icono = estado.icono;

            return (
                <span className={cn('st gap-[5px]', estado.clase)}>
                    <Icono
                        className="size-3.5"
                        strokeWidth={2}
                        aria-hidden="true"
                    />
                    {estado.etiqueta}
                </span>
            );
        },
    },
    {
        key: 'comprobante',
        header: 'Comprobante',
        className: 'whitespace-nowrap',
        render: (c) => (
            // TODO(fase-2): descargar el comprobante en PDF
            <a
                href="#"
                aria-label={`Descargar comprobante ${c.orden} en PDF`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-enlace underline hover:text-enlace-hover"
            >
                <FileText
                    className="size-[18px] text-error"
                    strokeWidth={1.8}
                    aria-hidden="true"
                />
                Descargar
            </a>
        ),
    },
];

function Indicador({
    icono: Icono,
    etiqueta,
    children,
    className,
    iconoClase,
}: {
    icono: LucideIcon;
    etiqueta: string;
    children: ReactNode;
    className: string;
    iconoClase: string;
}) {
    return (
        <div
            className={cn(
                'card flex items-center gap-3.5 p-5 max-md:p-3.5',
                className,
            )}
        >
            <Icono
                className={cn('size-8 flex-none', iconoClase)}
                strokeWidth={1.7}
                aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
                <p className="font-semibold">{etiqueta}</p>
                <p className="num mt-1 text-[26px] font-bold">{children}</p>
            </div>
        </div>
    );
}

function Filtro({
    etiqueta,
    valor,
    icono: Icono,
    className,
}: {
    etiqueta: string;
    valor: string;
    icono?: LucideIcon;
    className?: string;
}) {
    return (
        <div className="flex items-center gap-2 text-sm">
            <span>{etiqueta}</span>
            {/* TODO(fase-2): filtrar compras */}
            <button
                type="button"
                className={cn(
                    'fld flex cursor-pointer items-center gap-2.5',
                    className,
                )}
                aria-label={`${etiqueta}: ${valor}`}
            >
                {Icono && (
                    <Icono
                        className="size-[18px] text-enlace"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                )}
                {valor}
                <ChevronDown
                    className="size-4"
                    strokeWidth={2}
                    aria-hidden="true"
                />
            </button>
        </div>
    );
}

export default function FacturacionHistorial() {
    const [pagina, setPagina] = useState(1);

    return (
        <>
            <Head title="Facturación · Historial de compras" />

            <div className="grid grid-cols-3 gap-3.5 max-md:grid-cols-1 max-md:gap-2.5">
                <Indicador
                    icono={ShoppingCart}
                    etiqueta="Total comprado (USD)"
                    className="border-[#C9DBF2] bg-hielo"
                    iconoClase="text-enlace"
                >
                    {resumenCompras.totalComprado}
                </Indicador>
                <Indicador
                    icono={Layers}
                    etiqueta="Compras completadas"
                    className="border-[#BFE3C9] bg-exito-fondo"
                    iconoClase="text-exito"
                >
                    {resumenCompras.comprasCompletadas}
                </Indicador>
                <Indicador
                    icono={Tag}
                    etiqueta="Ahorro acumulado por plazo"
                    className="border-[#F7D3A3] bg-naranja-fondo"
                    iconoClase="text-naranja-texto"
                >
                    {resumenCompras.ahorroAcumulado}{' '}
                    <span className="st bg-white align-middle text-naranja-texto">
                        {resumenCompras.ahorroPorcentaje}
                    </span>
                </Indicador>
            </div>

            <section className="card p-5">
                <div className="mb-3.5 flex flex-wrap items-center gap-3 max-md:flex-col max-md:items-stretch">
                    <Filtro
                        etiqueta="Período"
                        valor={filtrosCompras.periodo}
                        icono={CalendarDays}
                    />
                    <Filtro
                        etiqueta="Estado"
                        valor={filtrosCompras.estado}
                        className="min-w-[140px] justify-between"
                    />
                    <div className="relative flex-[1_1_280px] max-md:flex-none">
                        <Search
                            className="pointer-events-none absolute top-3 left-3 size-[18px] text-gris"
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                        {/* TODO(fase-2): buscar compras */}
                        <input
                            type="search"
                            className="fld w-full pl-10"
                            placeholder="Buscar por orden, ID o proyecto..."
                            aria-label="Buscar compras"
                        />
                    </div>
                </div>

                <ResponsiveTable
                    columns={columnas}
                    rows={compras}
                    rowKey={(c) => c.id}
                    minWidth={980}
                />

                {/* TODO(fase-2): cargar la página seleccionada */}
                <Pagination
                    summary={`Mostrando 1–${compras.length} de ${totalCompras} compras · Datos de ejemplo`}
                    pages={paginasCompras}
                    current={pagina}
                    onChange={setPagina}
                />
            </section>
        </>
    );
}
