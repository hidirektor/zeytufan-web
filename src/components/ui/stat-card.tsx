import type { StatMetric } from "@/types/zeytufan";
import type { ReactNode } from "react";

interface StatCardProps {
  metric: StatMetric;
  icon?: ReactNode;
}

export function StatCard({ metric, icon }: StatCardProps) {
  const badgeColor =
    metric.trendDirection === "up"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200/70"
      : metric.trendDirection === "down"
        ? "bg-amber-50 text-amber-700 border-amber-200/70"
        : "bg-slate-100 text-slate-600 border-slate-200/70";

  return (
    <div className="bg-white rounded-2xl border border-emerald-950/8 p-5 shadow-[0_2px_10px_-4px_rgba(11,46,34,0.05)] flex flex-col justify-between gap-2.5 hover:border-emerald-800/20 transition-colors">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-500">
          {metric.label}
        </span>
        {icon && (
          <span className="w-8 h-8 rounded-lg bg-[#f2f9f6] text-[#165640] flex items-center justify-center">
            {icon}
          </span>
        )}
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#0b2e22]">
          {metric.value}
        </span>
      </div>
      <div className="min-h-[22px] flex items-center">
        {metric.trend ? (
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${badgeColor}`}
          >
            {metric.trend}
          </span>
        ) : metric.subtext ? (
          <span className="text-xs text-slate-500">{metric.subtext}</span>
        ) : null}
      </div>
    </div>
  );
}
