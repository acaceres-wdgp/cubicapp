import type { DemoCertificationStates } from '@/data/demo';

const R = 62;
const CIRCUMFERENCE = 2 * Math.PI * R;
const GAP = 2;

/** Donut del estado de las certificaciones en curso (SVG en línea). */
export function CertificationDonut({
    data,
}: {
    data: DemoCertificationStates;
}) {
    let offset = 0;
    const segments = data.states.map((s) => {
        const length = (s.percent / 100) * CIRCUMFERENCE;
        const segment = {
            color: s.color,
            dash: Math.max(length - GAP, 0),
            offset,
        };
        offset += length;
        return segment;
    });

    return (
        <svg
            viewBox="0 0 180 180"
            width={180}
            height={180}
            role="img"
            aria-label={`${data.total} certificaciones en curso por estado`}
            className="flex-none"
        >
            {segments.map((s) => (
                <circle
                    key={s.color}
                    cx={90}
                    cy={90}
                    r={R}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={26}
                    strokeDasharray={`${s.dash} ${CIRCUMFERENCE - s.dash}`}
                    strokeDashoffset={-s.offset}
                    transform="rotate(-90 90 90)"
                />
            ))}
            <text
                x={90}
                y={92}
                textAnchor="middle"
                fontFamily="Poppins"
                fontWeight={700}
                fontSize={30}
                fill="#0B2A5B"
            >
                {data.total}
            </text>
            <text
                x={90}
                y={110}
                textAnchor="middle"
                fontFamily="Inter"
                fontSize={11}
                fill="#5B6575"
            >
                certificaciones
            </text>
        </svg>
    );
}
