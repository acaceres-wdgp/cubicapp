interface SectionEyebrowProps {
    children: React.ReactNode;
}

export function SectionEyebrow({ children }: SectionEyebrowProps) {
    return (
        <p className="mb-2 text-[13px] font-semibold tracking-[0.4px] text-naranja-texto uppercase">
            {children}
        </p>
    );
}
