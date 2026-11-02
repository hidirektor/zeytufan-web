"use client";

import { useState } from "react";
import {
  CreditCard,
  Wallet,
  AlertCircle,
  Plus,
  CheckCircle2,
  Send,
  TrendingUp,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { WidgetCard } from "@/components/ui/widget-card";
import { useEduMyBackend } from "@/context/edumy-backend.context";

export function PreAccountingFinanceWidget() {
  const {
    students,
    accountingRecords,
    recordInstallmentPayment,
    createAccountingPackageForStudent,
    sendOverduePaymentReminderSms,
  } = useEduMyBackend();

  const [filterStatus, setFilterStatus] = useState<
    "Tümü" | "Gecikmiş Ödeme" | "Düzenli" | "Tamamlandı"
  >("Tümü");
  const [expandedId, setExpandedId] = useState<string | null>(
    accountingRecords[0]?.id || null
  );
  const [showCreateForm, setShowCreateForm] = useState(false);

  // Form States for Koçluk Paketi Tanımlama & Borçlandırma / Taksitlendirme
  const [studentId, setStudentId] = useState(students[0]?.id || "stu-1");
  const [packageName, setPackageName] = useState(
    "Gold Hibrit Koçluk & Deneme Paketi (240 Gün)"
  );
  const [totalAmount, setTotalAmount] = useState("27600");
  const [installmentCount, setInstallmentCount] = useState("4");
  const [paymentMethod, setPaymentMethod] = useState<
    "Kredi Kartı" | "Havale / EFT" | "Nakit" | "Online POS"
  >("Kredi Kartı");

  const totalKasa = accountingRecords.reduce((acc, r) => acc + r.paidAmount, 0);
  const totalRemaining = accountingRecords.reduce(
    (acc, r) => acc + r.remainingDebt,
    0
  );
  const totalOverdue = accountingRecords.reduce(
    (acc, r) => acc + r.overdueAmount,
    0
  );
  const totalContractVolume = accountingRecords.reduce(
    (acc, r) => acc + r.totalAmount,
    0
  );

  const visibleRecords =
    filterStatus === "Tümü"
      ? accountingRecords
      : accountingRecords.filter((r) => r.status === filterStatus);

  const handleCreateAccounting = (e: React.FormEvent) => {
    e.preventDefault();
    createAccountingPackageForStudent({
      studentId,
      coachingPackageName: packageName,
      totalAmount: Number(totalAmount) || 14640,
      installmentCount: Number(installmentCount) || 3,
      paymentMethod,
    });
    setShowCreateForm(false);
  };

  const applyPresetPackage = (name: string, price: number) => {
    setPackageName(name);
    setTotalAmount(String(price));
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#071f17] via-[#0b2e22] to-[#165640] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 text-[11px] font-bold uppercase tracking-wider">
            <Wallet className="w-3.5 h-3.5" />
            EduMy Ön Muhasebe Modülü • Kasa, Taksitlendirme, Borçlandırma & Tahsilat
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold">
            Kurum ve Koçluk Merkezi Ön Muhasebe & Finans Yönetimi
          </h2>
          <p className="text-xs text-emerald-100/85 leading-relaxed">
            Koçluk paketleri tanımlama, öğrenci bazlı ödeme alma, taksitlendirme,
            borçlandırma, gecikmiş ödeme hatırlatıcı SMS gönderimi ve toplam kasa
            takibini tek ekrandan yönetin.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateForm((v) => !v)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#0b2e22] hover:bg-emerald-50 text-xs font-bold shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Koçluk Paketi Tanımla / Borçlandır</span>
        </button>
      </div>

      {/* Create Package & Installment Plan Form */}
      {showCreateForm && (
        <form
          onSubmit={handleCreateAccounting}
          className="bg-white rounded-2xl border-2 border-[#0b2e22] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-[#0b2e22]">
                Öğrenci Bazlı Koçluk Paketi Tanımlama, Borçlandırma ve Taksitlendirme
              </h4>
              <p className="text-xs text-slate-500">
                Hazır EduMy paketlerinden seçebilir veya özel tutar/taksit
                belirleyebilirsiniz.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              Kapat
            </button>
          </div>

          {/* Preset EduMy Packages */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-slate-500">
              Hazır EduMy Paket Şablonu:
            </span>
            {[
              {
                label: "Standart Paket (14.640 ₺ / 240 Gün)",
                price: 14640,
              },
              {
                label: "Silver Paket (22.800 ₺ / 240 Gün)",
                price: 22800,
              },
              {
                label: "Gold Paket (27.600 ₺ / 240 Gün)",
                price: 27600,
              },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPresetPackage(p.label, p.price)}
                className="px-3 py-1 rounded-lg bg-[#f2f9f6] hover:bg-emerald-100 text-[#0b2e22] border border-emerald-900/15 text-xs font-semibold cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  Öğrenci: {s.name}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              placeholder="Paket / Hizmet Adı"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
            />

            <input
              type="number"
              value={totalAmount}
              onChange={(e) => setTotalAmount(e.target.value)}
              placeholder="Toplam Tutar (₺)"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
            />

            <select
              value={installmentCount}
              onChange={(e) => setInstallmentCount(e.target.value)}
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white"
            >
              <option value="1">Peşin (Tek Çekim)</option>
              <option value="2">2 Taksit</option>
              <option value="3">3 Taksit</option>
              <option value="4">4 Taksit</option>
              <option value="6">6 Taksit</option>
              <option value="9">9 Taksit</option>
            </select>

            <select
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(
                  e.target.value as
                    | "Kredi Kartı"
                    | "Havale / EFT"
                    | "Nakit"
                    | "Online POS"
                )
              }
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white"
            >
              <option value="Kredi Kartı">Ödeme Türü: Kredi Kartı</option>
              <option value="Online POS">Ödeme Türü: Online POS</option>
              <option value="Havale / EFT">Ödeme Türü: Havale / EFT</option>
              <option value="Nakit">Ödeme Türü: Nakit</option>
            </select>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
            >
              Taksit Planını Oluştur & İlk Tahsilatı Al
            </button>
          </div>
        </form>
      )}

      {/* 4 Financial KPIs (Toplam Kasa, Alacaklılar, Gecikmiş Ödeme, Sözleşme Hacmi) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Toplam Kasa (Tahsil Edilen)</span>
            <Wallet className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-[#0b2e22]">
            ₺{totalKasa.toLocaleString("tr-TR")}
          </p>
          <span className="text-[11px] font-semibold text-emerald-700">
            Kredi Kartı, Online POS, Havale & Nakit
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Bekleyen Taksit & Alacaklar</span>
            <CreditCard className="w-4 h-4 text-sky-600" />
          </div>
          <p className="text-2xl font-extrabold text-[#0b2e22]">
            ₺{totalRemaining.toLocaleString("tr-TR")}
          </p>
          <span className="text-[11px] text-slate-500">
            Vadesi gelecek taksit toplamı
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-rose-200/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-rose-600 font-semibold">
            <span>Gecikmiş Ödemeler</span>
            <AlertCircle className="w-4 h-4 text-rose-600" />
          </div>
          <p className="text-2xl font-extrabold text-rose-700">
            ₺{totalOverdue.toLocaleString("tr-TR")}
          </p>
          <span className="text-[11px] text-rose-600">
            Otomatik SMS hatırlatıcı aktif
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Toplam Koçluk Sözleşme Hacmi</span>
            <TrendingUp className="w-4 h-4 text-[#165640]" />
          </div>
          <p className="text-2xl font-extrabold text-[#0b2e22]">
            ₺{totalContractVolume.toLocaleString("tr-TR")}
          </p>
          <span className="text-[11px] text-slate-500">
            {accountingRecords.length} aktif öğrenci sözleşmesi
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200/80">
          {(
            ["Tümü", "Gecikmiş Ödeme", "Düzenli", "Tamamlandı"] as const
          ).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                filterStatus === st
                  ? "bg-[#0b2e22] text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Student Accounting & Installment List */}
      <WidgetCard
        title="Öğrenci Bazlı Ödeme, Taksitlendirme ve Gecikmiş Ödeme Hatırlatıcı"
        subtitle="Taksit detaylarını açarak tahsilat yapabilir veya veliye gecikmiş ödeme hatırlatıcı SMS'i gönderebilirsiniz"
      >
        <div className="space-y-3.5">
          {visibleRecords.map((rec) => {
            const isExpanded = expandedId === rec.id;
            return (
              <div
                key={rec.id}
                className="rounded-2xl border border-slate-200/85 bg-[#f6f8f7] overflow-hidden"
              >
                <div className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#0b2e22]">
                        {rec.studentName}
                      </span>
                      <span className="text-xs text-slate-500">
                        (Veli: {rec.parentName} • {rec.parentPhone})
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          rec.status === "Tamamlandı"
                            ? "bg-emerald-100 text-emerald-800"
                            : rec.status === "Gecikmiş Ödeme"
                              ? "bg-rose-100 text-rose-700"
                              : "bg-sky-100 text-sky-800"
                        }`}
                      >
                        {rec.status}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-semibold text-slate-600">
                        Ödeme Türü: {rec.paymentMethod}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 font-medium">
                      {rec.coachingPackageName} • {rec.installmentCount} Taksit
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="text-right">
                      <p className="text-xs text-slate-500">
                        Tahsilat:{" "}
                        <strong className="text-emerald-700">
                          ₺{rec.paidAmount.toLocaleString("tr-TR")}
                        </strong>{" "}
                        / ₺{rec.totalAmount.toLocaleString("tr-TR")}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Kalan Borç:{" "}
                        <strong className="text-[#0b2e22]">
                          ₺{rec.remainingDebt.toLocaleString("tr-TR")}
                        </strong>
                      </p>
                    </div>

                    {rec.remainingDebt > 0 && (
                      <button
                        type="button"
                        onClick={() => sendOverduePaymentReminderSms(rec.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Ödeme Hatırlatıcı SMS</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : rec.id)
                      }
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0b2e22] cursor-pointer"
                    >
                      <span>Taksitler</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expandable Installment Schedule */}
                {isExpanded && (
                  <div className="bg-white border-t border-slate-200/80 p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {rec.installments.map((inst) => (
                        <div
                          key={inst.installmentNo}
                          className={`p-3.5 rounded-xl border flex flex-col justify-between gap-2.5 ${
                            inst.status === "Ödendi"
                              ? "bg-emerald-50/50 border-emerald-200"
                              : inst.status === "Gecikti"
                                ? "bg-rose-50/60 border-rose-200"
                                : "bg-slate-50 border-slate-200"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#0b2e22]">
                              {inst.installmentNo}. Taksit
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                inst.status === "Ödendi"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : inst.status === "Gecikti"
                                    ? "bg-rose-100 text-rose-700"
                                    : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {inst.status}
                            </span>
                          </div>

                          <div>
                            <p className="text-base font-extrabold text-[#0b2e22]">
                              ₺{inst.amount.toLocaleString("tr-TR")}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              Vade: {inst.dueDate}
                            </p>
                          </div>

                          {inst.status === "Ödendi" ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Tahsil Edildi ({inst.paidDate})
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                recordInstallmentPayment(
                                  rec.id,
                                  inst.installmentNo,
                                  rec.paymentMethod
                                )
                              }
                              className="w-full py-1.5 px-3 rounded-lg bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
                            >
                              Tahsilat Al (Ödendi İşaretle)
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </WidgetCard>
    </div>
  );
}
