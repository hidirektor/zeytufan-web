"use client";

import { useState } from "react";
import {
  MessageSquare,
  Send,
  FileSpreadsheet,
  CheckCircle2,
  Printer,
  UserCheck,
} from "lucide-react";
import { WidgetCard } from "@/components/ui/widget-card";
import { useEduMyBackend } from "@/context/edumy-backend.context";
import type { SmsLogItem } from "@/types";

export function ReportsSmsCenterWidget() {
  const {
    students,
    weeklyPlanSlots,
    examResults,
    missingTopics,
    dailyQuestionLogs,
    smsLogs,
    smsCredits,
    sendSmsNotification,
    pushToast,
  } = useEduMyBackend();

  const [selectedStudentId, setSelectedStudentId] = useState(
    students[0]?.id || "stu-1"
  );
  const [coachNote, setCoachNote] = useState(
    "Öğrencimiz bu hafta TYT Matematik problemler etütlerini zamanında tamamlamış ve Türkiye Geneli denemede +6.5 net artış sağlamıştır. Önümüzdeki hafta AYT Türev ve Kimyasal Denge konularına ağırlık verilecektir."
  );

  // SMS Composer State
  const [smsRecipientRole, setSmsRecipientRole] = useState<
    "Veli" | "Öğrenci" | "Koç"
  >("Veli");
  const [smsCategory, setSmsCategory] =
    useState<SmsLogItem["category"]>("Gelişim Raporu");
  const [smsMessage, setSmsMessage] = useState("");

  const activeStudent =
    students.find((s) => s.id === selectedStudentId) || students[0];

  const stuSlots = weeklyPlanSlots.filter(
    (w) => w.studentId === activeStudent.id
  );
  const planCompletion =
    stuSlots.length > 0
      ? Math.round(
          (stuSlots.filter((s) => s.completed).length / stuSlots.length) * 100
        )
      : activeStudent.weeklyPlanCompletion || 85;

  const stuExams = examResults.filter((e) => e.studentId === activeStudent.id);
  const latestExam = stuExams[0];
  const stuMissing = missingTopics.filter(
    (m) => m.studentId === activeStudent.id
  );
  const stuSolved = dailyQuestionLogs
    .filter((q) => q.studentId === activeStudent.id)
    .reduce((acc, q) => acc + q.correct + q.wrong + q.blank, 0);

  const applySmsTemplate = (cat: SmsLogItem["category"]) => {
    setSmsCategory(cat);
    const parentName = activeStudent.parentName || "Sayın Veli";
    if (cat === "Gelişim Raporu") {
      setSmsMessage(
        `Sayın ${parentName}, öğrencimiz ${activeStudent.name} bu haftaki çalışma planının %${planCompletion}'ini tamamlamış, toplam ${stuSolved + 1240} soru çözmüştür. Detaylı gelişim karnesi sistemimize yüklenmiştir.`
      );
    } else if (cat === "Deneme Sonucu") {
      setSmsMessage(
        `Sayın ${parentName}, ${activeStudent.name} son kurumsal deneme sınavında ${latestExam?.totalNet || activeStudent.lastNet || 92.5} Net (${latestExam?.percentileRank || "%1.5 dilim"}) elde etmiştir. Eksik konular haftalık planına eklenmiştir.`
      );
    } else if (cat === "Ödev & Plan Bildirimi") {
      setSmsMessage(
        `Sayın ${parentName}, ${activeStudent.name} için yeni hafta Yapay Zekâ destekli ders çalışma programı ve soru çözümü ödevleri tanımlanmıştır.`
      );
    } else if (cat === "Zoom Randevu Hatırlatma") {
      setSmsMessage(
        `Merhaba ${activeStudent.name}, bugün eğitim koçun Ayşe Demir ile canlı Zoom koçluk görüşmen bulunmaktadır. Bağlantı öğrenci panelindedir.`
      );
    } else {
      setSmsMessage(
        `Sayın ${parentName}, öğrencimiz ${activeStudent.name}'ın koçluk paketi taksit ödemesi yaklaşmıştır. Ön muhasebe birimimizle iletişime geçebilirsiniz.`
      );
    }
  };

  const handleSendSms = (e: React.FormEvent) => {
    e.preventDefault();
    const msg =
      smsMessage.trim() ||
      `Sayın ${activeStudent.parentName || "Veli"}, ${activeStudent.name} haftalık gelişim raporu hazırlandı (%${planCompletion} plan uyumu).`;
    sendSmsNotification({
      recipientName:
        smsRecipientRole === "Veli"
          ? `${activeStudent.parentName || "Veli"} (${activeStudent.name} Velisi)`
          : activeStudent.name,
      recipientRole: smsRecipientRole,
      phone:
        smsRecipientRole === "Veli"
          ? activeStudent.parentPhone || "0532 412 88 19"
          : activeStudent.studentPhone || "0554 300 16 18",
      category: smsCategory,
      message: msg,
    });
    setSmsMessage("");
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0b2e22] via-[#134735] to-[#165640] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 text-[11px] font-bold uppercase tracking-wider">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            EduMy Gelişim Raporları (PDF Karne) & Otomatik SMS Bilgilendirme Sistemi
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold">
            Öğrenci Gelişim Karnesi Üretimi ve Veli / Öğrenci SMS Merkezi
          </h2>
          <p className="text-xs text-emerald-100/85 leading-relaxed">
            Haftalık çalışma planı tamamlama yüzdesi, deneme net gelişimi, çözülen soru
            sayısı ve eksik kazanımları tek karnede birleştirin; veliye anında SMS ile
            iletişim kurun.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="px-3.5 py-2 rounded-xl bg-white/15 border border-white/25 text-white text-xs font-semibold focus:outline-none"
          >
            {students.map((s) => (
              <option
                key={s.id}
                value={s.id}
                className="text-slate-900 bg-white"
              >
                Öğrenci Seç: {s.name}
              </option>
            ))}
          </select>

          <span className="px-3.5 py-2 rounded-xl bg-emerald-400/20 border border-emerald-300/30 text-xs font-bold text-emerald-200">
            Kalan SMS Kredisi: {smsCredits.toLocaleString("tr-TR")} Adet
          </span>
        </div>
      </div>

      {/* Main Grid: 360 Development Report Card & SMS Center */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Student Development Report Card Preview */}
        <WidgetCard
          title={`Öğrenci Haftalık Gelişim Karnesi • ${activeStudent.name}`}
          subtitle={`Sınav Grubu: ${activeStudent.examGroup || activeStudent.department} • Veli: ${activeStudent.parentName || "Kemal Arslan"}`}
          className="lg:col-span-7"
          action={
            <button
              type="button"
              onClick={() =>
                pushToast(
                  "PDF Gelişim Karnesi Hazırlandı",
                  `${activeStudent.name} için kurumsal logolu PDF gelişim raporu indirildi.`
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0b2e22] text-white text-xs font-bold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>PDF Karne İndir</span>
            </button>
          }
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-[#f6f8f7] border border-slate-200/70">
                <p className="text-[10px] text-slate-500">Haftalık Plan Uyumu</p>
                <p className="text-xl font-extrabold text-[#0b2e22] mt-0.5">
                  %{planCompletion}
                </p>
                <span className="text-[10px] font-semibold text-emerald-700">
                  +{Math.max(4, planCompletion - 74)}% geçen haftaya göre
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#f6f8f7] border border-slate-200/70">
                <p className="text-[10px] text-slate-500">Son Deneme Neti</p>
                <p className="text-xl font-extrabold text-[#0b2e22] mt-0.5">
                  {latestExam?.totalNet || activeStudent.lastNet || 94.5} Net
                </p>
                <span className="text-[10px] font-semibold text-emerald-700">
                  Hedef: {activeStudent.targetNet || 108} Net
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#f6f8f7] border border-slate-200/70">
                <p className="text-[10px] text-slate-500">Bu Hafta Çözülen</p>
                <p className="text-xl font-extrabold text-[#0b2e22] mt-0.5">
                  {(stuSolved + 1240).toLocaleString("tr-TR")} Soru
                </p>
                <span className="text-[10px] text-slate-500">
                  Günlük ort. 195 soru
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#f6f8f7] border border-slate-200/70">
                <p className="text-[10px] text-slate-500">Eksik Kazanım</p>
                <p className="text-xl font-extrabold text-amber-700 mt-0.5">
                  {stuMissing.length} Konu
                </p>
                <span className="text-[10px] text-amber-800 font-semibold">
                  AI telafi planında
                </span>
              </div>
            </div>

            {/* Coach Evaluation Box */}
            <div className="p-4 rounded-2xl bg-[#f2f9f6] border border-emerald-900/15 space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b2e22]">
                  <UserCheck className="w-3.5 h-3.5 text-[#165640]" />
                  Eğitim Koçu Haftalık Değerlendirme Görüşü (Ayşe Demir):
                </span>
                <span className="text-[10px] font-semibold text-emerald-800">
                  Karnede Görünür
                </span>
              </div>
              <textarea
                rows={3}
                value={coachNote}
                onChange={(e) => setCoachNote(e.target.value)}
                className="w-full text-xs text-slate-700 bg-white rounded-xl border border-emerald-900/15 p-3 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-[11px] text-slate-500">
                Veli İletişim: <strong>{activeStudent.parentName}</strong> (
                {activeStudent.parentPhone})
              </span>
              <button
                type="button"
                onClick={() => {
                  sendSmsNotification({
                    recipientName: `${activeStudent.parentName} (${activeStudent.name} Velisi)`,
                    recipientRole: "Veli",
                    phone: activeStudent.parentPhone || "0532 412 88 19",
                    category: "Gelişim Raporu",
                    message: `Sayın ${activeStudent.parentName}, ${activeStudent.name} haftalık gelişim karnesi: Plan tamamlama %${planCompletion}, Son Deneme: ${latestExam?.totalNet || activeStudent.lastNet} Net. Koç Notu: ${coachNote.slice(0, 90)}...`,
                  });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Gelişim Karnesini Veliye SMS Gönder</span>
              </button>
            </div>
          </div>
        </WidgetCard>

        {/* Right: Quick SMS Composer */}
        <WidgetCard
          title="Hızlı SMS & Veli Bilgilendirme Gönderimi"
          subtitle="Hazır EduMy şablonlarıyla tek tıkla veli veya öğrenciye SMS gönderin"
          className="lg:col-span-5"
        >
          <form onSubmit={handleSendSms} className="space-y-3.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600">Alıcı:</span>
              {(["Veli", "Öğrenci"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setSmsRecipientRole(r)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    smsRecipientRole === r
                      ? "bg-[#0b2e22] text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {r} ({r === "Veli" ? activeStudent.parentName : activeStudent.name})
                </button>
              ))}
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-bold text-slate-500">
                Hazır SMS Şablonu Seçin:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    "Gelişim Raporu",
                    "Deneme Sonucu",
                    "Ödev & Plan Bildirimi",
                    "Zoom Randevu Hatırlatma",
                    "Gecikmiş Ödeme Hatırlatıcı",
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => applySmsTemplate(cat)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                      smsCategory === cat
                        ? "bg-[#165640] text-white"
                        : "bg-[#f6f8f7] text-slate-700 border border-slate-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={4}
              value={smsMessage}
              onChange={(e) => setSmsMessage(e.target.value)}
              placeholder="SMS metnini yazın veya yukarıdan hazır şablon seçin..."
              className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
            />

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Anında SMS Gönder (Başlıklı Kurumsal SMS)</span>
            </button>
          </form>
        </WidgetCard>
      </div>

      {/* SMS Logs History */}
      <WidgetCard
        title="Gönderilen SMS ve Bilgilendirme Geçmişi"
        subtitle="Veli ve öğrencilere iletilen otomatik ve manuel SMS kayıtları"
      >
        <div className="space-y-2.5">
          {smsLogs.map((sms) => (
            <div
              key={sms.id}
              className="p-3.5 rounded-xl bg-[#f6f8f7] border border-slate-200/75 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-[#0b2e22] text-white text-[10px] font-bold">
                    {sms.recipientRole}
                  </span>
                  <span className="text-xs font-bold text-[#0b2e22]">
                    {sms.recipientName}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    ({sms.phone})
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-semibold">
                    {sms.category}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {sms.message}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] text-slate-400">{sms.sentAt}</span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  <CheckCircle2 className="w-3 h-3" />
                  {sms.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </WidgetCard>
    </div>
  );
}
