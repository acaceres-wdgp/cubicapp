import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PaginationProps {
    /** Texto de la izquierda, p. ej. «Mostrando 1–5 de 24 usuarios · Datos de ejemplo». */
    summary: ReactNode;
    pages: number;
    current: number;
    onChange?: (page: number) => void;
}

const buttonClass =
    'inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-[8px] border border-borde bg-white px-2 text-[13px] font-semibold text-navy disabled:cursor-default disabled:opacity-50';

/** Paginación numerada con anterior y siguiente. */
export function Pagination({
    summary,
    pages,
    current,
    onChange,
}: PaginationProps) {
    const go = (page: number) => onChange?.(Math.min(pages, Math.max(1, page)));

    return (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[13px] text-gris">{summary}</p>
            <div className="flex items-center gap-1.5">
                <button
                    type="button"
                    aria-label="Página anterior"
                    className={buttonClass}
                    disabled={current === 1}
                    onClick={() => go(current - 1)}
                >
                    <ChevronLeft className="size-4" strokeWidth={2} />
                </button>
                {Array.from({ length: pages }, (_, index) => index + 1).map(
                    (page) => (
                        <button
                            key={page}
                            type="button"
                            aria-label={`Página ${page}`}
                            aria-current={page === current ? 'page' : undefined}
                            className={cn(
                                'num',
                                buttonClass,
                                page === current &&
                                    'border-navy bg-navy text-white',
                            )}
                            onClick={() => go(page)}
                        >
                            {page}
                        </button>
                    ),
                )}
                <button
                    type="button"
                    aria-label="Página siguiente"
                    className={buttonClass}
                    disabled={current === pages}
                    onClick={() => go(current + 1)}
                >
                    <ChevronRight className="size-4" strokeWidth={2} />
                </button>
            </div>
        </div>
    );
}
