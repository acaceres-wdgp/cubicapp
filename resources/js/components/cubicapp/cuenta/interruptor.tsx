import { cn } from '@/lib/utils';

interface InterruptorProps {
    checked: boolean;
    onChange?: (checked: boolean) => void;
    /** Obligatorio: queda encendido y bloqueado. */
    bloqueado?: boolean;
    'aria-label': string;
}

/** Interruptor de 40 × 22 px (`.sw` del diseño). */
export function Interruptor({
    checked,
    onChange,
    bloqueado = false,
    'aria-label': ariaLabel,
}: InterruptorProps) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            aria-disabled={bloqueado || undefined}
            aria-label={ariaLabel}
            onClick={() => !bloqueado && onChange?.(!checked)}
            className={cn(
                'relative inline-block h-[22px] w-10 flex-none rounded-full p-0 transition-colors focus-visible:ring-2 focus-visible:ring-enlace/40 focus-visible:outline-none',
                bloqueado
                    ? 'cursor-not-allowed bg-deshabilitado'
                    : checked
                      ? 'cursor-pointer bg-enlace'
                      : 'cursor-pointer bg-interruptor-off',
            )}
        >
            <span
                className={cn(
                    'absolute top-[3px] size-4 rounded-full bg-white transition-[left]',
                    checked ? 'left-[21px]' : 'left-[3px]',
                )}
            />
        </button>
    );
}
