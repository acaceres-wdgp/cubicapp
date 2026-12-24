import { Head, Link } from '@inertiajs/react';
import { ChevronDown, CircleMinus, CirclePlus } from 'lucide-react';
import { ResponsiveTable } from '@/components/cubicapp/responsive-table';
import type { Column } from '@/components/cubicapp/responsive-table';
import {
    filtrosMovimientos,
    movimientosBalance,
    resumenBalance,
    totalMovimientos,
} from '@/data/demo';
import type { MovimientoBalance } from '@/data/demo';
import { cn } from '@/lib/utils';
import proyectos from '@/routes/proyectos';

const columnas: Column<MovimientoBalance>[] = [
    {
        key: 'fecha',
        header: 'Fecha',
        render: (m) => <span className="num whitespace-nowrap">{m.fecha}</span>,
    },
    {
        key: 'concepto',
        header: 'Concepto',
        render: (m) => {
            const Icono = m.tipo === 'credito' ? CirclePlus : CircleMinus;

            return (
                <span className="inline-flex items-center gap-2.5">
                    <Icono
                        className={cn(
                            'size-5 flex-none',
                            m.tipo === 'credito' ? 'text-exito' : 'text-error',
                        )}
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    {m.concepto}
                </span>
            );
        },
    },
    {
        key: 'proyecto',
        header: 'Proyecto',
        render: (m) => (
            <Link
                href={proyectos.resumen(m.proyectoSlug)}
                className="text-enlace underline hover:text-enlace-hover"
            >
                {m.proyecto}
            </Link>
        ),
    },
    { key: 'meses', header: 'Meses', align: 'right', render: (m) => m.meses },
    {
        key: 'monto',
        header: 'Monto (USD)',
        align: 'right',
        render: (m) => (
            <span
                className={cn(
                    'font-bold',
                    m.tipo === 'credito' ? 'text-exito' : 'text-error',
                )}
            >
                {m.monto}
            </span>
        ),
    },
];

function Filtro({ etiqueta, valor }: { etiqueta: string; valor: string }) {
    return (
        <div className="flex items-center gap-2 text-sm">
            <span>{etiqueta}</span>
            {/* TODO(fase-2): filtrar movimientos */}
            <button
                type="button"
                className="fld flex cursor-pointer items-center gap-2.5"
                aria-label={`${etiqueta}: ${valor}`}
            >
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

function Credito({
    etiqueta,
    valor,
    tipo,
}: {
    etiqueta: string;
    valor: string;
    tipo: 'credito' | 'debito';
}) {
    const Icono = tipo === 'credito' ? CirclePlus : CircleMinus;

    return (
        <div className="card flex items-center gap-3.5 p-[22px] max-md:p-3.5">
            <Icono
                className={cn(
                    'size-[30px] flex-none',
                    tipo === 'credito' ? 'text-exito' : 'text-error',
                )}
                strokeWidth={1.8}
                aria-hidden="true"
            />
            <div>
                <p className="font-semibold">{etiqueta}</p>
                <p className="num mt-1 text-2xl font-bold">{valor}</p>
            </div>
        </div>
    );
}

export default function FacturacionBalance() {
    return (
        <>
            <Head title="Facturación · Balance" />

            <div className="grid grid-cols-[1.3fr_1fr_1fr] gap-3.5 max-md:grid-cols-1 max-md:gap-2.5">
                <div className="card flex flex-col justify-center border-[#BFE3C9] bg-exito-fondo p-[22px] max-md:p-3.5">
                    <p className="font-semibold">Balance disponible</p>
                    <p className="num mt-1.5 mb-1 font-display text-[34px] font-bold">
                        {resumenBalance.disponible}
                    </p>
                    <p className="text-[13px] text-exito">
                        Se aplica al activar o renovar cualquier proyecto.
                    </p>
                </div>
                <Credito
                    etiqueta="Créditos sin usar"
                    valor={resumenBalance.creditosSinUsar}
                    tipo="credito"
                />
                <Credito
                    etiqueta="Créditos utilizados"
                    valor={resumenBalance.creditosUtilizados}
                    tipo="debito"
                />
            </div>

            <section className="card p-5">
                <div className="mb-3.5 flex flex-wrap items-center gap-3 max-md:flex-col max-md:items-start">
                    <h2 className="flex-1 font-display text-[22px] font-bold">
                        Movimientos
                    </h2>
                    <Filtro
                        etiqueta="Período"
                        valor={filtrosMovimientos.periodo}
                    />
                    <Filtro etiqueta="Tipo" valor={filtrosMovimientos.tipo} />
                </div>
                <ResponsiveTable
                    columns={columnas}
                    rows={movimientosBalance}
                    rowKey={(m) => m.id}
                    minWidth={760}
                />
                <p className="mt-3 text-[13px] text-gris">
                    Mostrando 1–{movimientosBalance.length} de{' '}
                    {totalMovimientos} movimientos · Datos de ejemplo
                </p>
            </section>
        </>
    );
}
