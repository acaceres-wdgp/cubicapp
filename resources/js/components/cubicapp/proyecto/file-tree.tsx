import { ChevronDown, ChevronRight, FileText, Folder } from 'lucide-react';
import { useState } from 'react';
import type { ProjectFolder } from '@/data/demo';
import { cn } from '@/lib/utils';

interface FileTreeProps {
    root: string;
    folders: ProjectFolder[];
    selected: string;
}

/** Árbol de carpetas del expediente. Abrir y cerrar carpetas es solo estado local. */
export function FileTree({ root, folders, selected }: FileTreeProps) {
    const [open, setOpen] = useState<string | null>(selected);

    return (
        <nav
            aria-label="Carpetas del expediente"
            className="min-w-0 flex-[0_1_322px] rounded-[12px] border border-borde p-2.5 text-[15px] leading-[normal] max-md:flex-none"
        >
            <p className="mx-2.5 mt-1 mb-2 text-sm font-bold">{root}</p>
            <ul>
                {folders.map((folder) => {
                    const isOpen = open === folder.name;
                    return (
                        <li key={folder.name}>
                            {/* TODO(fase-2): cargar los documentos de la carpeta */}
                            <button
                                type="button"
                                aria-expanded={isOpen}
                                onClick={() =>
                                    setOpen(isOpen ? null : folder.name)
                                }
                                className={cn(
                                    'flex w-full cursor-pointer items-center gap-2 rounded-[8px] px-2.5 py-2 text-left',
                                    isOpen &&
                                        'bg-info-fondo font-semibold text-info',
                                )}
                            >
                                {isOpen ? (
                                    <ChevronDown
                                        className="size-3.5 text-gris"
                                        strokeWidth={2}
                                        aria-hidden="true"
                                    />
                                ) : (
                                    <ChevronRight
                                        className="size-3.5 text-gris"
                                        strokeWidth={2}
                                        aria-hidden="true"
                                    />
                                )}
                                <Folder
                                    className={cn(
                                        'size-[18px]',
                                        isOpen ? 'text-enlace' : 'text-naranja',
                                    )}
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                                <span className="flex-1">{folder.name}</span>
                                <span className="num font-medium text-gris">
                                    {folder.count}
                                </span>
                            </button>
                            {isOpen && folder.files && (
                                <ul>
                                    {folder.files.map((file) => (
                                        <li
                                            key={file}
                                            className="flex items-center gap-2 py-1.5 pr-2.5 pl-[50px] text-sm"
                                        >
                                            <FileText
                                                className="size-4 text-error"
                                                strokeWidth={1.8}
                                                aria-hidden="true"
                                            />
                                            {file}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
