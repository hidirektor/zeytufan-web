"use client";

import { useState } from "react";
import {
  Building2,
  CreditCard,
  MapPin,
  RotateCcw,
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
  SYSOP_STATS,
} from "@/constants";
import { useEduMyBackend } from "@/context/edumy-backend.context";

export function SysopDashboardView({
  onNavigateSection,
}: {
  onNavigateSection?: (section: string) => void;
}) {
  const {
    institutions,
    recentActivities,
    dealers,
    resetDemoBackend,
  } = useEduMyBackend();
  const [dateRange, setDateRange] = useState("Son 30 Gün");

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2e22] tracking-tight">
            Sysop • EduMy & Başarı Atölyesi Genel Merkez Yönetimi
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            46.800+ Öğrenci, 658+ Uzman Eğitmen, 500+ Kurumsal Deneme Sınavı ve
            Türkiye Geneli Bayilik Ağı
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onNavigateSection && (
            <button
              type="button"
              onClick={() => onNavigateSection("sysop-dealers")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0b2e22] text-white text-xs font-bold cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Bayiler & Satış Noktaları ({dealers.length})</span>
            </button>
          )}

          <button
            type="button"
            onClick={resetDemoBackend}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Demo Veritabanını Sıfırla</span>
          </button>

          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="text-xs font-semibold bg-white border border-slate-200/90 rounded-xl px-3.5 py-2 text-[#0b2e22] focus:outline-none"
          >
            <option value="Son 30 Gün">Son 30 Gün</option>
            <option value="Son 90 Gün">Son 90 Gün</option>
            <option value="2025 - 2026 Dönemi">2025 - 2026 Dönemi</option>
          </select>
        </div>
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
          title="Türkiye Geneli Lisans & Kullanıcı Artışı"
          subtitle="Öğrenciler, Bireysel Koçlar ve Başarı Atölyesi Bayilerinin aylık büyüme grafiği"
          className="lg:col-span-7"
        >
          <MultiSeriesGrowthChart months={SYSOP_GROWTH_MONTHS} />
        </WidgetCard>

        <WidgetCard
          title="Kurum & Bayi Dağılımı"
          subtitle="Abone olan kurum ve koçluk merkezi türlerine göre dağılım"
          className="lg:col-span-5"
        >
          <DonutChart
            segments={SYSOP_INSTITUTION_DONUT}
            centerValue={String(309 + institutions.length)}
            centerLabel="Kurum & Bayi"
          />
        </WidgetCard>
      </div>

      {/* Bottom 3 Columns: Son Kayıt Olan Kurumlar, Son İşlemler, Sistem Durumu */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Son Kayıt Olan Kurum & Bayiler"
          subtitle="Yeni kurumsal lisans ve Başarı Atölyesi temsilcilikleri"
          className="lg:col-span-4"
        >
          <div className="space-y-3">
            {institutions.slice(0, 5).map((inst) => (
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
                      {inst.type} • {inst.advisorCount} Koç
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
          title="Canlı Platform Hareketleri"
          subtitle="Kurum, koç, öğrenci ve ön muhasebe işlem akışı"
          className="lg:col-span-4"
        >
          <div className="space-y-3">
            {recentActivities.slice(0, 5).map((act) => (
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
          title="Altyapı, Zoom, SMS & AI Motoru Durumu"
          subtitle="Canlı servis sağlığı"
          className="lg:col-span-4"
        >
          <div className="space-y-2.5">
            {[
              ...SYSOP_HEALTH_STATUS.slice(0, 3),
              {
                id: "hlth-zoom",
                service: "Zoom API & Canlı Görüşme Köprüsü",
                status: "Aktif" as const,
                uptime: "%99.99",
              },
              {
                id: "hlth-ai",
                service: "Yapay Zekâ Kazanım & Plan Motoru",
                status: "Aktif" as const,
                uptime: "%100",
              },
              {
                id: "hlth-sms",
                service: "Başlıklı SMS & Veli Bildirim Servisi",
                status: "Aktif" as const,
                uptime: "%99.97",
              },
            ].map((item) => (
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
