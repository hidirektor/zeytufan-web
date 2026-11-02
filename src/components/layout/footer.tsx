import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#071f17] text-emerald-100/80 pt-16 pb-10 border-t border-emerald-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-12 border-b border-emerald-900/60">
          <div className="col-span-2 space-y-4">
            <BrandLogo variant="light" size="md" />
            <p className="text-xs text-emerald-100/65 max-w-xs leading-relaxed">
              Daha iyi yarınlar için. Öğrenciler, bireysel danışman öğretmenler ve eğitim
              kurumları için tasarlanmış yeni nesil akademik danışmanlık platformu.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {["in", "ig", "X", "yt"].map((social) => (
                <span
                  key={social}
                  className="w-8 h-8 rounded-lg bg-emerald-950/90 border border-emerald-800/50 flex items-center justify-center text-xs font-semibold text-emerald-200 hover:bg-emerald-800/50 cursor-pointer transition-colors"
                >
                  {social}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Ürün
            </h4>
            <ul className="space-y-2 text-xs text-emerald-100/65">
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Özellikler
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Fiyatlandırma
                </a>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Demo Dashboard
                </Link>
              </li>
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">
                  Entegrasyonlar
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Çözümler
            </h4>
            <ul className="space-y-2 text-xs text-emerald-100/65">
              <li>
                <Link
                  href="/dashboard?role=student&section=student-overview"
                  className="hover:text-white transition-colors"
                >
                  Öğrenciler
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard?role=advisor&section=advisor-overview"
                  className="hover:text-white transition-colors"
                >
                  Bireysel Danışmanlar
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard?role=institution&section=institution-overview"
                  className="hover:text-white transition-colors"
                >
                  Kurumlar & Okullar
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard?role=sysop&section=sysop-overview"
                  className="hover:text-white transition-colors"
                >
                  Sistem Yönetimi (Sysop)
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Kaynaklar
            </h4>
            <ul className="space-y-2 text-xs text-emerald-100/65">
              <li>
                <a href="#hybrid-model" className="hover:text-white transition-colors">
                  Hibrit Eğitim Modeli
                </a>
              </li>
              <li>
                <a href="#dealers" className="hover:text-white transition-colors">
                  Bayiler & Satış Noktaları
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Sıkça Sorulan Sorular
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">
                  Kullanıcı Deneyimleri
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Şirket
            </h4>
            <ul className="space-y-2 text-xs text-emerald-100/65">
              <li>Hakkımızda</li>
              <li>İletişim</li>
              <li>Gizlilik Politikası</li>
              <li>Kullanım Şartları</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-100/50">
          <p>© 2026 Zeytufan Teknoloji A.Ş. Tüm hakları saklıdır.</p>
          <div className="inline-flex items-center gap-1.5 text-emerald-100/70">
            <Globe className="w-3.5 h-3.5" />
            <span>Türkçe (TR)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
