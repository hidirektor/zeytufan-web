"use client";

import { useState } from "react";
import {
  Video,
  Plus,
  Copy,
  Check,
  ExternalLink,
  Mic,
  MonitorUp,
  MessageSquare,
  Users,
} from "lucide-react";
import { WidgetCard } from "@/components/ui/widget-card";
import { useEduMyBackend } from "@/context/edumy-backend.context";
import type { MeetingItem, OnlineSolutionCategory } from "@/types";

const SOLUTION_CATEGORIES: OnlineSolutionCategory[] = [
  "Online Koçluk",
  "Online Soru Çözümü",
  "Online Özel Ders",
  "Online Deneme",
  "Online Seminer",
  "Yüz Yüze Koçluk",
];

export function SmartCalendarZoomWidget() {
  const {
    students,
    meetings,
    scheduleZoomMeeting,
    updateMeetingStatus,
    sendSmsNotification,
  } = useEduMyBackend();

  const [filterCat, setFilterCat] = useState<"Tümü" | OnlineSolutionCategory>(
    "Tümü"
  );
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeZoomRoom, setActiveZoomRoom] = useState<MeetingItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Create Form State
  const [studentName, setStudentName] = useState(
    students[0]?.name || "Zeynep Arslan"
  );
  const [date, setDate] = useState("18 Eylül 2025");
  const [time, setTime] = useState("15:00");
  const [topic, setTopic] = useState(
    "Haftalık Çalışma Planı & Deneme Eksik Konu Değerlendirmesi"
  );
  const [solutionCat, setSolutionCat] =
    useState<OnlineSolutionCategory>("Online Koçluk");

  const visibleMeetings =
    filterCat === "Tümü"
      ? meetings
      : meetings.filter((m) => m.solutionCategory === filterCat);

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    const isFaceToFace = solutionCat === "Yüz Yüze Koçluk";
    scheduleZoomMeeting({
      studentName,
      advisorName: "Ayşe Demir",
      date,
      time,
      topic,
      type: isFaceToFace ? "Yüz Yüze" : "Online",
      solutionCategory: solutionCat,
    });
    setShowCreateModal(false);
  };

  const handleCopyZoomLink = (id: string) => {
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0b2e22] via-[#134735] to-[#165640] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 text-[11px] font-bold uppercase tracking-wider">
            <Video className="w-3.5 h-3.5" />
            EduMy Akıllı Takvim • Zoom Entegrasyonu • Hibrit Eğitim Modeli
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold">
            Online Koçluk, Soru Çözümü, Özel Ders ve Yüz Yüze Randevu Merkezi
          </h2>
          <p className="text-xs text-emerald-100/85 leading-relaxed">
            Platformdan kopmadan tek tıkla canlı Zoom odası oluşturun; ister yüz yüze
            ofiste ister uzaktan online görüşme, soru çözümü ve seminerlerinizi yönetin.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateModal((v) => !v)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#0b2e22] hover:bg-emerald-50 text-xs font-bold shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Akıllı Takvimle Yeni Randevu Oluştur</span>
        </button>
      </div>

      {/* Create Zoom / Hybrid Appointment Form */}
      {showCreateModal && (
        <form
          onSubmit={handleSchedule}
          className="bg-white rounded-2xl border-2 border-[#0b2e22] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-[#0b2e22]">
                Akıllı Takvim ile Yeni Görüşme Planla (Otomatik Zoom Bağlantısı Üretilir)
              </h4>
              <p className="text-xs text-slate-500">
                Online çözümler için Zoom Meeting ID ve Şifresi otomatik oluşturulur.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCreateModal(false)}
              className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              Kapat
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <select
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white"
            >
              {students.map((s) => (
                <option key={s.id} value={s.name}>
                  Öğrenci: {s.name}
                </option>
              ))}
            </select>

            <select
              value={solutionCat}
              onChange={(e) =>
                setSolutionCat(e.target.value as OnlineSolutionCategory)
              }
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white"
            >
              {SOLUTION_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  Tür: {c}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="Tarih (18 Eylül 2025)"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
            />

            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="Saat (15:00)"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
            />

            <button
              type="submit"
              className="py-2.5 px-4 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
            >
              Randevuyu Oluştur
            </button>
          </div>

          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Görüşme Gündemi / Konusu..."
            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
          />
        </form>
      )}

      {/* Online Solutions Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200/80">
        {(["Tümü", ...SOLUTION_CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCat(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              filterCat === cat
                ? "bg-[#0b2e22] text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Meetings Grid */}
      <WidgetCard
        title="Planlanan Hibrit ve Online Görüşmeler"
        subtitle="Zoom entegrasyonu ile canlı odayı başlatabilir veya öğrenciye SMS hatırlatması gönderebilirsiniz"
      >
        <div className="space-y-3.5">
          {visibleMeetings.map((mtg) => (
            <div
              key={mtg.id}
              className="p-4 rounded-2xl bg-[#f6f8f7] border border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-center shrink-0">
                  <p className="text-xs font-extrabold text-[#0b2e22]">
                    {mtg.time}
                  </p>
                  <p className="text-[10px] text-slate-500">{mtg.date}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[#0b2e22]">
                      {mtg.studentName}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        mtg.type === "Online"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-sky-100 text-sky-800"
                      }`}
                    >
                      {mtg.solutionCategory || mtg.type}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        mtg.status === "Tamamlandı"
                          ? "bg-slate-200 text-slate-700"
                          : mtg.status === "İptal"
                            ? "bg-rose-100 text-rose-700"
                            : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {mtg.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600">{mtg.topic}</p>

                  {mtg.zoomMeetingId && (
                    <p className="text-[11px] font-mono text-slate-500">
                      Zoom ID: <strong>{mtg.zoomMeetingId}</strong> • Parola:{" "}
                      <strong>{mtg.zoomPasscode}</strong>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {mtg.type === "Online" && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleCopyZoomLink(mtg.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      {copiedId === mtg.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Zoom Linki Kopyalandı</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Zoom Linki</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveZoomRoom(mtg)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Canlı Zoom Başlat</span>
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() =>
                    sendSmsNotification({
                      recipientName: mtg.studentName,
                      recipientRole: "Öğrenci",
                      phone: "0554 300 16 18",
                      category: "Zoom Randevu Hatırlatma",
                      message: `Merhaba ${mtg.studentName}, ${mtg.date} saat ${mtg.time} tarihli ${mtg.solutionCategory || mtg.type} görüşmen için Zoom bağlantın aktif edilmiştir.`,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>SMS Hatırlat</span>
                </button>

                {mtg.status !== "Tamamlandı" && (
                  <button
                    type="button"
                    onClick={() => updateMeetingStatus(mtg.id, "Tamamlandı")}
                    className="px-3 py-2 rounded-xl bg-slate-200/80 hover:bg-slate-300 text-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    Tamamla
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </WidgetCard>

      {/* Simulated Live Zoom Room Modal */}
      {activeZoomRoom && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#0a1914] text-white rounded-3xl border border-emerald-500/30 max-w-3xl w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-[#07130f] border-b border-emerald-900/60 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <div>
                  <h4 className="text-sm font-bold">
                    EduMy Zoom Entegrasyonu • {activeZoomRoom.solutionCategory}
                  </h4>
                  <p className="text-[11px] text-emerald-300/80">
                    Öğrenci: {activeZoomRoom.studentName} • Meeting ID:{" "}
                    {activeZoomRoom.zoomMeetingId}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveZoomRoom(null)}
                className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-xs font-bold cursor-pointer"
              >
                Görüşmeden Ayrıl
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="h-44 rounded-2xl bg-[#112920] border border-emerald-800/60 flex flex-col items-center justify-center p-4 relative">
                  <div className="w-14 h-14 rounded-full bg-[#165640] flex items-center justify-center text-lg font-extrabold">
                    AD
                  </div>
                  <p className="text-xs font-bold mt-2">
                    Ayşe Demir (Eğitim Koçu)
                  </p>
                  <span className="text-[10px] text-emerald-300 mt-0.5">
                    Ekran & Beyaz Tahta Paylaşımı Aktif
                  </span>
                </div>

                <div className="h-44 rounded-2xl bg-[#112920] border border-emerald-800/60 flex flex-col items-center justify-center p-4 relative">
                  <div className="w-14 h-14 rounded-full bg-emerald-700 flex items-center justify-center text-lg font-extrabold">
                    {activeZoomRoom.studentName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <p className="text-xs font-bold mt-2">
                    {activeZoomRoom.studentName} (Öğrenci)
                  </p>
                  <span className="text-[10px] text-emerald-300 mt-0.5">
                    Bağlandı • Ses & Görüntü Açık
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-xs">
                    <Mic className="w-3.5 h-3.5 text-emerald-400" />
                    Mikrofon Açık
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-xs">
                    <MonitorUp className="w-3.5 h-3.5 text-emerald-400" />
                    Akıllı Tahta & Deneme Karnesi Paylaş
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-xs">
                    <Users className="w-3.5 h-3.5 text-emerald-400" />
                    Veli Katılım Daveti
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    updateMeetingStatus(activeZoomRoom.id, "Tamamlandı");
                    setActiveZoomRoom(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#0b2e22] text-xs font-extrabold cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Seansı Tamamla & Kaydet</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
