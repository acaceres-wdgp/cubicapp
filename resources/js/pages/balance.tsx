import { Head, Link } from '@inertiajs/react';
import {
    ChevronDown,
    CircleMinus,
    CirclePlus,
    Database,
    ShoppingCart,
} from 'lucide-react';
import { PageTitle } from '@/components/cubicapp/page-title';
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
import { carrito } from '@/routes';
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

export default function Balance() {
    return (
        <>
            <Head title="Balance" />

            <PageTitle
                icon={Database}
                title="Balance"
                subtitle="Saldo a favor y movimientos de tu cuenta en CubicApp."
                actions={
                    <Link
                        href={carrito()}
                        className="btn btn-orange max-md:basis-full! max-md:justify-start!"
                    >
                        <ShoppingCart
                            className="size-[18px]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                        Usar en el carrito
                    </Link>
                }
            />

            <div className="grid grid-cols-[2fr_1fr_1fr] gap-3.5 max-md:grid-cols-1 max-md:gap-2.5">
                <div className="card border-navy bg-navy p-[22px] text-white max-md:p-3.5">
                    <p className="text-claro-sobre-navy">Balance disponible</p>
                    <p className="num mt-1.5 mb-1 font-display text-[34px] font-bold">
                        {resumenBalance.disponible}
                    </p>
                    <p className="text-[13px] text-claro-sobre-navy">
                        Se aplica al activar o renovar cualquier proyecto.
                    </p>
                </div>
                <div className="card p-[22px] max-md:p-3.5">
                    <CirclePlus
                        className="size-6 text-exito"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    <p className="mt-2 text-gris">Saldo generado</p>
                    <p className="num mt-1 text-2xl font-semibold">
                        {resumenBalance.generado}
                    </p>
                </div>
                <div className="card p-[22px] max-md:p-3.5">
                    <CircleMinus
                        className="size-6 text-error"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    <p className="mt-2 text-gris">Saldo utilizado</p>
                    <p className="num mt-1 text-2xl font-semibold">
                        {resumenBalance.utilizado}
                    </p>
                </div>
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
                />
                <p className="mt-3 text-[13px] text-gris">
                    Mostrando 1–{movimientosBalance.length} de{' '}
                    {totalMovimientos} movimientos · Datos de ejemplo
                </p>
            </section>
        </>
    );
}
