import { Head } from '@inertiajs/react';
import {
    CalendarDays,
    CircleCheck,
    CreditCard,
    Gift,
    Info,
    ShoppingCart,
    Tag,
    Trash2,
    X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageTitle } from '@/components/cubicapp/page-title';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { ahorroPorPeriodo, itemsCarrito, periodos } from '@/data/demo';
import type { ItemCarrito } from '@/data/demo';
import { cn } from '@/lib/utils';

const MESES = [
    'ene',
    'feb',
    'mar',
    'abr',
    'may',
    'jun',
    'jul',
    'ago',
    'sep',
    'oct',
    'nov',
    'dic',
];

const usd = (monto: number) =>
    `USD ${monto.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const redondear = (monto: number) => Math.round(monto * 100) / 100;

function parseFecha(iso: string) {
    const [anio, mes, dia] = iso.split('-').map(Number);

    return { anio, mes: mes - 1, dia };
}

function formatoFecha({
    anio,
    mes,
    dia,
}: {
    anio: number;
    mes: number;
    dia: number;
}) {
    return `${String(dia).padStart(2, '0')} ${MESES[mes]} ${anio}`;
}

const diasDelMes = (anio: number, mes: number) =>
    new Date(Date.UTC(anio, mes + 1, 0)).getUTCDate();

/** Suma meses a la fecha de vencimiento; si vence a fin de mes, el nuevo vencimiento también es fin de mes. */
function nuevoVencimiento(iso: string, meses: number) {
    const { anio, mes, dia } = parseFecha(iso);
    const total = mes + meses;
    const nuevoAnio = anio + Math.floor(total / 12);
    const nuevoMes = total % 12;
    const ultimo = diasDelMes(nuevoAnio, nuevoMes);
    const finDeMes = dia === diasDelMes(anio, mes);

    return formatoFecha({
        anio: nuevoAnio,
        mes: nuevoMes,
        dia: finDeMes ? ultimo : Math.min(dia, ultimo),
    });
}

interface Linea extends ItemCarrito {
    descuento: number;
    sinDescuento: number;
    ahorro: number;
    subtotal: number;
    nuevoVence: string;
}

function calcularLinea(item: ItemCarrito): Linea {
    const descuento =
        periodos.find((p) => p.meses === item.meses)?.descuento ?? 0;
    const sinDescuento = redondear(item.tarifaMensual * item.meses);
    const ahorro = redondear((sinDescuento * descuento) / 100);

    return {
        ...item,
        descuento,
        sinDescuento,
        ahorro,
        subtotal: redondear(sinDescuento - ahorro),
        nuevoVence: nuevoVencimiento(item.vence, item.meses),
    };
}

function SelectorPeriodo({
    item,
    onChange,
    className,
}: {
    item: ItemCarrito;
    onChange: (meses: number) => void;
    className?: string;
}) {
    return (
        <Select
            value={String(item.meses)}
            onValueChange={(valor) => onChange(Number(valor))}
        >
            <SelectTrigger
                aria-label={`Período de ${item.proyecto}`}
                className={cn(
                    'min-h-[42px] cursor-pointer rounded-md border-borde bg-white px-3 text-sm whitespace-normal text-navy shadow-none hover:border-enlace data-[size=default]:h-auto *:data-[slot=select-value]:line-clamp-none [&_svg:not([class*=text-])]:text-navy [&>svg]:opacity-100',
                    className,
                )}
            >
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                {periodos.map((periodo) => (
                    <SelectItem
                        key={periodo.meses}
                        value={String(periodo.meses)}
                    >
                        {periodo.etiqueta}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}

function BotonQuitar({
    proyecto,
    onClick,
}: {
    proyecto: string;
    onClick: () => void;
}) {
    return (
        <button
            type="button"
            className="icon-btn"
            aria-label={`Quitar ${proyecto} del carrito`}
            onClick={onClick}
        >
            <Trash2
                className="size-4 text-error"
                strokeWidth={1.8}
                aria-hidden="true"
            />
        </button>
    );
}

const casilla = 'size-[18px] cursor-pointer accent-enlace';

export default function Carrito() {
    const [items, setItems] = useState<ItemCarrito[]>(itemsCarrito);
    const [seleccion, setSeleccion] = useState<Set<string>>(
        () => new Set(itemsCarrito.map((i) => i.id)),
    );
    const [quitado, setQuitado] = useState<{
        item: ItemCarrito;
        indice: number;
        seleccionado: boolean;
    } | null>(null);

    const lineas = useMemo(() => items.map(calcularLinea), [items]);
    const seleccionadas = lineas.filter((l) => seleccion.has(l.id));
    const sinDescuento = redondear(
        seleccionadas.reduce((suma, l) => suma + l.sinDescuento, 0),
    );
    const ahorro = redondear(
        seleccionadas.reduce((suma, l) => suma + l.ahorro, 0),
    );
    const total = redondear(sinDescuento - ahorro);
    const todos = items.length > 0 && items.every((i) => seleccion.has(i.id));

    const cambiarPeriodo = (id: string, meses: number) =>
        setItems((actual) =>
            actual.map((i) => (i.id === id ? { ...i, meses } : i)),
        );

    const alternar = (id: string) =>
        setSeleccion((actual) => {
            const nueva = new Set(actual);

            if (nueva.has(id)) {
                nueva.delete(id);
            } else {
                nueva.add(id);
            }

            return nueva;
        });

    const quitar = (id: string) => {
        const indice = items.findIndex((i) => i.id === id);

        if (indice === -1) {
            return;
        }

        setQuitado({
            item: items[indice],
            indice,
            seleccionado: seleccion.has(id),
        });
        setItems((actual) => actual.filter((i) => i.id !== id));
    };

    const deshacer = () => {
        if (!quitado) {
            return;
        }

        setItems((actual) => [
            ...actual.slice(0, quitado.indice),
            quitado.item,
            ...actual.slice(quitado.indice),
        ]);

        if (quitado.seleccionado) {
            setSeleccion((actual) => new Set(actual).add(quitado.item.id));
        }

        setQuitado(null);
    };

    return (
        <>
            <Head title="Carrito de compras" />

            <PageTitle
                icon={ShoppingCart}
                title="Carrito de compras"
                subtitle="Activa o renueva la suscripción de tus proyectos."
            />

            <div className="flex items-center gap-2.5 rounded-md bg-info-fondo px-4 py-3 text-sm text-info">
                <Info
                    className="size-[18px] flex-none"
                    strokeWidth={1.8}
                    aria-hidden="true"
                />
                Puedes seleccionar los proyectos que deseas pagar. El total se
                actualiza automáticamente según tu selección y el período de
                suscripción.
            </div>

            <section className="card p-5">
                <h2 className="mb-3.5 font-display text-[22px] font-bold">
                    Proyectos en el carrito ({items.length})
                </h2>

                {/* Escritorio: tabla */}
                <div className="overflow-x-auto max-md:hidden">
                    <table className="w-full min-w-[1080px] border-collapse text-sm">
                        <thead>
                            <tr className="[&>th]:bg-hielo [&>th]:px-3 [&>th]:py-[11px] [&>th]:text-left [&>th]:align-bottom [&>th]:text-xs [&>th]:leading-tight [&>th]:font-semibold [&>th]:text-navy">
                                <th className="w-7 rounded-tl-md">
                                    <input
                                        type="checkbox"
                                        className={casilla}
                                        aria-label="Seleccionar todos"
                                        checked={todos}
                                        onChange={() =>
                                            setSeleccion(
                                                todos
                                                    ? new Set()
                                                    : new Set(
                                                          items.map(
                                                              (i) => i.id,
                                                          ),
                                                      ),
                                            )
                                        }
                                    />
                                </th>
                                <th>Proyecto</th>
                                <th>Período (trimestres)</th>
                                <th className="text-right!">
                                    Tarifa mensual (USD)
                                </th>
                                <th className="text-right!">
                                    Subtotal sin descuento (USD)
                                </th>
                                <th className="text-right!">Descuento</th>
                                <th className="text-right!">
                                    Monto ahorrado (USD)
                                </th>
                                <th className="text-right!">Subtotal (USD)</th>
                                <th>Nueva fecha de vencimiento</th>
                                <th className="rounded-tr-md text-center!">
                                    <span
                                        title="El descuento depende del plazo de suscripción"
                                        className="inline-flex"
                                    >
                                        <Info
                                            className="size-[18px] text-enlace"
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />
                                        <span className="sr-only">
                                            El descuento depende del plazo de
                                            suscripción
                                        </span>
                                    </span>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {lineas.map((linea) => (
                                <tr
                                    key={linea.id}
                                    className="[&>td]:border-b [&>td]:border-hielo [&>td]:p-3 [&>td]:align-middle"
                                >
                                    <td>
                                        <input
                                            type="checkbox"
                                            className={casilla}
                                            aria-label={`Incluir ${linea.proyecto}`}
                                            checked={seleccion.has(linea.id)}
                                            onChange={() => alternar(linea.id)}
                                        />
                                    </td>
                                    <td className="whitespace-nowrap">
                                        <b>{linea.proyecto}</b>
                                        <br />
                                        <span className="num text-[13px] text-gris">
                                            Vence:{' '}
                                            {formatoFecha(
                                                parseFecha(linea.vence),
                                            )}
                                        </span>
                                    </td>
                                    <td>
                                        <SelectorPeriodo
                                            item={linea}
                                            onChange={(meses) =>
                                                cambiarPeriodo(linea.id, meses)
                                            }
                                            className="w-auto gap-2 whitespace-nowrap"
                                        />
                                    </td>
                                    <td className="num text-right whitespace-nowrap">
                                        {usd(linea.tarifaMensual)}
                                    </td>
                                    <td className="num text-right whitespace-nowrap">
                                        {usd(linea.sinDescuento)}
                                    </td>
                                    <td className="text-right">
                                        <span className="st st-ok num">
                                            {linea.descuento} %
                                        </span>
                                    </td>
                                    <td className="num text-right font-semibold whitespace-nowrap text-exito">
                                        {usd(linea.ahorro)}
                                    </td>
                                    <td className="num text-right font-bold whitespace-nowrap">
                                        {usd(linea.subtotal)}
                                    </td>
                                    <td className="num whitespace-nowrap">
                                        <span className="inline-flex items-center gap-1.5">
                                            <CalendarDays
                                                className="size-4 text-gris"
                                                strokeWidth={1.8}
                                                aria-hidden="true"
                                            />
                                            {linea.nuevoVence}
                                        </span>
                                    </td>
                                    <td>
                                        <BotonQuitar
                                            proyecto={linea.proyecto}
                                            onClick={() => quitar(linea.id)}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Móvil: una tarjeta por proyecto */}
                <ul className="md:hidden">
                    {lineas.map((linea) => (
                        <li
                            key={linea.id}
                            className="border-b border-borde px-1 py-3 text-sm [&>div]:flex [&>div]:items-center [&>div]:justify-between [&>div]:gap-3 [&>div]:py-1"
                        >
                            <p className="pb-1.5 text-[15px]">
                                <b>{linea.proyecto}</b>
                                <br />
                                <span className="num text-[13px] text-gris">
                                    Vence:{' '}
                                    {formatoFecha(parseFecha(linea.vence))}
                                </span>
                            </p>
                            <div>
                                <span className="text-[13px] text-gris">
                                    Período (trimestres)
                                </span>
                                <SelectorPeriodo
                                    item={linea}
                                    onChange={(meses) =>
                                        cambiarPeriodo(linea.id, meses)
                                    }
                                />
                            </div>
                            <div>
                                <span className="text-[13px] text-gris">
                                    Tarifa mensual (USD)
                                </span>
                                <span className="num">
                                    {usd(linea.tarifaMensual)}
                                </span>
                            </div>
                            <div>
                                <span className="text-[13px] text-gris">
                                    Subtotal sin descuento (USD)
                                </span>
                                <span className="num">
                                    {usd(linea.sinDescuento)}
                                </span>
                            </div>
                            <div>
                                <span className="text-[13px] text-gris">
                                    Descuento
                                </span>
                                <span className="st st-ok num">
                                    {linea.descuento} %
                                </span>
                            </div>
                            <div className="font-semibold text-exito">
                                <span className="text-[13px] text-navy">
                                    Monto ahorrado (USD)
                                </span>
                                <span className="num">{usd(linea.ahorro)}</span>
                            </div>
                            <div className="font-bold">
                                <span className="text-[13px]">
                                    Subtotal (USD)
                                </span>
                                <span className="num">
                                    {usd(linea.subtotal)}
                                </span>
                            </div>
                            <div>
                                <span className="text-[13px] text-gris">
                                    Nueva fecha de vencimiento
                                </span>
                                <span className="num inline-flex items-center gap-1.5">
                                    <CalendarDays
                                        className="size-4 text-gris"
                                        strokeWidth={1.8}
                                        aria-hidden="true"
                                    />
                                    {linea.nuevoVence}
                                </span>
                            </div>
                            <div className="justify-end!">
                                <BotonQuitar
                                    proyecto={linea.proyecto}
                                    onClick={() => quitar(linea.id)}
                                />
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="mt-3.5 flex flex-wrap items-stretch rounded-[12px] border border-hielo bg-superficie max-md:flex-col">
                    <div className="flex flex-[1.3_1_240px] items-center gap-3 rounded-l-[12px] bg-exito-fondo px-[18px] py-4 font-semibold text-exito max-md:flex-none max-md:rounded-[12px_12px_0_0]">
                        <Tag
                            className="size-[26px] flex-none"
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                        Ahorro aplicado según el plazo de suscripción.
                    </div>
                    <div className="num flex-[1_1_160px] border-l border-borde px-[18px] py-3.5 text-center max-md:flex-none">
                        <p className="text-[13px] font-semibold text-gris">
                            Subtotal sin descuento
                        </p>
                        <p className="mt-1 text-[22px] font-bold">
                            {usd(sinDescuento)}
                        </p>
                    </div>
                    <div className="num flex-[1_1_160px] border-l border-borde px-[18px] py-3.5 text-center max-md:flex-none">
                        <p className="text-[13px] font-semibold text-exito">
                            Ahorro total
                        </p>
                        <p className="mt-1">
                            <span className="inline-block rounded-[8px] bg-exito-fondo px-2.5 py-0.5 text-[22px] font-bold text-exito">
                                {usd(ahorro)}
                            </span>
                        </p>
                    </div>
                    <div className="num flex-[1.2_1_200px] border-l border-borde px-[18px] py-3.5 text-center max-md:flex-none">
                        <p className="text-[15px] font-bold">Total a pagar</p>
                        <p className="mt-0.5 font-display text-[30px] font-bold text-enlace">
                            {usd(total)}
                        </p>
                    </div>
                </div>
            </section>

            <div className="flex flex-wrap items-center gap-5 max-md:flex-col max-md:items-stretch">
                <div className="card flex min-w-0 flex-[3_1_640px] flex-wrap items-center gap-3.5 px-[18px] py-4 max-md:flex-none">
                    <Gift
                        className="size-7 flex-none text-enlace"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    <b className="flex-[0_0_180px] font-display max-md:flex-[1_1_0]">
                        Ahorro por período de suscripción
                    </b>
                    <div className="flex flex-[1_1_360px] flex-wrap">
                        {ahorroPorPeriodo.map((opcion) => (
                            <div
                                key={opcion.titulo}
                                className="flex-[1_1_120px] border-l border-hielo p-1.5 text-center"
                            >
                                <b>{opcion.titulo}</b>
                                <p className="text-[13px] text-gris">
                                    {opcion.meses}
                                </p>
                                <span className="st st-ok mt-1.5">
                                    {opcion.ahorro}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
                {/* TODO(fase-2): iniciar el pago */}
                <a
                    href="#"
                    className="btn btn-orange h-14 flex-[1_1_280px] justify-center text-[17px] max-md:flex-none"
                >
                    <CreditCard
                        className="size-[22px]"
                        strokeWidth={2}
                        aria-hidden="true"
                    />
                    Proceder al pago
                </a>
            </div>

            {quitado && (
                <div
                    role="status"
                    className="flex items-center gap-3 self-end rounded-[12px] bg-navy px-4 py-3 text-white shadow-[0_8px_24px_rgba(11,42,91,.25)] max-md:self-stretch"
                >
                    <CircleCheck
                        className="size-5 flex-none text-[#7FD49B]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    <span className="max-md:flex-1">
                        Proyecto eliminado del carrito.
                    </span>
                    <button
                        type="button"
                        className="cursor-pointer font-semibold text-naranja underline"
                        onClick={deshacer}
                    >
                        Deshacer
                    </button>
                    <button
                        type="button"
                        aria-label="Cerrar aviso"
                        className="flex cursor-pointer"
                        onClick={() => setQuitado(null)}
                    >
                        <X
                            className="size-4 text-claro-sobre-navy"
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                    </button>
                </div>
            )}
        </>
    );
}
