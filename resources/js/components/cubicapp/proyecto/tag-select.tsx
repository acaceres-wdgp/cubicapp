import { Check, ChevronDown, Lock, Plus, X } from 'lucide-react';
import { useState } from 'react';
import type { ProjectTagOption } from '@/data/demo';
import { cn } from '@/lib/utils';

interface TagSelectProps {
    label: string;
    value: string;
    options: ProjectTagOption[];
    defaultOpen?: boolean;
}

/**
 * Desplegable de valor de un parámetro (Etiquetas). Las opciones en uso en otros proyectos aparecen
 * bloqueadas con su motivo. Debe ir dentro de un contenedor `relative`; las demás se pueden borrar. Abrir, cerrar y elegir es solo estado local.
 */
export function TagSelect({
    label,
    value,
    options,
    defaultOpen = false,
}: TagSelectProps) {
    const [open, setOpen] = useState(defaultOpen);
    const [selected, setSelected] = useState(value);
    const listId = `tag-${label.replace(/\s+/g, '-').toLowerCase()}`;

    return (
        // El contenedor posicionado es la celda de la tabla (como en el diseño), así la lista ocupa todo su ancho.
        <>
            <button
                type="button"
                className={cn(
                    'fld flex w-full cursor-pointer items-center justify-between text-left',
                    open && 'border-enlace shadow-[0_0_0_3px_#E6F1FF]',
                )}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={listId}
                aria-label={`${label}: ${selected}`}
                onClick={() => setOpen((current) => !current)}
            >
                {selected}
                <ChevronDown
                    className="size-4 text-navy"
                    strokeWidth={2}
                    aria-hidden="true"
                />
            </button>

            {open && (
                <div
                    id={listId}
                    role="listbox"
                    aria-label={label}
                    className="absolute top-[46px] right-0 left-0 z-10 rounded-[12px] border border-borde bg-white p-1.5 leading-[normal] shadow-[0_8px_24px_rgba(11,42,91,.15)]"
                >
                    {options.map((option) => {
                        const isSelected = option.label === selected;
                        return (
                            <div
                                key={option.label}
                                role="option"
                                aria-selected={isSelected}
                                tabIndex={0}
                                onClick={() => {
                                    setSelected(option.label);
                                    setOpen(false);
                                }}
                                onKeyDown={(event) => {
                                    if (
                                        event.key === 'Enter' ||
                                        event.key === ' '
                                    ) {
                                        event.preventDefault();
                                        setSelected(option.label);
                                        setOpen(false);
                                    }
                                }}
                                className={cn(
                                    'flex cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 py-[9px]',
                                    isSelected
                                        ? 'bg-info-fondo'
                                        : 'hover:bg-superficie',
                                )}
                            >
                                <span className="flex w-[18px] shrink-0">
                                    {isSelected && (
                                        <Check
                                            className="size-4 text-enlace"
                                            strokeWidth={2}
                                            aria-hidden="true"
                                        />
                                    )}
                                </span>
                                <span className="min-w-0 flex-1">
                                    {option.label}
                                </span>
                                {option.lockedReason ? (
                                    <span className="flex shrink-0 items-center gap-1.5 text-[13px] text-gris">
                                        <Lock
                                            className="size-3.5"
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />
                                        {option.lockedReason}
                                    </span>
                                ) : (
                                    // TODO(fase-2): eliminar la opción
                                    <button
                                        type="button"
                                        className={cn(
                                            'icon-btn size-7 border-0',
                                            isSelected
                                                ? 'bg-white'
                                                : 'bg-transparent',
                                        )}
                                        aria-label={`Eliminar opción ${option.label}`}
                                        onClick={(event) =>
                                            event.stopPropagation()
                                        }
                                    >
                                        <X
                                            className="size-3.5 text-error"
                                            strokeWidth={2}
                                            aria-hidden="true"
                                        />
                                    </button>
                                )}
                            </div>
                        );
                    })}
                    {/* TODO(fase-2): agregar una opción nueva */}
                    <button
                        type="button"
                        className="mt-1 flex w-full cursor-pointer items-center gap-1.5 border-t border-hielo px-2.5 pt-2 pb-1 text-sm font-semibold text-enlace"
                    >
                        <Plus
                            className="size-4"
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                        Agregar opción
                    </button>
                </div>
            )}
        </>
    );
}
