import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-[#f6f8f7]/90 backdrop-blur-md border-b border-emerald-950/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <BrandLogo size="md" />

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-[#0b2e22] transition-colors">
            EduMy Sistem
          </a>
          <a href="#solutions" className="hover:text-[#0b2e22] transition-colors">
            Çözümlerimiz
          </a>
          <a href="#hybrid-model" className="hover:text-[#0b2e22] transition-colors">
            Hibrit Model
          </a>
          <a href="#pricing" className="hover:text-[#0b2e22] transition-colors">
            Paketler
          </a>
          <a href="#dealers" className="hover:text-[#0b2e22] transition-colors">
            Bayiler & Satış Noktaları
          </a>
          <a href="#faq" className="hover:text-[#0b2e22] transition-colors">
            S.S.S.
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-semibold text-[#0b2e22] hover:text-[#165640] px-3 py-2 transition-colors"
          >
            Giriş Yap
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-[#0b2e22] hover:bg-[#165640] text-white text-sm font-semibold px-5 py-2.5 shadow-sm transition-all"
          >
            <span>Ücretsiz Başla</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
