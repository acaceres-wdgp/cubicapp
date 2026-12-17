import AppLogoIcon from '@/components/app-logo-icon';

interface AppLogoProps {
    variant?: 'color' | 'dark';
}

export default function AppLogo({ variant = 'dark' }: AppLogoProps) {
    const src =
        variant === 'dark'
            ? '/brand/cubicapp-horizontal-fondo-oscuro.svg'
            : '/brand/cubicapp-horizontal-color.svg';

    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center">
                <AppLogoIcon variant={variant === 'dark' ? 'dark' : 'color'} className="size-7" />
            </div>
            <div className="ml-1 grid flex-1 text-left">
                <img src={src} alt="CubicApp" className="h-5 w-auto" />
            </div>
        </>
    );
}
