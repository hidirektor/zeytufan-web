"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Building2, UserCheck, GraduationCap, ArrowRight, Sparkles } from "lucide-react";
import { SUBSCRIPTION_PACKAGES } from "@/data/mock-data";
import type { PackageTargetType } from "@/types/zeytufan";

interface PackagingMatrixWidgetProps {
  compact?: boolean;
  activePackageId?: string;
  onSelectPackage?: (pkgId: string) => void;
}

export function PackagingMatrixWidget({
  compact = false,
  activePackageId,
  onSelectPackage,
}: PackagingMatrixWidgetProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [filterTarget, setFilterTarget] = useState<"all" | PackageTargetType>("all");

  const filteredPackages = SUBSCRIPTION_PACKAGES.filter((pkg) =>
    filterTarget === "all" ? true : pkg.target === filterTarget
  );

  return (
    <div className="w-full">
      {/* Architecture Explainer Banner: Advisor vs Institution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="rounded-2xl bg-[#f2f9f6] border border-emerald-900/10 p-5 flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#0b2e22] text-white flex items-center justify-center shrink-0">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#165640]">
              Bireysel Danışman / Öğretmen Modeli
            </div>
            <h4 className="text-base font-bold text-[#0b2e22] mt-0.5">
              Öğretmen Bireysel Hizmet Verebilir & Kendi Öğrencilerini Yönetir
            </h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Herhangi bir kuruma bağlı olmadan bağımsız çalışan öğretmen ve eğitim koçları kendi
              paketini seçer, davet linkiyle öğrencilerini doğrudan ekler ve birebir takip eder.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#0b2e22] text-white p-5 flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center justify-center shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              Kurumsal Çoklu Yönetim Modeli
            </div>
            <h4 className="text-base font-bold text-white mt-0.5">
              Kurum Kendi Öğretmenlerini ve Öğrencilerini Ekler & Eşleştirir
            </h4>
            <p className="text-xs text-emerald-100/80 mt-1 leading-relaxed">
              Okullar, üniversiteler ve akademiler kendi öğretmen/danışman kadrosunu sisteme ekler,
              bölüm bazlı öğrencileri danışmanlara atar ve tüm kurumu merkezi olarak izler.
            </p>
          </div>
        </div>
      </div>

      {/* Controls Bar: Filter + Monthly/Yearly Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
        <div className="inline-flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200/80">
          {[
            { id: "all", label: "Tüm Paketler" },
            { id: "advisor", label: "Bireysel Danışman (Öğretmen)" },
            { id: "institution", label: "Kurum & Okul" },
            { id: "student", label: "Öğrenci" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterTarget(tab.id as "all" | PackageTargetType)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterTarget === tab.id
                  ? "bg-[#0b2e22] text-white shadow-xs"
                  : "text-slate-600 hover:text-[#0b2e22]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <span
            className={`text-xs font-medium ${
              billingCycle === "monthly" ? "text-[#0b2e22] font-semibold" : "text-slate-500"
            }`}
          >
            Aylık
          </span>
          <button
            type="button"
            onClick={() =>
              setBillingCycle((prev) => (prev === "monthly" ? "yearly" : "monthly"))
            }
            className="w-12 h-6 rounded-full bg-[#0b2e22] p-1 flex items-center transition-all cursor-pointer"
            aria-label="Fatura dönemi değiştir"
          >
            <span
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                billingCycle === "yearly" ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
          <span
            className={`text-xs font-medium ${
              billingCycle === "yearly" ? "text-[#0b2e22] font-semibold" : "text-slate-500"
            }`}
          >
            Yıllık
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">
            %20 Tasarruf
          </span>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div
        className={`grid grid-cols-1 md:grid-cols-2 ${
          filteredPackages.length >= 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"
        } gap-5`}
      >
        {filteredPackages.map((pkg) => {
          const isSelected = activePackageId === pkg.id;
          const displayPrice =
            billingCycle === "yearly" ? pkg.yearlyPrice : pkg.monthlyPrice;

          return (
            <div
              key={pkg.id}
              className={`relative rounded-2xl bg-white p-6 flex flex-col justify-between transition-all ${
                pkg.highlighted || isSelected
                  ? "border-2 border-[#0b2e22] shadow-[0_12px_32px_-12px_rgba(11,46,34,0.18)]"
                  : "border border-slate-200/90 hover:border-emerald-800/40"
              }`}
            >
              {pkg.badge && (
                <span className="absolute -top-3 left-5 inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[11px] font-semibold bg-[#165640] text-white shadow-xs">
                  <Sparkles className="w-3 h-3" />
                  {pkg.badge}
                </span>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-[#0b2e22]">{pkg.name}</h3>
                  <span className="w-8 h-8 rounded-lg bg-[#f2f9f6] text-[#165640] flex items-center justify-center">
                    {pkg.target === "student" ? (
                      <GraduationCap className="w-4 h-4" />
                    ) : pkg.target === "advisor" ? (
                      <UserCheck className="w-4 h-4" />
                    ) : (
                      <Building2 className="w-4 h-4" />
                    )}
                  </span>
                </div>

                <p className="text-xs text-slate-500 min-h-[36px] leading-relaxed">
                  {pkg.description}
                </p>

                <div className="my-5 pb-5 border-b border-slate-100">
                  {pkg.priceLabel && pkg.target !== "institution" ? (
                    <div className="text-3xl font-extrabold text-[#0b2e22] tracking-tight">
                      {pkg.priceLabel}
                    </div>
                  ) : pkg.target === "institution" ? (
                    <div>
                      <div className="text-2xl font-extrabold text-[#0b2e22] tracking-tight">
                        Özel Teklif{" "}
                        <span className="text-xs font-normal text-slate-500">
                          / veya ₺{displayPrice?.toLocaleString("tr-TR")}/ay
                        </span>
                      </div>
                      <span className="text-[11px] text-emerald-700 font-medium">
                        Öğretmen ve öğrenci sayısına göre esnek lisans
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-[#0b2e22] tracking-tight">
                        ₺{displayPrice}
                      </span>
                      <span className="text-xs font-medium text-slate-500">/ ay</span>
                    </div>
                  )}

                  {/* Quota pill */}
                  <div className="mt-3 inline-flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[11px] font-medium text-slate-700">
                      Öğrenci:{" "}
                      {pkg.studentLimit === "unlimited"
                        ? "Sınırsız"
                        : `${pkg.studentLimit} Kişi`}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-[11px] font-medium text-emerald-800">
                      Danışman:{" "}
                      {pkg.advisorLimit === "unlimited"
                        ? "Çoklu Öğretmen"
                        : "1 Bireysel Öğretmen"}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 mb-6">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs text-slate-600"
                    >
                      <span className="w-4 h-4 rounded-full bg-emerald-50 text-[#165640] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {onSelectPackage ? (
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.id)}
                  className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-emerald-700 text-white"
                      : pkg.highlighted
                        ? "bg-[#0b2e22] text-white hover:bg-[#165640]"
                        : "bg-white text-[#0b2e22] border border-[#0b2e22]/30 hover:bg-[#f2f9f6]"
                  }`}
                >
                  {isSelected ? "Aktif Paketiniz" : pkg.ctaLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <Link
                  href={`/register?type=${pkg.target}&pkg=${pkg.id}`}
                  className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all ${
                    pkg.highlighted || pkg.target === "student"
                      ? "bg-[#0b2e22] text-white hover:bg-[#165640]"
                      : "bg-white text-[#0b2e22] border border-[#0b2e22]/30 hover:bg-[#f2f9f6]"
                  }`}
                >
                  {pkg.ctaLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          );
        })}
      </div>

      {!compact && (
        <p className="text-center text-xs text-slate-500 mt-5">
          Tüm bireysel danışman ve kurum paketlerinde 14 gün koşulsuz deneme süresi ve ücretsiz veri
          aktarımı sunulmaktadır.
        </p>
      )}
    </div>
  );
}
