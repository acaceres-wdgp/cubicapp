import type { ReactNode } from 'react';

export interface TableColumn<T> {
    key: string;
    header: string;
    render: (row: T) => ReactNode;
    titleColumn?: boolean;
}

interface ResponsiveTableProps<T> {
    columns: TableColumn<T>[];
    data: T[];
    keyField: keyof T;
}

export function ResponsiveTable<T>({ columns, data, keyField }: ResponsiveTableProps<T>) {
    const titleCol = columns.find((c) => c.titleColumn);
    const detailCols = columns.filter((c) => !c.titleColumn);

    return (
        <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto rounded-lg border border-borde bg-white p-2 md:block">
                <table className="w-full min-w-[640px] border-collapse">
                    <thead>
                        <tr className="bg-hielo">
                            {columns.map((col) => (
                                <th key={col.key} className="border-b border-borde px-3 py-2.5 text-left text-xs font-semibold text-gris-tecnico">
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="tabular-nums">
                        {data.map((row) => (
                            <tr key={String(row[keyField])} className="border-b border-hielo">
                                {columns.map((col) => (
                                    <td key={col.key} className={`px-3 py-3 text-sm ${col.titleColumn ? 'font-semibold' : ''}`}>
                                        {col.render(row)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile cards */}
            <div className="flex flex-col gap-3 md:hidden">
                {data.map((row) => (
                    <div key={String(row[keyField])} className="rounded-lg border border-borde bg-white p-3.5">
                        {titleCol && (
                            <p className="mb-2 text-sm font-semibold">{titleCol.render(row)}</p>
                        )}
                        <div className="tabular-nums flex flex-col gap-1.5">
                            {detailCols.map((col) => (
                                <div key={col.key} className="flex items-center justify-between text-sm">
                                    <span className="text-gris-tecnico">{col.header}</span>
                                    <span>{col.render(row)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
