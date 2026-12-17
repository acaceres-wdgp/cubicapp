import type { ImgHTMLAttributes } from 'react';

interface AppLogoIconProps extends ImgHTMLAttributes<HTMLImageElement> {
    variant?: 'color' | 'dark' | 'navy';
}

export default function AppLogoIcon({ variant = 'color', className, ...props }: AppLogoIconProps) {
    const src =
        variant === 'dark'
            ? '/brand/cubicapp-simbolo-fondo-oscuro.svg'
            : variant === 'navy'
              ? '/brand/cubicapp-simbolo-navy.svg'
              : '/brand/cubicapp-simbolo-color.svg';

    return <img src={src} alt="CubicApp" className={className} {...props} />;
}
