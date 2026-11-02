"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Building2,
  UserCheck,
  GraduationCap,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
} from "lucide-react";
import { SUBSCRIPTION_PACKAGES } from "@/constants";
import type { PackageTargetType } from "@/types";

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
  const [billingCycle, setBillingCycle] = useState<"240days" | "monthly">(
    "240days"
  );
  const [filterTarget, setFilterTarget] = useState<"all" | PackageTargetType>(
    "all"
  );
  const [packageFeatureMode, setPackageFeatureMode] = useState<
    "license-only" | "license-and-exams"
  >("license-and-exams");

  // Interactive Customizer Drawer State ("Özelleştir ve Satın Al")
  const [customizingPkgId, setCustomizingPkgId] = useState<string | null>(null);
  const [extraStudents, setExtraStudents] = useState<number>(0);
  const [extraExamSets, setExtraExamSets] = useState<number>(10);
  const [smsAddon, setSmsAddon] = useState<boolean>(true);
  const [purchaseSuccess, setPurchaseSuccess] = useState<string | null>(null);

  const filteredPackages = SUBSCRIPTION_PACKAGES.filter((pkg) =>
    filterTarget === "all" ? true : pkg.target === filterTarget
  );

  const customizingPkg = SUBSCRIPTION_PACKAGES.find(
    (p) => p.id === customizingPkgId
  );

  return (
    <div className="w-full">
      {/* Architecture Explainer Banner: Koç Lisansı vs Bayilik/Kurum Lisansı */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="rounded-2xl bg-[#f2f9f6] border border-emerald-900/10 p-5 flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#0b2e22] text-white flex items-center justify-center shrink-0">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#165640]">
              Bireysel Koç Lisansı Modeli (Standart • Silver • Gold)
            </div>
            <h4 className="text-base font-bold text-[#0b2e22] mt-0.5">
              Koç Lisansı Alın, Öğrencilerinizi Tanımlayın ve Koçluk Planlamasını Başlatın
            </h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Eğer Bireysel Koç Lisansı satın aldıysanız öğrenci tanımlaması yaparak
              öğrencilerin sisteme girmesini sağlayabilir; haftalık AI planlama, Zoom,
              deneme analizi ve ön muhasebeyi hemen kullanabilirsiniz.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#0b2e22] text-white p-5 flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center justify-center shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              Kurumsal & Bayilik (Başarı Atölyesi) Lisansı Modeli
            </div>
            <h4 className="text-base font-bold text-white mt-0.5">
              Tek Merkezden Hem Alt Koçlarınızı Hem Onlara Bağlı Öğrencileri Yönetin
            </h4>
            <p className="text-xs text-emerald-100/80 mt-1 leading-relaxed">
              Eğer Bayilik / Kurum Lisansı satın aldıysanız hem öğrenci hem de koç
              tanımlaması yaparak dilediğiniz öğrenci paketlerini oluşturabilir ve tüm
              şubeyi tek merkezden denetleyebilirsiniz.
            </p>
          </div>
        </div>
      </div>

      {/* EduMy Dual Filter Bar: Paket Türü (Bireysel / Kurumsal) + Paket Özelliği (Yazılım Lisansı / Yazılım Lisansı & Deneme Paketi) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-7">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap items-center gap-1 bg-white p-1.5 rounded-xl border border-slate-200/80">
            <span className="px-2 text-[11px] font-bold text-slate-400 uppercase">
              Paket Türü:
            </span>
            {[
              { id: "all", label: "Tümü" },
              { id: "advisor", label: "Bireysel (Koç Lisansı)" },
              { id: "institution", label: "Kurumsal (Bayi Lisansı)" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  setFilterTarget(tab.id as "all" | PackageTargetType)
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  filterTarget === tab.id
                    ? "bg-[#0b2e22] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#0b2e22]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 bg-white p-1.5 rounded-xl border border-slate-200/80">
            <span className="px-2 text-[11px] font-bold text-slate-400 uppercase">
              Paket Özelliği:
            </span>
            <button
              type="button"
              onClick={() => setPackageFeatureMode("license-only")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                packageFeatureMode === "license-only"
                  ? "bg-[#165640] text-white"
                  : "text-slate-600 hover:text-[#0b2e22]"
              }`}
            >
              Yazılım Lisansı
            </button>
            <button
              type="button"
              onClick={() => setPackageFeatureMode("license-and-exams")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                packageFeatureMode === "license-and-exams"
                  ? "bg-[#165640] text-white"
                  : "text-slate-600 hover:text-[#0b2e22]"
              }`}
            >
              Yazılım Lisansı & Deneme Paketi
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start lg:self-auto">
          <span
            className={`text-xs font-medium ${
              billingCycle === "monthly"
                ? "text-[#0b2e22] font-semibold"
                : "text-slate-500"
            }`}
          >
            Aylık
          </span>
          <button
            type="button"
            onClick={() =>
              setBillingCycle((prev) =>
                prev === "240days" ? "monthly" : "240days"
              )
            }
            className="w-12 h-6 rounded-full bg-[#0b2e22] p-1 flex items-center transition-all cursor-pointer"
            aria-label="Fatura dönemi değiştir"
          >
            <span
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                billingCycle === "240days" ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
          <span
            className={`text-xs font-medium ${
              billingCycle === "240days"
                ? "text-[#0b2e22] font-semibold"
                : "text-slate-500"
            }`}
          >
            240 Gün (Sezonluk Lisans)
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
          const baseSeasonPrice = pkg.yearlyPrice || 14640;
          const adjustedSeasonPrice =
            packageFeatureMode === "license-only"
              ? Math.round(baseSeasonPrice * 0.82)
              : baseSeasonPrice;
          const adjustedMonthlyPrice = Math.round(adjustedSeasonPrice / 8);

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
                  <h3 className="text-lg font-bold text-[#0b2e22]">
                    {pkg.name}
                  </h3>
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
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#0b2e22] tracking-tight">
                      ₺
                      {(billingCycle === "240days"
                        ? adjustedSeasonPrice
                        : adjustedMonthlyPrice
                      ).toLocaleString("tr-TR")}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      / {billingCycle === "240days" ? "240 Gün" : "Ay"}
                    </span>
                  </div>
                  <p className="text-[11px] text-emerald-700 font-semibold mt-1">
                    {packageFeatureMode === "license-and-exams"
                      ? "Yazılım Lisansı + Kurumsal Deneme Seti Dahil"
                      : "Sadece EduMy Koçluk Yazılım Lisansı"}
                  </p>

                  {/* Quota pill */}
                  <div className="mt-3 inline-flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[11px] font-semibold text-slate-700">
                      Öğrenci:{" "}
                      {pkg.studentLimit === "unlimited"
                        ? "Sınırsız"
                        : `${pkg.studentLimit} Öğrenciye Kadar`}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-[11px] font-semibold text-emerald-800">
                      {pkg.advisorLimit === "unlimited"
                        ? "Çoklu Koç & Bayi"
                        : "1 Koçla"}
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

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setCustomizingPkgId(pkg.id);
                    setPurchaseSuccess(null);
                    if (onSelectPackage) onSelectPackage(pkg.id);
                  }}
                  className={`w-full py-2.5 px-4 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-emerald-700 text-white"
                      : pkg.highlighted
                        ? "bg-[#0b2e22] text-white hover:bg-[#165640]"
                        : "bg-white text-[#0b2e22] border border-[#0b2e22]/30 hover:bg-[#f2f9f6]"
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>{isSelected ? "Aktif Paket (Özelleştir)" : pkg.ctaLabel}</span>
                </button>

                {!onSelectPackage && (
                  <Link
                    href={`/register?type=${pkg.target}&pkg=${pkg.id}`}
                    className="w-full py-2 px-4 rounded-full text-[11px] font-semibold text-slate-500 hover:text-[#0b2e22] inline-flex items-center justify-center gap-1"
                  >
                    <span>Hemen Kayıt Ol</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Package Customizer Drawer ("Özelleştir ve Satın Al") */}
      {customizingPkg && (
        <div className="mt-6 rounded-2xl bg-white border-2 border-[#0b2e22] p-5 sm:p-6 space-y-4 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#165640]">
                EDUMY PAKET ÖZELLEŞTİRİCİ
              </span>
              <h4 className="text-base font-extrabold text-[#0b2e22]">
                {customizingPkg.name} — İhtiyacınıza Göre Özelleştirin ve Aktifleştirin
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setCustomizingPkgId(null)}
              className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              Kapat ✕
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#f6f8f7] border border-slate-200/80 space-y-2">
              <label className="block text-xs font-bold text-[#0b2e22]">
                Ekstra Öğrenci Kotası (+{extraStudents} Öğrenci)
              </label>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={extraStudents}
                onChange={(e) => setExtraStudents(Number(e.target.value))}
                className="w-full accent-[#0b2e22]"
              />
              <p className="text-[11px] text-slate-500">
                Standart kotanıza ek her 5 öğrenci için +₺1.500
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#f6f8f7] border border-slate-200/80 space-y-2">
              <label className="block text-xs font-bold text-[#0b2e22]">
                EduMy Kurumsal Deneme Seti Adedi ({extraExamSets} Set)
              </label>
              <input
                type="range"
                min={0}
                max={50}
                step={5}
                value={extraExamSets}
                onChange={(e) => setExtraExamSets(Number(e.target.value))}
                className="w-full accent-[#0b2e22]"
              />
              <p className="text-[11px] text-slate-500">
                %100 orijinal video çözümlü deneme paketi
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#f6f8f7] border border-slate-200/80 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0b2e22]">
                  10.000 Başlıklı Veli SMS Paketi
                </span>
                <input
                  type="checkbox"
                  checked={smsAddon}
                  onChange={(e) => setSmsAddon(e.target.checked)}
                  className="w-4 h-4 accent-[#0b2e22]"
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Otomatik deneme sonucu, gelişim karnesi ve gecikmiş ödeme SMS
                bildirimleri için (+₺950).
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div>
              <p className="text-xs text-slate-500">
                Hesaplanan Özelleştirilmiş Toplam Tutar (240 Gün Lisans):
              </p>
              <p className="text-2xl font-extrabold text-[#0b2e22]">
                ₺
                {(
                  (customizingPkg.yearlyPrice || 14640) +
                  extraStudents * 300 +
                  extraExamSets * 250 +
                  (smsAddon ? 950 : 0)
                ).toLocaleString("tr-TR")}
              </p>
            </div>

            {purchaseSuccess ? (
              <div className="px-4 py-2.5 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-bold">
                {purchaseSuccess}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (onSelectPackage) onSelectPackage(customizingPkg.id);
                  setPurchaseSuccess(
                    `${customizingPkg.name} (+${extraStudents} ek öğrenci, ${extraExamSets} deneme seti) hesabınıza tanımlandı!`
                  );
                }}
                className="px-6 py-3 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
              >
                Özelleştirilmiş Lisansı Aktifleştir & Satın Al
              </button>
            )}
          </div>
        </div>
      )}

      {!compact && (
        <p className="text-center text-xs text-slate-500 mt-5">
          6, 7, 8, 9, 10, 11. Sınıflar, YKS ve Mezun, DGS, YDT, KPSS gruplarının
          kullanımına uygundur. Çağrı Merkezi: +90 (850) 308 1618 (08:30 - 22:00).
        </p>
      )}
    </div>
  );
}
