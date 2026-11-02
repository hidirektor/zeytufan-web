"use client";

import { useState } from "react";
import {
  ShoppingBag,
  MapPin,
  Sparkles,
  CheckCircle2,
  Phone,
  Mail,
  Plus,
  Building2,
} from "lucide-react";
import { WidgetCard } from "@/components/ui/widget-card";
import { useEduMyBackend } from "@/context/edumy-backend.context";

export function EduStoreDealersWidget({
  defaultTab = "store",
}: {
  defaultTab?: "store" | "dealers";
}) {
  const {
    students,
    storeProducts,
    dealers,
    assignStoreProductToStudent,
    submitDealerApplication,
  } = useEduMyBackend();

  const [activeTab, setActiveTab] = useState<"store" | "dealers">(defaultTab);
  const [selectedStudentName, setSelectedStudentName] = useState(
    students[0]?.name || "Zeynep Arslan"
  );
  const [cityFilter, setCityFilter] = useState("Tümü");
  const [showApplyForm, setShowApplyForm] = useState(false);

  // Dealer Application Form State
  const [repName, setRepName] = useState("");
  const [branchTitle, setBranchTitle] = useState("");
  const [city, setCity] = useState("İstanbul");
  const [district, setDistrict] = useState("Kadıköy");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const availableCities = [
    "Tümü",
    ...Array.from(new Set(dealers.map((d) => d.city))),
  ];
  const visibleDealers =
    cityFilter === "Tümü"
      ? dealers
      : dealers.filter((d) => d.city === cityFilter);

  const handleDealerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repName.trim()) return;
    submitDealerApplication({
      representativeName: repName.trim(),
      branchTitle: branchTitle.trim() || `${city} EduMy Başarı Atölyesi`,
      city,
      district,
      phone: phone || "0532 455 16 18",
      email: email || "bayi@edumy.com.tr",
      address: address || `${district} / ${city}`,
    });
    setRepName("");
    setBranchTitle("");
    setShowApplyForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#071f17] via-[#0b2e22] to-[#165640] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 text-[11px] font-bold uppercase tracking-wider">
            <ShoppingBag className="w-3.5 h-3.5" />
            Edu Mağaza • Orijinal Deneme Setleri • Başarı Atölyesi Bayilik & Satış Noktaları
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold">
            Online Edu Mağaza ve Türkiye Geneli Temsilcilik / Bayi Ağı
          </h2>
          <p className="text-xs text-emerald-100/85 leading-relaxed">
            %100 EduMy yayınlarına ait kurumsal deneme setlerini ve dijital içerikleri
            öğrencilerinize tanımlayın veya Başarı Atölyesi temsilcilik ağını yönetin.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab("store")}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              activeTab === "store"
                ? "bg-white text-[#0b2e22]"
                : "bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            Online Edu Mağaza ({storeProducts.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("dealers")}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              activeTab === "dealers"
                ? "bg-white text-[#0b2e22]"
                : "bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            Bayiler & Satış Noktaları ({dealers.length})
          </button>
        </div>
      </div>

      {/* TAB 1: EDU MAĞAZA */}
      {activeTab === "store" && (
        <div className="space-y-5">
          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-[#0b2e22]">
                Öğrenciye Edu Mağaza Materyali / Deneme Seti Tanımla
              </h4>
              <p className="text-xs text-slate-500">
                Seçilen öğrenciye kurumsal deneme seti veya dijital soru havuzu
                anında tanımlanır.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">
                Hedef Öğrenci:
              </span>
              <select
                value={selectedStudentName}
                onChange={(e) => setSelectedStudentName(e.target.value)}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-[#f6f8f7] text-xs font-bold text-[#0b2e22]"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name} ({s.examGroup || s.department})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {storeProducts.map((prd) => (
              <div
                key={prd.id}
                className="rounded-2xl bg-white border border-slate-200/85 p-5 flex flex-col justify-between gap-4 shadow-2xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#0b2e22] text-white text-[10px] font-bold">
                      {prd.category} • {prd.examTarget}
                    </span>
                    {prd.badge && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold">
                        <Sparkles className="w-3 h-3" />
                        {prd.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-extrabold text-[#0b2e22]">
                    {prd.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600">
                    {prd.examCount && <span>• {prd.examCount} Kurumsal Deneme</span>}
                    {prd.questionCount && (
                      <span>
                        • {prd.questionCount.toLocaleString("tr-TR")} Orijinal Soru
                      </span>
                    )}
                    {prd.videoSolution && <span>• Tamamı Video Çözümlü</span>}
                    {prd.aiAnalysisIncluded && (
                      <span>• Yapay Zekâ Kazanım Karneli</span>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-extrabold text-[#0b2e22]">
                        ₺{prd.price.toLocaleString("tr-TR")}
                      </span>
                      {prd.oldPrice && (
                        <span className="text-xs line-through text-slate-400">
                          ₺{prd.oldPrice.toLocaleString("tr-TR")}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-emerald-700 font-medium">
                      {prd.assignedCount} öğrenciye tanımlandı
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      assignStoreProductToStudent(prd.id, selectedStudentName)
                    }
                    className="px-4 py-2.5 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
                  >
                    Öğrenciye Tanımla / Satın Al
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: BAYİLİK & SATIŞ NOKTALARI */}
      {activeTab === "dealers" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200/80">
              {availableCities.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCityFilter(c)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                    cityFilter === c
                      ? "bg-[#0b2e22] text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowApplyForm((v) => !v)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Yeni Başarı Atölyesi Bayilik Başvurusu</span>
            </button>
          </div>

          {showApplyForm && (
            <form
              onSubmit={handleDealerSubmit}
              className="bg-white rounded-2xl border-2 border-[#0b2e22] p-5 space-y-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#0b2e22]">
                    EduMy & FiKoç Başarı Atölyesi Bayilik / Temsilcilik Başvuru Formu
                  </h4>
                  <p className="text-xs text-slate-500">
                    Kendi EduMy Koçluk Merkezinizi açarak kurumsal eğitim koçluğu ve
                    hızlı okuma hizmetleri sunun.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowApplyForm(false)}
                  className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  Kapat
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={repName}
                  onChange={(e) => setRepName(e.target.value)}
                  placeholder="Adınız Soyadınız *"
                  className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                />
                <input
                  type="text"
                  value={branchTitle}
                  onChange={(e) => setBranchTitle(e.target.value)}
                  placeholder="Kurum / Şube Adı *"
                  className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                />
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Telefon Numaranız *"
                  className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Şehir (Örn: İstanbul)"
                  className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                />
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="İlçe (Örn: Kadıköy)"
                  className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="E-Posta Adresiniz"
                  className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Açık Adres / Ek Not..."
                  className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#0b2e22] text-white text-xs font-bold cursor-pointer"
                >
                  Başvuruyu Kaydet
                </button>
              </div>
            </form>
          )}

          <WidgetCard
            title="Türkiye Geneli Yetkili Bayiler ve Satış Noktaları"
            subtitle="EduMy Eğitim Koçluğu ve Başarı Atölyesi aktif temsilcilik merkezleri"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleDealers.map((dlr) => (
                <div
                  key={dlr.id}
                  className="p-4 rounded-2xl bg-[#f6f8f7] border border-slate-200/80 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#0b2e22] text-white text-[10px] font-bold">
                        <MapPin className="w-3 h-3" />
                        {dlr.city} / {dlr.district}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          dlr.status === "Aktif Bayi"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        {dlr.status}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-[#0b2e22]">
                      {dlr.branchTitle}
                    </h4>
                    <p className="text-xs font-semibold text-[#165640]">
                      Temsilci: {dlr.representativeName}
                    </p>
                    <p className="text-xs text-slate-500">{dlr.address}</p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Phone className="w-3 h-3 text-[#165640]" />
                        {dlr.phone}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Mail className="w-3 h-3 text-[#165640]" />
                        {dlr.email}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-bold text-[#0b2e22]">
                      <Building2 className="w-3 h-3" />
                      {dlr.coachCount} Koç • {dlr.studentCount} Öğrenci
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </WidgetCard>
        </div>
      )}
    </div>
  );
}
