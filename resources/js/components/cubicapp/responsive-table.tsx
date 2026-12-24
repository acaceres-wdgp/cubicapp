import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface Column<T> {
    key: string;
    header: ReactNode;
    /** Texto de la etiqueta en móvil, si `header` no es texto. */
    mobileLabel?: string;
    render: (row: T, index: number) => ReactNode;
    align?: 'left' | 'right' | 'center';
    /** Se oculta en móvil (p. ej. las columnas de días en Certificaciones). */
    hideOnMobile?: boolean;
    /** En móvil ocupa todo el ancho, con la etiqueta encima del valor. */
    mobileFullWidth?: boolean;
    className?: string;
    headerClassName?: string;
}

interface ResponsiveTableProps<T> {
    columns: Column<T>[];
    rows: T[];
    rowKey: (row: T, index: number) => string | number;
    className?: string;
    rowClassName?: (row: T, index: number) => string | undefined;
    /** Ancho mínimo de la tabla en escritorio (el contenedor se desplaza si no cabe). */
    minWidth?: number;
}

const alignClass = {
    left: 'text-left',
    right: 'text-right',
    center: 'text-center',
};

/**
 * Tabla con encabezado hielo en escritorio. En móvil cada fila se vuelve una tarjeta:
 * la primera celda es el título y las demás se muestran como «etiqueta · valor».
 */
export function ResponsiveTable<T>({
    columns,
    rows,
    rowKey,
    className,
    rowClassName,
    minWidth,
}: ResponsiveTableProps<T>) {
    const [first, ...rest] = columns;
    const labelOf = (column: Column<T>) =>
        column.mobileLabel ??
        (typeof column.header === 'string' ? column.header : '');

    return (
        <div className={className}>
            <div className="overflow-x-auto max-md:hidden">
                <table
                    className="w-full border-collapse text-sm"
                    style={minWidth ? { minWidth } : undefined}
                >
                    <thead>
                        <tr>
                            {columns.map((column) => (
                                <th
                                    key={column.key}
                                    scope="col"
                                    className={cn(
                                        'bg-hielo px-3 py-[11px] text-xs font-semibold whitespace-nowrap text-navy first:rounded-tl-md last:rounded-tr-md',
                                        alignClass[column.align ?? 'left'],
                                        column.headerClassName,
                                    )}
                                >
                                    {column.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, index) => (
                            <tr
                                key={rowKey(row, index)}
                                className={rowClassName?.(row, index)}
                            >
                                {columns.map((column) => (
                                    <td
                                        key={column.key}
                                        className={cn(
                                            'border-b border-hielo p-3 align-middle',
                                            alignClass[column.align ?? 'left'],
                                            column.align === 'right' &&
                                                'num whitespace-nowrap',
                                            column.className,
                                        )}
                                    >
                                        {column.render(row, index)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <ul className="leading-[normal] md:hidden">
                {rows.map((row, index) => (
                    <li
                        key={rowKey(row, index)}
                        className={cn(
                            'border-b border-borde px-1 py-3 last:border-b-0',
                            rowClassName?.(row, index),
                        )}
                    >
                        <div className="pb-1.5 text-[15px] [overflow-wrap:anywhere]">
                            {first.render(row, index)}
                        </div>
                        {rest
                            .filter((column) => !column.hideOnMobile)
                            .map((column) =>
                                column.mobileFullWidth ? (
                                    <div
                                        key={column.key}
                                        className="py-1 text-sm"
                                    >
                                        {labelOf(column) && (
                                            <span className="mb-1 block text-[13px] text-gris">
                                                {labelOf(column)}
                                            </span>
                                        )}
                                        <div className="[overflow-wrap:anywhere]">
                                            {column.render(row, index)}
                                        </div>
                                    </div>
                                ) : (
                                    <div
                                        key={column.key}
                                        className="flex items-center justify-between gap-3 py-1 text-sm"
                                    >
                                        <span className="max-w-[48%] flex-none text-left text-[13px] text-gris">
                                            {labelOf(column)}
                                        </span>
                                        <span className="num min-w-0 text-right [overflow-wrap:anywhere]">
                                            {column.render(row, index)}
                                        </span>
                                    </div>
                                ),
                            )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
