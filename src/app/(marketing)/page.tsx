import Link from "next/link";
import {
  ArrowRight,
  Check,
  Play,
  ShieldCheck,
  GraduationCap,
  UserCheck,
  Building2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Video,
  Wallet,
  FileCheck2,
  BookOpen,
  MessageSquare,
  CalendarRange,
  ShoppingBag,
  HelpCircle,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BrandLogo } from "@/components/ui/brand-logo";
import { PackagingMatrixWidget } from "@/widgets/billing/pricing-matrix.widget";
import { EduStoreDealersWidget } from "@/widgets/edumy/edu-store-dealers.widget";
import { ROLE_SOLUTION_CARDS, TESTIMONIALS } from "@/constants";

const EDUMY_SYSTEM_MODULES = [
  {
    title: "Öğrenci Kayıt & Sınav Grubu",
    desc: "6, 7, 8, 9, 10, 11. Sınıflar, YKS ve Mezun, LGS, DGS, YDT, KPSS öğrenci kaydı ve veli tanımlama.",
    href: "/dashboard?role=advisor&section=advisor-overview",
    icon: <UserCheck className="w-5 h-5" />,
    badge: "Tüm Sınıflar",
  },
  {
    title: "Haftalık Planlama ve Ödev (AI)",
    desc: "Yapay zekâ desteğiyle öğrencinin eksik konularına göre kişiye özel haftalık çalışma planı ve ödev atama.",
    href: "/dashboard?role=advisor&section=advisor-planning",
    icon: <CalendarRange className="w-5 h-5" />,
    badge: "Yapay Zekâ",
  },
  {
    title: "Deneme Takibi & Sınav Analizi",
    desc: "%100 orijinal EduMy kurumsal denemeleri, online sınav oluşturma, net/puan hesaplama ve yüzdelik dilim.",
    href: "/dashboard?role=advisor&section=advisor-exams",
    icon: <FileCheck2 className="w-5 h-5" />,
    badge: "500+ Sınav",
  },
  {
    title: "Eksik Konu Analizi & Video Çözüm",
    desc: "Denemelerden sonra kazanım bazlı eksik konuların otomatik tespiti ve takıldığı soruların video çözümü.",
    href: "/dashboard?role=student&section=student-exams",
    icon: <Sparkles className="w-5 h-5" />,
    badge: "10.000+ Soru",
  },
  {
    title: "Soru, Ders ve Kaynak Takibi",
    desc: "Günlük çözülen soru sayısı, soru bankası/fasikül bitirme yüzdesi ve müfredat konu takibi.",
    href: "/dashboard?role=advisor&section=advisor-tracking",
    icon: <BookOpen className="w-5 h-5" />,
    badge: "Kaynak Takip",
  },
  {
    title: "Akıllı Takvim & Zoom Entegrasyonu",
    desc: "Platformdan kopmadan ister yüz yüze ister online koçluk, soru çözümü, özel ders ve canlı seminer.",
    href: "/dashboard?role=advisor&section=advisor-meetings",
    icon: <Video className="w-5 h-5" />,
    badge: "Canlı Zoom",
  },
  {
    title: "Ön Muhasebe, Taksit & Kasa",
    desc: "Koçluk paketleri tanımlama, öğrenci bazlı ödeme alma, taksitlendirme, borçlandırma ve gecikmiş ödeme hatırlatıcı.",
    href: "/dashboard?role=institution&section=institution-accounting",
    icon: <Wallet className="w-5 h-5" />,
    badge: "Ön Muhasebe",
  },
  {
    title: "Gelişim Raporları & SMS Sistemi",
    desc: "Haftalar arası performans kıyaslamalı PDF gelişim karnesi ve veli/öğrenci otomatik başlıklı SMS sistemi.",
    href: "/dashboard?role=advisor&section=advisor-reports-sms",
    icon: <MessageSquare className="w-5 h-5" />,
    badge: "Otomatik SMS",
  },
  {
    title: "Edu Mağaza & Bayilik Ağı",
    desc: "Kurumsal deneme setleri, dijital eğitim paketleri ve Türkiye geneli Başarı Atölyesi bayilik yönetimi.",
    href: "/dashboard?role=institution&section=institution-store",
    icon: <ShoppingBag className="w-5 h-5" />,
    badge: "Edu Mağaza",
  },
];

