"use client";

import { useState } from "react";
import {
  Building2,
  CreditCard,
  Server,
  ShieldCheck,
  TrendingUp,
  UserPlus,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { WidgetCard } from "@/components/ui/widget-card";
import { DonutChart, MultiSeriesGrowthChart } from "@/components/ui/charts";
import {
  SYSOP_GROWTH_MONTHS,
  SYSOP_HEALTH_STATUS,
  SYSOP_INSTITUTION_DONUT,
  SYSOP_RECENT_ACTIVITIES,
  SYSOP_RECENT_INSTITUTIONS,
  SYSOP_STATS,
} from "@/constants";

export function SysopDashboardView() {
  const [dateRange, setDateRange] = useState("Son 30 Gün");

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2e22] tracking-tight">
            Sistem Özeti
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Platform genelinde güncel veriler, kurum ve bireysel danışman abonelikleri
          </p>
        </div>

        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="text-xs font-semibold bg-white border border-slate-200/90 rounded-xl px-3.5 py-2 text-[#0b2e22] self-start sm:self-auto focus:outline-none"
        >
          <option value="Son 30 Gün">Son 30 Gün</option>
          <option value="Son 90 Gün">Son 90 Gün</option>
          <option value="2025 - 2026 Dönemi">2025 - 2026 Dönemi</option>
        </select>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {SYSOP_STATS.map((metric) => (
          <StatCard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* Middle Row: Kullanıcı Artışı (Line Chart) & Kurum Dağılımı (Donut) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Kullanıcı Artışı"
          subtitle="Öğrenciler, Bireysel Danışmanlar ve Kurumların aylık büyüme grafiği"
          className="lg:col-span-7"
        >
          <MultiSeriesGrowthChart months={SYSOP_GROWTH_MONTHS} />
        </WidgetCard>

        <WidgetCard
          title="Kurum Dağılımı"
          subtitle="Abone olan kurum türlerine göre dağılım"
          className="lg:col-span-5"
        >
          <DonutChart
            segments={SYSOP_INSTITUTION_DONUT}
            centerValue="312"
            centerLabel="Kurum"
          />
        </WidgetCard>
      </div>

      {/* Bottom 3 Columns: Son Kayıt Olan Kurumlar, Son İşlemler, Sistem Durumu */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Son Kayıt Olan Kurumlar"
          subtitle="Yeni kurumsal paket abonelikleri"
          className="lg:col-span-4"
        >
          <div className="space-y-3">
            {SYSOP_RECENT_INSTITUTIONS.map((inst) => (
              <div
                key={inst.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#f6f8f7] border border-slate-200/60"
              >
                <div className="flex items-center gap-3">
                  {inst.logoUrl ? (
                    <img
                      src={inst.logoUrl}
                      alt={inst.name}
                      className="w-9 h-9 rounded-xl object-cover shrink-0"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-xl bg-[#0b2e22] text-white flex items-center justify-center shrink-0">
                      <Building2 className="w-4 h-4" />
                    </div>
                  )}
                  <div>
                    <p className="text-xs font-bold text-[#0b2e22]">
                      {inst.name}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {inst.type} • {inst.advisorCount} Öğretmen
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block text-[11px] font-bold text-[#165640]">
                    {inst.mrr}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {inst.joinedAgo}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </WidgetCard>

        <WidgetCard
          title="Son İşlemler"
          subtitle="Kurum ve bireysel danışman paket hareketleri"
          className="lg:col-span-4"
        >
          <div className="space-y-3">
            {SYSOP_RECENT_ACTIVITIES.map((act) => (
              <div
                key={act.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#f6f8f7] border border-slate-200/60"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#e6f4ee] text-[#0b2e22] flex items-center justify-center shrink-0">
                    {act.type === "institution" ? (
                      <Building2 className="w-4 h-4" />
                    ) : act.type === "upgrade" ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : act.type === "advisor" ? (
                      <UserPlus className="w-4 h-4" />
                    ) : (
                      <CreditCard className="w-4 h-4" />
                    )}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#0b2e22]">
                      {act.title}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {act.OrganizationOrUser}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 shrink-0">
                  {act.timeAgo}
                </span>
              </div>
            ))}
          </div>
        </WidgetCard>

        <WidgetCard
          title="Sistem Durumu"
          subtitle="Canlı altyapı ve servis sağlığı"
          className="lg:col-span-4"
        >
          <div className="space-y-2.5">
            {SYSOP_HEALTH_STATUS.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#f6f8f7] border border-slate-200/60"
              >
                <div className="flex items-center gap-2.5">
                  <Server className="w-3.5 h-3.5 text-slate-500" />
                  <span className="text-xs font-medium text-[#0b2e22]">
                    {item.service}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400 font-mono">
                    {item.uptime}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <ShieldCheck className="w-3 h-3" />
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </WidgetCard>
      </div>
    </div>
  );
}
