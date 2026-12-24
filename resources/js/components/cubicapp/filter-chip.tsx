import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FilterChipProps {
    label: string;
    onRemove?: () => void;
    className?: string;
}

export function FilterChip({ label, onRemove, className }: FilterChipProps) {
    return (
        <span className={cn('chip', className)}>
            {label}
            {onRemove && (
                <button
                    type="button"
                    onClick={onRemove}
                    aria-label={`Quitar filtro ${label}`}
                    className="inline-flex cursor-pointer text-info"
                >
                    <X className="size-3.5" strokeWidth={2.2} />
                </button>
            )}
        </span>
    );
}
