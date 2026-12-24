import type { DemoCertificationChart } from '@/data/demo';

// Geometría del gráfico (igual que el SVG de design/html/plataforma/03-panel-de-control.html).
const VIEW_W = 720;
const VIEW_H = 256;
const PLOT_LEFT = 64;
const PLOT_RIGHT = 676;
const PLOT_TOP = 24;
const PLOT_BOTTOM = 230;
const BAR_W = 26;
const TICKS = 5;

/** Certificación mensual (barras, eje izquierdo) y acumulada (línea, eje derecho), en SVG en línea. */
export function CertificationChart({ data }: { data: DemoCertificationChart }) {
    const plotH = PLOT_BOTTOM - PLOT_TOP;
    const step = (PLOT_RIGHT - PLOT_LEFT) / data.months.length;
    const yLeft = (v: number) => PLOT_BOTTOM - (v / data.leftMax) * plotH;
    const yRight = (v: number) => PLOT_BOTTOM - (v / data.rightMax) * plotH;

    let running = 0;
    const points = data.months.map((m, i) => {
        running += m.amount;
        return { x: PLOT_LEFT + step * (i + 0.5), y: yRight(running) };
    });

    const ticks = Array.from({ length: TICKS + 1 }, (_, i) => i);
    const first = data.months[0]?.month.toLowerCase();
    const last = data.months[data.months.length - 1]?.month.toLowerCase();

    return (
        <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="block h-auto w-full"
            role="img"
            aria-label={`Certificación mensual en barras y acumulada en línea, ${first} a ${last} de ${data.year}`}
        >
            <g fontFamily="Inter" fontSize="11" fill="#5B6575">
                {ticks.map((i) => {
                    const y = PLOT_BOTTOM - (plotH / TICKS) * i + 4;
                    return (
                        <g key={i}>
                            <text x={PLOT_LEFT - 8} y={y} textAnchor="end">
                                {(data.leftMax / TICKS) * i}M
                            </text>
                            <text x={PLOT_RIGHT + 8} y={y}>
                                {(data.rightMax / TICKS) * i}M
                            </text>
                        </g>
                    );
                })}
                {data.months.map((m, i) => (
                    <text
                        key={m.month}
                        x={PLOT_LEFT + step * (i + 0.5)}
                        y={248}
                        textAnchor="middle"
                    >
                        {m.month}
                    </text>
                ))}
            </g>
            {ticks.map((i) => {
                const y = PLOT_BOTTOM - (plotH / TICKS) * i;
                return (
                    <line
                        key={i}
                        x1={PLOT_LEFT}
                        x2={PLOT_RIGHT}
                        y1={y}
                        y2={y}
                        stroke={i === 0 ? '#D9E0EA' : '#EAF1FA'}
                    />
                );
            })}
            {data.months.map((m, i) => {
                const y = yLeft(m.amount);
                return (
                    <rect
                        key={m.month}
                        x={PLOT_LEFT + step * (i + 0.5) - BAR_W / 2}
                        y={y}
                        width={BAR_W}
                        height={PLOT_BOTTOM - y}
                        rx={4}
                        fill={m.current ? '#FF8A00' : '#0A84FF'}
                    />
                );
            })}
            <polyline
                points={points.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke="#0B2A5B"
                strokeWidth={2.5}
            />
            {points.map((p, i) => (
                <circle
                    key={i}
                    cx={p.x}
                    cy={p.y}
                    r={3.5}
                    fill="#fff"
                    stroke="#0B2A5B"
                    strokeWidth={2}
                />
            ))}
        </svg>
    );
}
