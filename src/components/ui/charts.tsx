import type { DonutSegment } from "@/types/zeytufan";

interface DonutChartProps {
  segments: DonutSegment[];
  centerValue: string;
  centerLabel: string;
}

export function DonutChart({
  segments,
  centerValue,
  centerLabel,
}: DonutChartProps) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const computedSegments = segments.map((seg, idx) => {
    const priorPercent = segments
      .slice(0, idx)
      .reduce((acc, item) => acc + item.percentage, 0);
    return {
      ...seg,
      strokeDasharray: `${(seg.percentage / 100) * circumference} ${circumference}`,
      strokeDashoffset: -(priorPercent / 100) * circumference,
    };
  });

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
      <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="transparent"
            stroke="#f1f5f3"
            strokeWidth="18"
          />
          {computedSegments.map((seg) => (
            <circle
              key={seg.label}
              cx="70"
              cy="70"
              r={radius}
              fill="transparent"
              stroke={seg.color}
              strokeWidth="18"
              strokeDasharray={seg.strokeDasharray}
              strokeDashoffset={seg.strokeDashoffset}
              strokeLinecap="butt"
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xl font-bold text-[#0b2e22] leading-none">
            {centerValue}
          </span>
          <span className="text-[11px] text-slate-500 mt-1">{centerLabel}</span>
        </div>
      </div>

      <div className="flex-1 w-full space-y-2.5">
        {segments.map((seg) => (
          <div
            key={seg.label}
            className="flex items-center justify-between text-xs"
          >
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: seg.color }}
              />
              <span className="text-slate-600 font-medium">{seg.label}</span>
            </div>
            <span className="font-semibold text-[#0b2e22]">
              %{seg.percentage}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface BarChartProps {
  data: { label: string; value: number }[];
}

export function BarChart({ data }: BarChartProps) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="pt-2">
      <div className="h-40 flex items-end justify-between gap-3 px-2 border-b border-slate-100 pb-2">
        {data.map((item, idx) => {
          const heightPercent = Math.round((item.value / maxVal) * 100);
          const isLatest = idx === data.length - 1;
          return (
            <div
              key={item.label}
              className="flex-1 flex flex-col items-center justify-end h-full group"
            >
              <span className="text-[10px] font-semibold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity mb-1">
                {item.value}
              </span>
              <div
                className={`w-full max-w-[28px] rounded-t-md transition-all duration-300 ${
                  isLatest
                    ? "bg-[#0b2e22]"
                    : "bg-[#2d8a67]/75 group-hover:bg-[#165640]"
                }`}
                style={{ height: `${Math.max(heightPercent, 14)}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between gap-3 px-2 pt-2">
        {data.map((item) => (
          <span
            key={item.label}
            className="flex-1 text-center text-[11px] font-medium text-slate-400"
          >
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}

interface SingleLineChartProps {
  data: { label: string; value: number }[];
  minY?: number;
  maxY?: number;
}

export function SmoothLineChart({
  data,
  minY = 2.0,
  maxY = 4.0,
}: SingleLineChartProps) {
  const width = 460;
  const height = 150;
  const padX = 24;
  const padY = 20;

  const points = data.map((d, i) => {
    const x =
      padX + (i / Math.max(data.length - 1, 1)) * (width - padX * 2);
    const normalized = (d.value - minY) / (maxY - minY);
    const y = height - padY - normalized * (height - padY * 2);
    return { x, y, ...d };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath = `M ${points[0].x},${height - padY} L ${points
    .map((p) => `${p.x},${p.y}`)
    .join(" L ")} L ${points[points.length - 1].x},${height - padY} Z`;

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-40 overflow-visible"
      >
        <defs>
          <linearGradient id="emeraldArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1f7a5a" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1f7a5a" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((r) => (
          <line
            key={r}
            x1={padX}
            x2={width - padX}
            y1={padY + r * (height - padY * 2)}
            y2={padY + r * (height - padY * 2)}
            stroke="#f1f5f3"
            strokeDasharray="3 3"
          />
        ))}
        <path d={areaPath} fill="url(#emeraldArea)" />
        <polyline
          fill="none"
          stroke="#165640"
          strokeWidth="2.5"
          points={polyline}
        />
        {points.map((p) => (
          <g key={p.label}>
            <circle
              cx={p.x}
              cy={p.y}
              r="4"
              fill="#ffffff"
              stroke="#0b2e22"
              strokeWidth="2.5"
            />
            <text
              x={p.x}
              y={height - 2}
              textAnchor="middle"
              className="fill-slate-400 text-[10px]"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function MultiSeriesGrowthChart({ months }: { months: string[] }) {
  const width = 520;
  const height = 165;
  const padX = 28;
  const padY = 20;

  const studentSeries = [18, 22, 25, 29, 34, 38, 42, 46, 50];
  const advisorSeries = [8, 10, 12, 14, 17, 19, 21, 23, 25];
  const instSeries = [3, 4, 5, 6, 8, 9, 11, 13, 15];

  const toPoints = (arr: number[]) =>
    arr
      .map((v, i) => {
        const x =
          padX + (i / Math.max(arr.length - 1, 1)) * (width - padX * 2);
        const y = height - padY - (v / 55) * (height - padY * 2);
        return `${x},${y}`;
      })
      .join(" ");

  return (
    <div>
      <div className="flex items-center justify-end gap-4 text-[11px] font-medium text-slate-600 mb-2">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0b2e22]" />
          Öğrenciler
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2fa37c]" />
          Danışmanlar
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#94d8be]" />
          Kurumlar
        </span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-40">
        {[0.2, 0.5, 0.8].map((r) => (
          <line
            key={r}
            x1={padX}
            x2={width - padX}
            y1={padY + r * (height - padY * 2)}
            y2={padY + r * (height - padY * 2)}
            stroke="#f1f5f3"
          />
        ))}
        <polyline
          fill="none"
          stroke="#0b2e22"
          strokeWidth="2.5"
          points={toPoints(studentSeries)}
        />
        <polyline
          fill="none"
          stroke="#2fa37c"
          strokeWidth="2.2"
          points={toPoints(advisorSeries)}
        />
        <polyline
          fill="none"
          stroke="#94d8be"
          strokeWidth="2"
          points={toPoints(instSeries)}
        />
        {months.map((m, i) => {
          const x =
            padX + (i / Math.max(months.length - 1, 1)) * (width - padX * 2);
          return (
            <text
              key={m}
              x={x}
              y={height - 3}
              textAnchor="middle"
              className="fill-slate-400 text-[10px]"
            >
              {m}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
