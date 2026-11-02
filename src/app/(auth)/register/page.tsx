"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Building2,
  UserCheck,
  GraduationCap,
  Lock,
  Eye,
  EyeOff,
  Zap,
  ShieldCheck,
  Smartphone,
  Headphones,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { SUBSCRIPTION_PACKAGES } from "@/constants";

function RegisterFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type");

  // Main tab matches mockup: "Bireysel" vs "Kurum"
  const [accountCategory, setAccountCategory] = useState<"individual" | "institution">(
    initialType === "institution" ? "institution" : "individual"
  );

  // Within "Bireysel", user can be an Individual Teacher/Advisor ("advisor") or Student ("student")
  const [individualSubRole, setIndividualSubRole] = useState<"advisor" | "student">(
    initialType === "student" ? "student" : "advisor"
  );

  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    searchParams.get("pkg") || "pkg-edumy-silver"
  );

  const [fullName, setFullName] = useState("");
  const [institutionName, setInstitutionName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetRole =
      accountCategory === "institution" ? "institution" : individualSubRole;
    const defaultSectionMap = {
      institution: "institution-overview",
      advisor: "advisor-overview",
      student: "student-overview",
    } as const;
    router.push(
      `/dashboard?role=${targetRole}&section=${defaultSectionMap[targetRole]}`
    );
  };

  const availablePackages =
    accountCategory === "institution"
      ? SUBSCRIPTION_PACKAGES.filter((p) => p.target === "institution")
      : individualSubRole === "student"
        ? [
            {
              id: "pkg-student-free",
              name: "Öğrenci Portalı",
              target: "student" as const,
              description: "Koç davet kodu ile ücretsiz öğrenci portalı",
              monthlyPrice: 0,
              yearlyPrice: 0,
              studentLimit: 1,
              advisorLimit: 1,
              features: [],
              ctaLabel: "Ücretsiz Katıl",
            },
          ]
        : SUBSCRIPTION_PACKAGES.filter((p) => p.target === "advisor");

  return (
    <div className="min-h-screen bg-[#f6f8f7] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl bg-white rounded-3xl border border-emerald-950/10 shadow-[0_20px_60px_-20px_rgba(11,46,34,0.14)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[700px]">
        {/* Left Form Column */}
        <div className="lg:col-span-7 p-7 sm:p-12 flex flex-col justify-between">
          <div>
            <BrandLogo size="md" href="/" />

            <div className="mt-7 mb-5">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0b2e22] tracking-tight">
                Hesap oluşturun
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Zeytufan&apos;a katılın, eğitim yolculuğunuzda daha fazlasını keşfedin.
              </p>
            </div>

            {/* Primary Switch: Bireysel vs Kurum (Matches Register Mockup) */}
            <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#f3f6f4] border border-slate-200/80 mb-4">
              <button
                type="button"
                onClick={() => {
                  setAccountCategory("individual");
                  const nextPkg =
                    individualSubRole === "advisor"
                      ? "pkg-edumy-silver"
                      : "pkg-student-free";
                  setSelectedPackageId(nextPkg);
                  router.replace(
                    `/register?type=${individualSubRole}&pkg=${nextPkg}`,
                    { scroll: false }
                  );
                }}
                className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  accountCategory === "individual"
                    ? "bg-white text-[#0b2e22] shadow-xs border border-emerald-900/10"
                    : "text-slate-500 hover:text-[#0b2e22]"
                }`}
              >
                <UserCheck className="w-4 h-4 text-[#165640]" />
                <span>Bireysel (Öğretmen / Öğrenci)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAccountCategory("institution");
                  setSelectedPackageId("pkg-institution-enterprise");
                  router.replace(
                    "/register?type=institution&pkg=pkg-institution-enterprise",
                    { scroll: false }
                  );
                }}
                className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  accountCategory === "institution"
                    ? "bg-white text-[#0b2e22] shadow-xs border border-emerald-900/10"
                    : "text-slate-500 hover:text-[#0b2e22]"
                }`}
              >
                <Building2 className="w-4 h-4 text-[#165640]" />
                <span>Kurum (Okul / Akademi)</span>
              </button>
            </div>

            {/* Sub-selector when Bireysel is active */}
            {accountCategory === "individual" ? (
              <div className="mb-4 p-3 rounded-xl bg-[#f2f9f6] border border-emerald-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#0b2e22]">
                  Bireysel kullanım amacınız:
                </span>
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIndividualSubRole("advisor");
                      setSelectedPackageId("pkg-edumy-silver");
                      router.replace(
                        "/register?type=advisor&pkg=pkg-edumy-silver",
                        { scroll: false }
                      );
                    }}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      individualSubRole === "advisor"
                        ? "bg-[#0b2e22] text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                    }`}
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    Bireysel Danışman / Öğretmen
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIndividualSubRole("student");
                      setSelectedPackageId("pkg-student-free");
                      router.replace(
                        "/register?type=student&pkg=pkg-student-free",
                        { scroll: false }
                      );
                    }}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      individualSubRole === "student"
                        ? "bg-[#0b2e22] text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    Öğrenci
                  </button>
                </div>
              </div>
            ) : (
              <div className="mb-4 p-3 rounded-xl bg-[#f2f9f6] border border-emerald-900/10 text-xs text-[#0b2e22]">
                <strong>Kurumsal Paket:</strong> Kurum hesabınızla kendi öğretmenlerinizi
                (danışmanları) ve öğrencilerinizi sisteme ekleyip eşleştirebilirsiniz.
              </div>
            )}

            {/* Package Selection Pills */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-[#0b2e22] mb-1.5">
                Başlangıç Paketi Seçimi
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {availablePackages.map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => {
                      setSelectedPackageId(pkg.id);
                      const typeSlug =
                        accountCategory === "institution"
                          ? "institution"
                          : individualSubRole;
                      router.replace(`/register?type=${typeSlug}&pkg=${pkg.id}`, {
                        scroll: false,
                      });
                    }}
                    className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                      selectedPackageId === pkg.id
                        ? "border-[#0b2e22] bg-[#f2f9f6]"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0b2e22]">
                        {pkg.name}
                      </span>
                      <span className="text-xs font-extrabold text-[#165640]">
                        {pkg.monthlyPrice === 0
                          ? "Ücretsiz"
                          : `₺${pkg.monthlyPrice}/ay`}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5 truncate">
                      {pkg.studentLimit === "unlimited"
                        ? "Sınırsız Öğretmen & Öğrenci"
                        : `${pkg.studentLimit} öğrenciye kadar yönetim`}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {accountCategory === "institution" && (
                <div>
                  <label className="block text-xs font-semibold text-[#0b2e22] mb-1">
                    Kurum / Okul / Üniversite Adı
                  </label>
                  <input
                    type="text"
                    required
                    value={institutionName}
                    onChange={(e) => setInstitutionName(e.target.value)}
                    placeholder="Örn: Modern Kolej veya Bilim Akademi"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-[#0b2e22] focus:outline-none focus:border-[#0b2e22]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#0b2e22] mb-1">
                  Ad Soyad
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Adınızı ve soyadınızı girin"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-[#0b2e22] focus:outline-none focus:border-[#0b2e22]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0b2e22] mb-1">
                  E-posta
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ornek@zeytufan.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-[#0b2e22] focus:outline-none focus:border-[#0b2e22]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0b2e22] mb-1">
                  Şifre
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="En az 8 karakter"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 text-xs text-[#0b2e22] focus:outline-none focus:border-[#0b2e22]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="w-4 h-4 accent-[#0b2e22] rounded"
                />
                <span>
                  Kullanım şartlarını ve gizlilik politikasını kabul ediyorum.
                </span>
              </label>

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Hesap Oluştur</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <p className="text-center text-xs text-slate-500 mt-5">
            Zaten hesabınız var mı?{" "}
            <Link
              href="/login"
              className="font-bold text-[#0b2e22] hover:underline"
            >
              Giriş yap
            </Link>
          </p>
        </div>

        {/* Right Visual Column (Matches Register Mockup: "Potansiyelini keşfet.") */}
        <div className="lg:col-span-5 bg-[#eff5f2] p-8 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-emerald-950/8">
          <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#0b2e22] via-[#165640] to-[#2fa37c] p-6 text-white shadow-md">
            <span className="inline-block px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-semibold uppercase tracking-wider">
              Esnek Mimari
            </span>
            <h3 className="text-lg font-bold mt-3">
              {accountCategory === "institution"
                ? "Kurumunuzun Tüm Öğretmen ve Öğrencileri Tek Çatıda"
                : individualSubRole === "advisor"
                  ? "Bağımsız Öğretmen Olarak Kendi Öğrencilerinizi Yönetin"
                  : "Kişisel Akademik Yolculuğunuzu Planlayın"}
            </h3>
            <p className="text-xs text-emerald-100/85 mt-1.5 leading-relaxed">
              {accountCategory === "institution"
                ? "Kurum paketiyle sınırsız öğretmen ve öğrenci ekleyebilir, bölüm bazlı danışman ataması yapabilirsiniz."
                : individualSubRole === "advisor"
                  ? "Bireysel danışman paketiyle hiçbir kuruma bağlı kalmadan kendi öğrenci portföyünüzü oluşturup takip edebilirsiniz."
                  : "Danışman öğretmeninizle görüşmelerinizi, derslerinizi ve hedeflerinizi tek ekrandan yönetin."}
            </p>
          </div>

          <div className="my-6 space-y-3">
            <h2 className="text-2xl font-extrabold text-[#0b2e22]">
              Potansiyelini keşfet.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Öğren, geliş, hedeflerine ulaş. Zeytufan her adımda yanında.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { icon: <Zap className="w-4 h-4" />, label: "Hızlı kurulum ve davet kodu mimarisi" },
              { icon: <ShieldCheck className="w-4 h-4" />, label: "KVKK uyumlu güvenli altyapı" },
              { icon: <Smartphone className="w-4 h-4" />, label: "Her cihazda kesintisiz erişim" },
              { icon: <Headphones className="w-4 h-4" />, label: "7/24 sürekli danışman ve kurum desteği" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 p-3 rounded-xl bg-white border border-emerald-950/6 text-xs font-semibold text-[#0b2e22]"
              >
                <span className="w-8 h-8 rounded-lg bg-[#e6f4ee] text-[#165640] flex items-center justify-center shrink-0">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f6f8f7]" />}>
      <RegisterFormContent />
    </Suspense>
  );
}
