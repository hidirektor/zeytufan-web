import Link from "next/link";
import {
  ArrowRight,
  Check,
  Play,
  Users,
  Zap,
  BarChart3,
  ShieldCheck,
  GraduationCap,
  UserCheck,
  Building2,
  Layers,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BrandLogo } from "@/components/ui/brand-logo";
import { PackagingMatrixWidget } from "@/widgets/billing/pricing-matrix.widget";
import {
  ROLE_SOLUTION_CARDS,
  TESTIMONIALS,
  UNIVERSITY_PARTNERS,
} from "@/constants";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f8f7]">
      <Navbar />

      <main className="flex-1">
        {/* ================================================================= */}
        {/* 1. HERO SECTION                                                   */}
        {/* ================================================================= */}
        <section className="relative overflow-hidden pt-10 pb-20 lg:pt-16 lg:pb-24">
          {/* Decorative Soft Emerald Blob */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[540px] h-[540px] rounded-full bg-gradient-to-br from-[#2fa37c]/20 via-[#165640]/15 to-transparent blur-3xl"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Copy & CTAs */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e6f4ee] border border-emerald-900/10 text-[11px] font-bold uppercase tracking-widest text-[#165640]">
                  <span>Eğitimde Daha Fazla Potansiyel • Daha İyi Yarınlar İçin</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#0b2e22] tracking-tight leading-[1.08]">
                  Öğrencilerin yarınını birlikte şekillendirelim.
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Zeytufan; <strong>öğrenciler</strong>, bağımsız hizmet veren{" "}
                  <strong>bireysel danışman öğretmenler</strong> ve kendi öğretmen/öğrenci
                  kadrosunu yöneten <strong>kurumlar</strong> için tasarlanmış modern bir
                  takip ve danışmanlık platformudur.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0b2e22] hover:bg-[#165640] text-white text-sm font-semibold shadow-sm transition-all"
                  >
                    <span>Ücretsiz Başla</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-[#e6f4ee]/60 text-[#0b2e22] border border-slate-300 text-sm font-semibold transition-all"
                  >
                    <Play className="w-3.5 h-3.5 fill-[#0b2e22]" />
                    <span>Canlı Demo Paneli Keşfet</span>
                  </Link>
                </div>

                {/* Quick Role Demo Access Bar */}
                <div className="pt-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Hızlı Demo Girişi (4 Rol İçin Hazır Veri):
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { role: "student", label: "Öğrenci Paneli" },
                      { role: "advisor", label: "Bireysel Danışman Paneli" },
                      { role: "institution", label: "Kurum Paneli" },
                      { role: "sysop", label: "Sysop Paneli" },
                    ].map((item) => (
                      <Link
                        key={item.role}
                        href={`/dashboard?role=${item.role}`}
                        className="px-3 py-1.5 rounded-lg bg-white border border-emerald-900/15 text-xs font-semibold text-[#0b2e22] hover:bg-[#0b2e22] hover:text-white transition-colors"
                      >
                        {item.label} →
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-slate-600 font-medium">
                  {[
                    "Kredi kartı gerekmez",
                    "Hızlı kurulum",
                    "Bireysel öğretmen ve kurumlara uygun",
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
                  {/* Back Emerald Organic Shape */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#0b2e22]/85 via-[#1f7a5a]/75 to-[#72cc9b]/55 -rotate-2"
                  />

                  {/* Main Desktop App Window Card */}
                  <div className="relative bg-white rounded-2xl border border-slate-200/90 shadow-2xl overflow-hidden p-4 sm:p-5">
                    {/* Top Window Header */}
                    <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
                      <BrandLogo size="sm" href="/dashboard?role=advisor" />
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#f2f9f6] text-[#165640]">
                          Danışman & Kurum Çalışma Alanı
                        </span>
                        <div className="w-7 h-7 rounded-full bg-[#0b2e22] text-white text-[10px] font-bold flex items-center justify-center">
                          AD
                        </div>
                      </div>
                    </div>

                    {/* Greeting inside Mockup */}
                    <div className="mb-4">
                      <h3 className="text-base font-bold text-[#0b2e22]">
                        Merhaba, Ayşe 👋
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Bugün 3 görüşmen, 12 bekleyen görevin var.
                      </p>
                    </div>

                    {/* Mini KPI Grid */}
                    <div className="grid grid-cols-4 gap-2.5 mb-4">
                      {[
                        { label: "Öğrencilerim", val: "48", badge: "+%12" },
                        { label: "Görüşmeler", val: "12", badge: "Bu hafta" },
                        { label: "Tamamlanan", val: "36", badge: "+%18" },
                        { label: "Riskli Takip", val: "3", badge: "Acil" },
                      ].map((k) => (
                        <div
                          key={k.label}
                          className="p-2.5 rounded-xl bg-[#f6f8f7] border border-slate-200/60"
                        >
                          <p className="text-[10px] text-slate-500 truncate">{k.label}</p>
                          <p className="text-base font-extrabold text-[#0b2e22] mt-0.5">
                            {k.val}
                          </p>
                          <span className="text-[9px] font-semibold text-emerald-700">
                            {k.badge}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Two Mini Columns inside Preview */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-[#f6f8f7] border border-slate-200/60 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-bold text-[#0b2e22]">
                          <span>Yaklaşan Görüşmeler</span>
                          <span className="text-[#165640] text-[10px]">Tümünü Gör</span>
                        </div>
                        {[
                          { name: "Arda Yılmaz", sub: "Kariyer Planı", time: "Bugün 14:00" },
                          { name: "Zeynep Kaya", sub: "Ders Seçimi", time: "Bugün 15:30" },
                          { name: "Mert Demir", sub: "Staj Süreci", time: "Yarın 10:00" },
                        ].map((m) => (
                          <div
                            key={m.name}
                            className="flex items-center justify-between bg-white p-2 rounded-lg text-[11px]"
                          >
                            <div>
                              <p className="font-semibold text-[#0b2e22]">{m.name}</p>
                              <p className="text-[10px] text-slate-400">{m.sub}</p>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-semibold">
                              {m.time}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="p-3 rounded-xl bg-[#f6f8f7] border border-slate-200/60 flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[11px] font-bold text-[#0b2e22]">
                          <span>Öğrenci İlerleme (Son 6 Ay)</span>
                          <span className="text-emerald-700 text-[10px]">+%24</span>
                        </div>
                        <div className="h-28 flex items-end justify-between gap-2 pt-4 px-1">
                          {[38, 52, 46, 68, 82, 95].map((h, i) => (
                            <div
                              key={i}
                              className="flex-1 bg-[#165640] rounded-t-md"
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>
                        <div className="flex justify-between text-[9px] text-slate-400 pt-1">
                          <span>Nis</span>
                          <span>May</span>
                          <span>Haz</span>
                          <span>Tem</span>
                          <span>Ağu</span>
                          <span>Eyl</span>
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
        {/* 2. UNIVERSITY PARTNERS STRIP                                      */}
        {/* ================================================================= */}
        <section className="py-10 border-y border-emerald-950/6 bg-white/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-6 text-center sm:text-left">
              GÜVENİLEN ÇÖZÜM ORTAĞI • Fark yaratan kurumlar ve bireysel danışmanlar Zeytufan&apos;ı tercih ediyor
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
              {UNIVERSITY_PARTNERS.map((uni) => (
                <div
                  key={uni.name}
                  className="flex items-center justify-center sm:justify-start gap-2.5 text-slate-500 hover:text-[#0b2e22] transition-colors select-none"
                >
                  <span className="w-8 h-8 rounded-full bg-slate-200/80 text-[#0b2e22] font-extrabold text-[10px] flex items-center justify-center shrink-0">
                    {uni.short.slice(0, 3)}
                  </span>
                  <span className="text-xs font-bold tracking-tight leading-tight">
                    {uni.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. FOUR CORE PILLARS                                              */}
        {/* ================================================================= */}
        <section id="urun" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: <Users className="w-5 h-5" />,
                  title: "Tüm Süreç Tek Yerde",
                  desc: "Öğrenci, bireysel danışman öğretmen ve kurum süreçlerini tek platformda yönetin.",
                },
                {
                  icon: <Zap className="w-5 h-5" />,
                  title: "Zamandan Tasarruf",
                  desc: "Otomatik randevu, görev şablonları ve bildirimlerle daha verimli danışmanlık.",
                },
                {
                  icon: <BarChart3 className="w-5 h-5" />,
                  title: "Veriye Dayalı Takip",
                  desc: "Somut akademik verilerle ilerlemeyi görün, riskli öğrenciler için erken aksiyon alın.",
                },
                {
                  icon: <Layers className="w-5 h-5" />,
                  title: "Her Ölçekte Uygun",
                  desc: "İster tek başınıza bireysel öğretmen olun, ister yüzlerce öğretmenli bir kurum.",
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-white rounded-2xl p-6 border border-emerald-950/8 shadow-[0_2px_12px_-4px_rgba(11,46,34,0.05)] space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#e6f4ee] text-[#0b2e22] flex items-center justify-center">
                    {pillar.icon}
                  </div>
                  <h3 className="text-base font-bold text-[#0b2e22]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 4. KİME UYGUN? (ÖĞRENCİLER, BİREYSEL DANIŞMANLAR, KURUMLAR)        */}
        {/* ================================================================= */}
        <section id="cozumler" className="py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#165640]">
                  KİME UYGUN?
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b2e22] tracking-tight mt-1">
                  Her yapı için doğru çözüm.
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
              {[
                {
                  role: "student",
                  badge: "Ücretsiz Öğrenci Hesabı",
                  title: "Öğrenciler",
                  icon: <GraduationCap className="w-6 h-6" />,
                  gradient: "from-[#165640] to-[#2fa37c]",
                  items: [
                    "Kendi akademik ve kariyer gelişimini takip et",
                    "Danışman öğretmeninle görüşme talepleri oluştur",
                    "Ödev ve görevlerini zamanında yönet",
                    "Tüm transkript ve belgelerini tek yerde sakla",
                  ],
                },
                {
                  role: "advisor",
                  badge: "Bireysel Paket • Bağımsız Öğretmen",
                  title: "Bireysel Danışmanlar",
                  icon: <UserCheck className="w-6 h-6" />,
                  gradient: "from-[#0b2e22] to-[#165640]",
                  items: [
                    "Kuruma bağlı olmadan kendi öğrencilerini ekle ve yönet",
                    "Birebir online veya yüz yüze görüşmeleri planla",
                    "Öğrenci bazlı özel gelişim notlarını ve hedefleri tut",
                    "Veli ve öğrencilere profesyonel PDF raporlar oluştur",
                  ],
                },
                {
                  role: "institution",
                  badge: "Kurumsal Paket • Çoklu Öğretmen & Öğrenci",
                  title: "Kurumlar",
                  icon: <Building2 className="w-6 h-6" />,
                  gradient: "from-[#071f17] to-[#103e2f]",
                  items: [
                    "Kurum bünyesine kendi öğretmenlerini (danışmanları) ekle",
                    "Öğrencileri kaydet ve ilgili öğretmenlere kolayca ata",
                    "Bölüm, fakülte ve sınıf bazlı organizasyon kur",
                    "Toplu öğrenci aktarımı ve detaylı kurum raporları al",
                  ],
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl border border-emerald-950/8 overflow-hidden flex flex-col justify-between shadow-[0_4px_20px_-6px_rgba(11,46,34,0.07)]"
                >
                  <div>
                    <div
                      className={`h-36 bg-gradient-to-br ${card.gradient} p-6 text-white flex flex-col justify-between`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-semibold backdrop-blur-xs">
                          {card.badge}
                        </span>
                        <span className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                          {card.icon}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold">{card.title}</h3>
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
        {/* 5. DUAL SHOWCASE SPLIT CARDS + STATS BANNER                       */}
        {/* ================================================================= */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden border border-emerald-950/10 shadow-lg">
              {/* Left Dark Emerald Card */}
              <div className="bg-[#0b2e22] text-white p-8 sm:p-12 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                    ÖĞRENCİLER İÇİN
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                    Hedeflerine daha emin adımlarla.
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                    Akademik, kariyer ve kişisel gelişim yolculuğunda danışman öğretmenin her
                    zaman yanında.
                  </p>
                  <ul className="space-y-2.5 pt-2 text-xs text-emerald-100/90">
                    {[
                      "Görüşme talepleri ve online toplantı odası",
                      "Görev ve ödev takibi",
                      "Kişisel gelişim ve ders planı",
                      "Tüm belgelerin tek yerde",
                    ].map((li) => (
                      <li key={li} className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link
                    href="/register?type=student"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0b2e22] text-xs font-bold hover:bg-emerald-50 transition-colors"
                  >
                    <span>Öğrenci Olarak Katıl</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right Light Card */}
              <div className="bg-white p-8 sm:p-12 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#165640]">
                    BİREYSEL DANIŞMANLAR VE KURUMLAR İÇİN
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0b2e22] leading-tight">
                    Daha fazla etki, daha fazla başarı.
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    İster kendi öğrencilerine özel danışmanlık veren bir öğretmen olun, ister
                    tüm öğretmen ve öğrencilerini yöneten bir eğitim kurumu.
                  </p>
                  <ul className="space-y-2.5 pt-2 text-xs text-slate-700">
                    {[
                      "Bireysel öğretmen portföyü veya çoklu öğretmen yönetimi",
                      "Görüşme ve randevu planlama otomasyonu",
                      "Veriye dayalı raporlama ve GPA analizi",
                      "Kurumsal bölüm/sınıf ve danışman atama çözümleri",
                    ].map((li) => (
                      <li key={li} className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-[#165640] shrink-0" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/register?type=advisor"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0b2e22] text-white text-xs font-bold hover:bg-[#165640] transition-colors"
                  >
                    <span>Danışman / Kurum Kaydı</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/dashboard?role=institution"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-300 text-[#0b2e22] text-xs font-semibold hover:bg-slate-50"
                  >
                    <span>Kurum Demosunu Gör</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Stats Strip */}
            <div className="mt-6 rounded-2xl bg-[#071f17] text-white py-8 px-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-emerald-900/60">
              {[
                { value: "50.000+", label: "Aktif Öğrenci" },
                { value: "2.500+", label: "Bireysel & Kurum Danışmanı" },
                { value: "300+", label: "Eğitim Kurumu & Üniversite" },
                { value: "%98", label: "Memnuniyet Oranı" },
              ].map((st) => (
                <div key={st.label} className="pt-4 sm:pt-0">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">
                    {st.value}
                  </div>
                  <div className="text-xs text-emerald-200/75 mt-1">{st.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 6. FEATURE DEEP DIVE: GELİŞİMİ SOMUTLAŞTIRIN                      */}
        {/* ================================================================= */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Tilted Student Profile Card */}
              <div className="lg:col-span-6">
                <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl p-6 space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-[#0b2e22] text-white font-bold text-sm flex items-center justify-center">
                        ZA
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-[#0b2e22]">
                            Zeynep Arslan
                          </h4>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700">
                            Aktif Öğrenci
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">
                          Bilgisayar Mühendisliği • Danışman: Ayşe Demir
                        </p>
                      </div>
                    </div>
                    <ShieldCheck className="w-5 h-5 text-[#165640]" />
                  </div>

                  <div className="grid grid-cols-4 gap-3">
                    {[
                      { label: "GNO", val: "3.42", sub: "+0.18" },
                      { label: "Tamamlanan Ders", val: "24", sub: "%80" },
                      { label: "Görüşme", val: "8", sub: "Bu dönem" },
                      { label: "Görev", val: "5", sub: "Tamamlandı" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="p-3 rounded-xl bg-[#f6f8f7] border border-slate-200/60"
                      >
                        <span className="text-[10px] text-slate-500 block">
                          {item.label}
                        </span>
                        <span className="text-lg font-extrabold text-[#0b2e22]">
                          {item.val}
                        </span>
                        <span className="text-[10px] text-emerald-700 font-semibold block">
                          {item.sub}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-[#f2f9f6] border border-emerald-900/10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#0b2e22]">
                        Erken Uyarı & Gelişim Sinyali
                      </p>
                      <p className="text-[11px] text-slate-600">
                        Öğrencinin son 3 dönemlik ortalaması istikrarlı yükselişte.
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-[#0b2e22] text-white text-[11px] font-semibold">
                      Raporu İndir
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Feature Copy */}
              <div className="lg:col-span-6 space-y-5">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#165640]">
                  VERİDEN DAHA FAZLASI
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b2e22] tracking-tight">
                  Gelişimi somutlaştırın.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Öğrencilerin akademik ve kişisel gelişimini veri odaklı takip edin. Daha iyi
                  kararlar, daha güçlü sonuçlar.
                </p>

                <ul className="space-y-3 pt-1">
                  {[
                    "Detaylı 360° öğrenci profili ve ders geçmişi",
                    "Dönemlik ilerleme ve GPA grafikleri",
                    "Bireysel danışman ve kurumlara özel özelleştirilebilir raporlar",
                    "Akademik düşüş yaşayan öğrenciler için erken uyarı sistemi",
                  ].map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-xs sm:text-sm font-medium text-[#0b2e22]"
                    >
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-[#165640] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    href="/dashboard?role=student"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold transition-colors"
                  >
                    <span>Tüm Özellikleri Gör</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 7. FİYATLANDIRMA (DANIŞMAN & KURUM TABANLI PAKETLENDİRME)         */}
        {/* ================================================================= */}
        <section id="fiyatlandirma" className="py-16 bg-white/70 border-y border-emerald-950/6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#165640]">
                FİYATLANDIRMA • DANIŞMAN VE KURUM TABANLI PAKETLER
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b2e22] tracking-tight mt-1">
                Size en uygun paketi seçin.
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Bir öğretmen bireysel olarak paket alıp kendi öğrencilerini yönetebilir; bir
                kurum ise kurumsal paketle kendi öğretmenlerini ve öğrencilerini sisteme
                ekleyebilir.
              </p>
            </div>

            <PackagingMatrixWidget />
          </div>
        </section>

        {/* ================================================================= */}
        {/* 8. TESTIMONIALS                                                   */}
        {/* ================================================================= */}
        <section id="referanslar" className="py-16">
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
                    <div className="w-10 h-10 rounded-full bg-[#0b2e22] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {item.initials}
                    </div>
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

        {/* ================================================================= */}
        {/* 9. BOTTOM CTA BANNER                                              */}
        {/* ================================================================= */}
        <section className="pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-gradient-to-r from-[#071f17] via-[#0b2e22] to-[#165640] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="space-y-2.5 max-w-xl">
                <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                  DAHA İYİ YARINLAR İÇİN
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Zeytufan ile tanışın, farkı hemen hissedin.
                </h2>
                <p className="text-xs sm:text-sm text-emerald-100/80">
                  Bugün ücretsiz başlayın, bireysel veya kurumsal danışmanlıkta yeni bir
                  döneme adım atın.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#0b2e22] text-xs sm:text-sm font-bold hover:bg-emerald-50 transition-colors"
                >
                  <span>Ücretsiz Başla</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>4 Rol İçin Demo Dashboard</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
