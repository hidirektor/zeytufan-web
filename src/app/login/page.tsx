"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Lock,
  Mail,
  Eye,
  EyeOff,
  GraduationCap,
  UserCheck,
  Building2,
  Shield,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { ROLE_PROFILES } from "@/data/mock-data";
import type { UserRole } from "@/types/zeytufan";

export default function LoginPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<UserRole>("advisor");
  const [email, setEmail] = useState(ROLE_PROFILES.advisor.email);
  const [password, setPassword] = useState("••••••••••••");
  const [showPassword, setShowPassword] = useState(false);

  const handleSelectDemoRole = (role: UserRole) => {
    setSelectedRole(role);
    setEmail(ROLE_PROFILES[role].email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/dashboard?role=${selectedRole}`);
  };

  return (
    <div className="min-h-screen bg-[#f6f8f7] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl bg-white rounded-3xl border border-emerald-950/10 shadow-[0_20px_60px_-20px_rgba(11,46,34,0.14)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[660px]">
        {/* Left Form Column */}
        <div className="lg:col-span-7 p-7 sm:p-12 flex flex-col justify-between">
          <div>
            <BrandLogo size="md" href="/" />

            <div className="mt-8 mb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0b2e22] tracking-tight">
                Hesabınıza hoş geldiniz
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Eğitimde daha iyi yarınlar için.
              </p>
            </div>

            {/* Quick Demo Role Selector */}
            <div className="mb-6 p-3.5 rounded-2xl bg-[#f2f9f6] border border-emerald-900/10">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#165640] mb-2">
                Hızlı Demo Rol Seçimi (Tek Tıkla Doldur & Giriş Yap):
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {(
                  [
                    { id: "student", label: "Öğrenci", icon: <GraduationCap className="w-3.5 h-3.5" /> },
                    { id: "advisor", label: "Danışman", icon: <UserCheck className="w-3.5 h-3.5" /> },
                    { id: "institution", label: "Kurum", icon: <Building2 className="w-3.5 h-3.5" /> },
                    { id: "sysop", label: "Sysop", icon: <Shield className="w-3.5 h-3.5" /> },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectDemoRole(item.id)}
                    className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      selectedRole === item.id
                        ? "bg-[#0b2e22] text-white shadow-xs"
                        : "bg-white text-slate-600 hover:text-[#0b2e22] border border-slate-200/80"
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#0b2e22] mb-1.5">
                  E-posta
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ornek@zeytufan.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-xs text-[#0b2e22] focus:outline-none focus:border-[#0b2e22]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-[#0b2e22]">
                    Şifre
                  </label>
                  <button
                    type="button"
                    className="text-xs font-semibold text-[#165640] hover:underline cursor-pointer"
                  >
                    Şifremi unuttum?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Şifrenizi girin"
                    className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 text-xs text-[#0b2e22] focus:outline-none focus:border-[#0b2e22]"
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

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>
                  Giriş Yap ({ROLE_PROFILES[selectedRole].roleLabel} Paneli)
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="relative my-5 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <span className="relative bg-white px-3 text-[11px] text-slate-400">
                ya da
              </span>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => router.push(`/dashboard?role=${selectedRole}`)}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-[#0b2e22] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span className="font-bold text-sm">G</span>
                <span>Google ile devam et</span>
              </button>
              <button
                type="button"
                onClick={() => router.push(`/dashboard?role=${selectedRole}`)}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-[#0b2e22] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span className="font-bold text-sm"></span>
                <span>Apple ile devam et</span>
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-slate-500 mt-6">
            Hesabınız yok mu?{" "}
            <Link
              href="/register"
              className="font-bold text-[#0b2e22] hover:underline"
            >
              Kayıt olun
            </Link>
          </p>
        </div>

        {/* Right Visual Brand Panel (Matches Login Mockup) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#071f17] via-[#0b2e22] to-[#165640] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-emerald-400/15 blur-2xl"
          />

          <div className="relative z-10 mt-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              Daha iyi
              <br />
              yarınlar için.
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
              Zeytufan; öğrenciler, bireysel danışman öğretmenler ve kurumlar için
              tasarlanmış modern bir danışmanlık platformudur.
            </p>

            <div className="flex items-center gap-3 pt-4 text-xs font-mono text-emerald-300/80">
              <span className="border-b-2 border-emerald-400 pb-1 text-white font-bold">
                01
              </span>
              <span>02</span>
              <span>03</span>
            </div>
          </div>

          <div className="relative z-10 p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 mt-8">
            <p className="text-sm font-medium italic text-emerald-50">
              &ldquo;Doğru rehberlik, büyük değişimler yaratır.&rdquo;
            </p>
            <p className="text-[11px] text-emerald-200/75 mt-2">
              Bireysel Danışman & Kurumsal Eğitim Çözümleri
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