const EDUMY_FAQS = [
  {
    q: "Koçluk Yazılım Sistemi Nedir?",
    a: "Öğrenci, öğretmen, eğitim koçu ve eğitim kurumlarının tek bir sistem üzerinden haftalık plan, deneme takip, soru takip, konu takip, kaynak takibi ve ön muhasebe işlemlerini yapabileceği hibrit eğitim sistemidir.",
  },
  {
    q: "Eğitim ve Koçluk Yazılımını Kimler ve Kaçıncı Sınıflar Kullanabilir?",
    a: "6, 7, 8, 9, 10, 11. Sınıflar, YKS ve Mezun, LGS, DGS, YDT, KPSS gruplarındaki sınava hazırlık öğrencileri, bireysel eğitim koçları, koçluk merkezleri, özel ve devlet okulları ile özel ders öğretmenleri kullanabilir.",
  },
  {
    q: "Yüz Yüze Koçluklar ve Bayilik Kullanımına Uygun Mu?",
    a: "Evet! Hibrit eğitim modeli sayesinde hem yüz yüze koçluk ofislerinde hem de Zoom entegrasyonuyla online ortamda kullanılabilir. Bayilik modülü sayesinde kurumunuza alt koçlar tanımlayabilir ve her öğrenciye koç ataması yapabilirsiniz.",
  },
  {
    q: "Öğrenciler Kendi Deneme ve Testlerini Hazırlayabilir Mi?",
    a: "Evet. Öğrenciler konu kazanımlı ve Kolay / Orta / Zor zorluk seviyesi etiketli 10.000+ orijinal soru havuzundan istediği tarzda soru grubu oluşturabilir ve takıldığı soruların video çözümünü izleyerek konu pekiştirmesi yapabilir.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f8f7]">
      <Navbar />

      <main className="flex-1">
        {/* ================================================================= */}
        {/* 1. HERO SECTION                                                   */}
        {/* ================================================================= */}
        <section className="relative overflow-hidden pt-10 pb-20 lg:pt-16 lg:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[540px] h-[540px] rounded-full bg-gradient-to-br from-[#2fa37c]/20 via-[#165640]/15 to-transparent blur-3xl"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Copy & CTAs */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e6f4ee] border border-emerald-900/10 text-[11px] font-bold uppercase tracking-widest text-[#165640]">
                  <span>
                    Türkiye’nin Hibrit Modeli İlk Yapay Zekâ Destekli Eğitim Koçluk Yazılımı
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0b2e22] tracking-tight leading-[1.08]">
                  İster Yazılım Al, İster Temsilcimiz Ol!
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Zeytufan EduMy Başarı Atölyesi ile arada bir değil,{" "}
                  <strong>2&apos;de 1 başarı şansını</strong> yakala! Öğrenciler,{" "}
                  <strong>bireysel eğitim koçları</strong> ve{" "}
                  <strong>kurum/bayiler</strong> için yapay zekâ destekli sınav analizi,
                  haftalık planlama, Zoom ve ön muhasebe tek platformda.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0b2e22] hover:bg-[#165640] text-white text-sm font-semibold shadow-sm transition-all"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Canlı Koçluk & Analiz Panelini Aç</span>
                  </Link>

                  <a
                    href="#pricing"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-[#e6f4ee]/60 text-[#0b2e22] border border-slate-300 text-sm font-semibold transition-all"
                  >
                    <span>Paketleri İncele (Standart • Silver • Gold)</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Quick Role & Module Demo Access Bar */}
                <div className="pt-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Hızlı Canlı Modül Girişi (Simüle Backend & Gerçek Zamanlı Veri):
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      {
                        href: "/dashboard?role=advisor&section=advisor-planning",
                        label: "Haftalık Plan (AI)",
                      },
                      {
                        href: "/dashboard?role=advisor&section=advisor-exams",
                        label: "Deneme & Eksik Konu Analizi",
                      },
                      {
                        href: "/dashboard?role=institution&section=institution-accounting",
                        label: "Ön Muhasebe & Taksit",
                      },
                      {
                        href: "/dashboard?role=advisor&section=advisor-meetings",
                        label: "Zoom & Akıllı Takvim",
                      },
                      {
                        href: "/dashboard?role=student&section=student-exams",
                        label: "Öğrenci Test Oluşturucu",
                      },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="px-3 py-1.5 rounded-lg bg-white border border-emerald-900/15 text-xs font-semibold text-[#0b2e22] hover:bg-[#0b2e22] hover:text-white transition-colors"
                      >
                        {item.label} →
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-slate-600 font-medium">
                  {[
                    "6-12. Sınıf • LGS • YKS • DGS • KPSS",
                    "%100 Orijinal Soru & Deneme Havuzu",
                    "Zoom & Başlıklı SMS Entegrasyonu",
                  ].map((item) => (
                    <span key={item} className="inline-flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-emerald-100 text-[#165640] flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Interactive Dashboard Mockup Preview */}
              <div className="lg:col-span-6 relative">
                <div className="relative mx-auto max-w-xl">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#0b2e22]/85 via-[#1f7a5a]/75 to-[#72cc9b]/55 -rotate-2"
                  />

                  <div className="relative bg-white rounded-2xl border border-slate-200/90 shadow-2xl overflow-hidden p-4 sm:p-5">
                    <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
                      <BrandLogo size="sm" href="/dashboard?role=advisor" />
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#f2f9f6] text-[#165640]">
                          Yapay Zekâ Koçluk & Sınav Analiz Sistemi
                        </span>
                        <div className="w-7 h-7 rounded-full bg-[#0b2e22] text-white text-[10px] font-bold flex items-center justify-center">
                          AD
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h3 className="text-base font-bold text-[#0b2e22]">
                        Merhaba, Eğitim Koçu Ayşe 👋
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Türkiye Geneli TYT Deneme #4 değerlendirildi • 3 eksik kazanım
                        haftalık plana eklendi.
                      </p>
                    </div>

                    <div className="grid grid-cols-4 gap-2.5 mb-4">
                      {[
                        { label: "Öğrencilerim", val: "48", badge: "YKS & LGS" },
                        { label: "Plan Uyumu", val: "%92", badge: "+%14 Haftalık" },
                        { label: "Deneme Ort.", val: "98.5", badge: "TYT Net" },
                        { label: "Ön Muhasebe", val: "₺54.7K", badge: "Tahsilat" },
                      ].map((k) => (
                        <div
                          key={k.label}
                          className="p-2.5 rounded-xl bg-[#f6f8f7] border border-slate-200/60"
                        >
                          <p className="text-[10px] text-slate-500 truncate">
                            {k.label}
                          </p>
                          <p className="text-base font-extrabold text-[#0b2e22] mt-0.5">
                            {k.val}
                          </p>
                          <span className="text-[9px] font-semibold text-emerald-700">
                            {k.badge}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-[#f6f8f7] border border-slate-200/60 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-bold text-[#0b2e22]">
                          <span>AI Eksik Konu Tespiti</span>
                          <span className="text-[#165640] text-[10px]">
                            Otomatik Plan
                          </span>
                        </div>
                        {[
                          {
                            name: "MAT.10.2.3 Hız Problemleri",
                            sub: "Zeynep Arslan • Video Çözüm",
                            time: "%38 Başarı",
                          },
                          {
                            name: "MAT.12.3.2 Türev Maks-Min",
                            sub: "Zeynep Arslan • 90 Soru Ödev",
                            time: "%44 Başarı",
                          },
                          {
                            name: "GEO.10.2.1 Özel Dörtgenler",
                            sub: "Emre Yıldız • Katlama Soruları",
                            time: "%32 Başarı",
                          },
                        ].map((m) => (
                          <div
                            key={m.name}
                            className="flex items-center justify-between bg-white p-2 rounded-lg text-[11px]"
                          >
                            <div>
                              <p className="font-semibold text-[#0b2e22]">
                                {m.name}
                              </p>
                              <p className="text-[10px] text-slate-400">{m.sub}</p>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[10px] font-semibold">
                              {m.time}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="p-3 rounded-xl bg-[#f6f8f7] border border-slate-200/60 flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[11px] font-bold text-[#0b2e22]">
                          <span>Deneme Net Gelişimi</span>
                          <span className="text-emerald-700 text-[10px]">
                            +21.5 Net
                          </span>
                        </div>
                        <div className="h-28 flex items-end justify-between gap-2 pt-4 px-1">
                          {[45, 55, 64, 76, 88, 98].map((h, i) => (
                            <div
                              key={i}
                              className="flex-1 bg-[#165640] rounded-t-md"
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>
                        <div className="flex justify-between text-[9px] text-slate-400 pt-1">
                          <span>Den.1</span>
                          <span>Den.2</span>
                          <span>Den.3</span>
                          <span>Den.4</span>
                          <span>Den.5</span>
                          <span>Den.6</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. EDUMY STATS STRIP (10.000 SORU • 46.800 ÖĞRENCİ • 500+ SINAV)  */}
        {/* ================================================================= */}
        <section className="py-8 bg-[#071f17] text-white border-y border-emerald-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-emerald-800/60">
            {[
              { value: "10.000+", label: "Orijinal Kazanımlı Soru Havuzu" },
              { value: "46.800+", label: "Aktif Sınava Hazırlık Öğrencisi" },
              { value: "500+", label: "Kurumsal Türkiye Geneli Deneme Sınavı" },
              { value: "658+", label: "Uzman Eğitim Koçu & Temsilci" },
            ].map((st) => (
              <div key={st.label} className="pt-4 sm:pt-0">
                <div className="text-2xl sm:text-3xl font-extrabold text-white">
                  {st.value}
                </div>
                <div className="text-xs text-emerald-200/80 mt-1">{st.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. EDUMY SİSTEM: KOÇLUK YAZILIMINDA NELER VAR? (9 CORE MODULES)    */}
        {/* ================================================================= */}
        <section id="features" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#165640]">
                  EDUMY SİSTEM • A&apos;DAN Z&apos;YE TÜM MODÜLLER
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b2e22] tracking-tight mt-1">
                  Koçluk yazılımında neler var?
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                  AR-GE birimimiz ve deneyimli eğitmen/koçlarla geliştirdiğimiz
                  yapay zekâ destekli eğitim koçluk yazılımının tüm modüllerini
                  canlı olarak deneyimleyin.
                </p>
              </div>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#165640] hover:text-[#0b2e22]"
              >
                <span>Birleşik Yönetim Merkezini Aç</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {EDUMY_SYSTEM_MODULES.map((mod) => (
                <Link
                  key={mod.title}
                  href={mod.href}
                  className="group bg-white rounded-2xl p-6 border border-emerald-950/8 hover:border-[#0b2e22] shadow-[0_2px_12px_-4px_rgba(11,46,34,0.05)] flex flex-col justify-between gap-4 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#e6f4ee] text-[#0b2e22] flex items-center justify-center group-hover:bg-[#0b2e22] group-hover:text-white transition-colors">
                        {mod.icon}
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#f2f9f6] text-[#165640] text-[10px] font-bold">
                        {mod.badge}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#0b2e22]">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {mod.desc}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#165640] group-hover:text-[#0b2e22]">
                    <span>Canlı Modülü İncele</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 4. EDUMY ÇÖZÜMLER & HİBRİT EĞİTİM KONSEPTİ + LİSANS ADIMLARI      */}
        {/* ================================================================= */}
        <section id="hybrid-model" className="py-14 bg-white/80 border-y border-emerald-950/6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#165640]">
                  EDUMY KONSEPT • HİBRİT EĞİTİM MODELİ & LİSANS ADIMLARI
                </span>
                <h2 className="text-3xl font-extrabold text-[#0b2e22] tracking-tight">
                  EduMy Nasıl Çalışır? Lisans Tanımlama Adımları!
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Okulda veya koçluk ofisinde verilen yüz yüze eğitimi evde online
                  eğitimle pekiştirin. Web tabanlı bu yazılımı birkaç tıkla
                  kurabilirsiniz:
                </p>

                <div className="space-y-3 pt-1">
                  {[
                    "1. Lisans Satın Aldıktan Sonra Yönetici Panelinize Giriş Yapıyorsunuz.",
                    "2. Eğer Koç Lisansı Satın Aldıysanız: Öğrenci tanımlaması yaparak öğrencilerin sisteme girmesini sağlayabilir ve kolaylıkla koçluk planlamasını gerçekleştirebilirsiniz.",
                    "3. Eğer Bayilik / Kurum Lisansı Satın Aldıysanız: Hem öğrenci hem de alt koç tanımlaması yaparak dilediğiniz öğrenci paketlerini oluşturabilirsiniz.",
                    "4. Tek Merkezden Yönetim: Hem koçlarınızı hem de onlara bağlı öğrencileri, deneme analizlerini ve ön muhasebeyi tek merkezden yönetebilirsiniz.",
                  ].map((step) => (
                    <div
                      key={step}
                      className="p-3.5 rounded-xl bg-[#f6f8f7] border border-slate-200/80 flex items-start gap-3 text-xs text-slate-700"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#165640] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Online Çözümlerimiz + Muhasebesel Çözümlerimiz Matrix */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#0b2e22] text-white p-6 space-y-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    ONLINE ÇÖZÜMLERİMİZ
                  </span>
                  <h3 className="text-lg font-extrabold">
                    Hibrit & Uzaktan Canlı Eğitim
                  </h3>
                  <ul className="space-y-2.5 text-xs text-emerald-100/90">
                    {[
                      "Online Koçluk (Zoom Entegrasyonu)",
                      "Online Soru Çözümü & Video Çözümler",
                      "Online Kurumsal Deneme Sınavları",
                      "Online Birebir Özel Ders",
                      "Online Veli & Öğrenci Seminerleri",
                      "Kazanım & Zorluk Etiketli Test Oluşturucu",
                    ].map((it) => (
                      <li key={it} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/dashboard?role=advisor&section=advisor-meetings"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 hover:text-white pt-1"
                  >
                    <span>Online Çözümleri Canlı Gör</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="rounded-2xl bg-[#f2f9f6] border border-emerald-900/15 p-6 space-y-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#165640]">
                    MUHASEBESEL ÇÖZÜMLERİMİZ
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0b2e22]">
                    Tam Entegre Ön Muhasebe
                  </h3>
                  <ul className="space-y-2.5 text-xs text-slate-700">
                    {[
                      "Koçluk Paketleri Tanımlama",
                      "Öğrenci Bazlı Ödeme Alma (Tahsilat)",
                      "Esnek Taksitlendirme & Vade Takibi",
                      "Öğrenci Borçlandırma İşlemleri",
                      "Gecikmiş Ödeme Hatırlatıcı (Otomatik SMS)",
                      "Alacaklılar, Toplam Kasa & Ödeme Türü",
                    ].map((it) => (
                      <li key={it} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#165640] shrink-0" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/dashboard?role=institution&section=institution-accounting"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b2e22] hover:text-[#165640] pt-1"
                  >
                    <span>Ön Muhasebe Modülünü Aç</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 5. KİME UYGUN? (ÖĞRENCİLER, BİREYSEL KOÇLAR, KURUM & BAYİLER)     */}
        {/* ================================================================= */}
        <section id="solutions" className="py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#165640]">
                  KİME UYGUN?
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b2e22] tracking-tight mt-1">
                  Öğrenci, Eğitim Koçu ve Kurumlar İçin Tek Platform.
                </h2>
              </div>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#165640] hover:text-[#0b2e22]"
              >
                <span>Tüm çözümleri canlı panelde incele</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ROLE_SOLUTION_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl border border-emerald-950/8 overflow-hidden flex flex-col justify-between shadow-[0_4px_20px_-6px_rgba(11,46,34,0.07)]"
                >
                  <div>
                    <div className="relative h-40 overflow-hidden bg-[#0b2e22] p-6 text-white flex flex-col justify-between">
                      <img
                        src={card.imageUrl}
                        alt={card.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-90"
                      />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-full bg-black/25 text-[10px] font-semibold backdrop-blur-xs">
                          {card.badge}
                        </span>
                        <span className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                          {card.role === "student" ? (
                            <GraduationCap className="w-5 h-5" />
                          ) : card.role === "advisor" ? (
                            <UserCheck className="w-5 h-5" />
                          ) : (
                            <Building2 className="w-5 h-5" />
                          )}
                        </span>
                      </div>
                      <h3 className="relative z-10 text-xl font-bold">
                        {card.title}
                      </h3>
                    </div>

                    <ul className="p-6 space-y-3">
                      {card.items.map((it) => (
                        <li
                          key={it}
                          className="flex items-start gap-2.5 text-xs text-slate-600"
                        >
                          <span className="w-4 h-4 rounded-full bg-emerald-50 text-[#165640] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 stroke-[2.5]" />
                          </span>
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="px-6 pb-6">
                    <Link
                      href={`/dashboard?role=${card.role}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b2e22] hover:text-[#165640]"
                    >
                      <span>{card.title} Panelini Gör</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 6. PAKETLER (STANDART • SILVER • GOLD • KURUMSAL BAYİ)            */}
        {/* ================================================================= */}
        <section
          id="pricing"
          className="py-16 bg-white/70 border-y border-emerald-950/6"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#165640]">
                PAKETLER • BİREYSEL KOÇ VE KURUMSAL BAYİ LİSANSLARI
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b2e22] tracking-tight mt-1">
                Paket Türü ve Paket Özelliği Seçerek EduMy Oluşturun.
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Standart (10 Öğrenci), Silver (30 Öğrenci), Gold (50 Öğrenci) veya
                Kurumsal Bayi Lisansı seçeneklerini ihtiyacınıza göre özelleştirin.
              </p>
            </div>

            <PackagingMatrixWidget />
          </div>
        </section>

        {/* ================================================================= */}
        {/* 7. BAŞARI ATÖLYESİ BAYİLİK & 81 İL SATIŞ NOKTALARI + EDU MAĞAZA    */}
        {/* ================================================================= */}
        <section id="dealers" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#165640]">
                BAŞARI ATÖLYESİ TEMSİLCİLİĞİ • SATIŞ NOKTALARI & EDU MAĞAZA
              </span>
              <h2 className="text-3xl font-extrabold text-[#0b2e22] tracking-tight mt-1">
                EduMy Başarı Atölyesi Temsilcisi Olun veya Dijital Mağazayı Keşfedin
              </h2>
            </div>

            <EduStoreDealersWidget defaultTab="dealers" />
          </div>
        </section>

        {/* ================================================================= */}
        {/* 8. SIKÇA SORULAN SORULAR (EDUMY S.S.S.)                           */}
        {/* ================================================================= */}
        <section id="faq" className="py-14 bg-white/70 border-t border-emerald-950/6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#165640]">
                SIKÇA SORULAN SORULAR
              </span>
              <h2 className="text-3xl font-extrabold text-[#0b2e22] tracking-tight mt-1">
                EduMy Koçluk Yazılımı Hakkında Merak Edilenler
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {EDUMY_FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-2"
                >
                  <h3 className="text-sm font-bold text-[#0b2e22] flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#165640] shrink-0" />
                    <span>{faq.q}</span>
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 9. TESTIMONIALS & UNIVERSITY PARTNERS                             */}
        {/* ================================================================= */}
        <section id="testimonials" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#165640]">
                  KULLANICILARIMIZ NE DİYOR?
                </span>
                <h2 className="text-3xl font-extrabold text-[#0b2e22] tracking-tight mt-1">
                  Gerçek deneyimler, gerçek sonuçlar.
                </h2>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <span className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500">
                  <ChevronLeft className="w-4 h-4" />
                </span>
                <span className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500">
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <div
                  key={item.author}
                  className="bg-white rounded-2xl p-6 border border-emerald-950/8 shadow-[0_2px_12px_-4px_rgba(11,46,34,0.05)] flex flex-col justify-between gap-6"
                >
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={item.avatarUrl}
                      alt={item.author}
                      className="w-10 h-10 rounded-full object-cover border border-emerald-900/15 shrink-0"
                    />
                    <div>
                      <p className="text-xs font-bold text-[#0b2e22]">
                        {item.author}
                      </p>
                      <p className="text-[11px] text-slate-500">{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
