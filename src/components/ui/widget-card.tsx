import type { ReactNode } from "react";

interface WidgetCardProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function WidgetCard({
  title,
  subtitle,
  action,
  children,
  className = "",
  noPadding = false,
}: WidgetCardProps) {
  return (
    <section
      className={`bg-white rounded-2xl border border-emerald-950/8 shadow-[0_2px_12px_-4px_rgba(11,46,34,0.05)] flex flex-col ${className}`}
    >
      <header className="flex items-center justify-between gap-4 px-5 pt-5 pb-3.5 border-b border-slate-100">
        <div>
          <h3 className="text-[15px] font-semibold text-[#0b2e22] tracking-tight">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </header>
      <div className={noPadding ? "flex-1" : "p-5 flex-1"}>{children}</div>
    </section>
  );
}
