import { cn } from '@/lib/utils';

interface BlueprintGridProps {
    variant?: 'dark' | 'light';
    className?: string;
    children: React.ReactNode;
}

export function BlueprintGrid({ variant = 'dark', className, children }: BlueprintGridProps) {
    return (
        <div className={cn(variant === 'dark' ? 'bg-blueprint-dark' : 'bg-blueprint-light', className)}>
            {children}
        </div>
    );
}
