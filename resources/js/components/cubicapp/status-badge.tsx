import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type StatusTone =
    | 'ok'
    | 'rev'
    | 'info'
    | 'err'
    | 'neu'
    | 'orange'
    | 'navy';

const toneClass: Record<StatusTone, string> = {
    ok: 'st-ok',
    rev: 'st-rev',
    info: 'st-info',
    err: 'st-err',
    neu: 'st-neu',
    orange: 'st-orange',
    navy: 'st-navy',
};

interface StatusBadgeProps {
    tone: StatusTone;
    children: ReactNode;
    size?: 'sm' | 'md';
    className?: string;
}

/** Insignia de estado (`.st` en el diseño). `md` es la variante de 28 px junto a títulos. */
export function StatusBadge({
    tone,
    children,
    size = 'sm',
    className,
}: StatusBadgeProps) {
    return (
        <span
            className={cn(
                'st',
                toneClass[tone],
                size === 'md' && 'h-7 text-[13px]',
                className,
            )}
        >
            {children}
        </span>
    );
}
