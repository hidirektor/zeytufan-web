"use client";

import { useState } from "react";
import {
  BookOpen,
  Plus,
  CheckCircle2,
  Clock,
  Target,
  Layers,
} from "lucide-react";
import { WidgetCard } from "@/components/ui/widget-card";
import { useEduMyBackend } from "@/context/edumy-backend.context";

interface CurriculumTopic {
  id: string;
  subject: string;
  name: string;
  status: "Tamamlandı" | "Çalışılıyor" | "Eksik" | "Tekrar Edilecek";
}

const INITIAL_CURRICULUM_TOPICS: CurriculumTopic[] = [
  { id: "ct-1", subject: "TYT Matematik", name: "Temel Kavramlar & Sayı Basamakları", status: "Tamamlandı" },
  { id: "ct-2", subject: "TYT Matematik", name: "Oran-Orantı ve Sayı/Kesir Problemleri", status: "Tamamlandı" },
  { id: "ct-3", subject: "TYT Matematik", name: "Hız, Hareket ve İşçi Problemleri", status: "Eksik" },
  { id: "ct-4", subject: "AYT Matematik", name: "Limit ve Süreklilik", status: "Tamamlandı" },
  { id: "ct-5", subject: "AYT Matematik", name: "Türev ve Geometrik Yorumu", status: "Çalışılıyor" },
  { id: "ct-6", subject: "AYT Matematik", name: "Belirsiz ve Belirli İntegral", status: "Tekrar Edilecek" },
  { id: "ct-7", subject: "TYT Türkçe", name: "Paragrafta Anlam ve Ana Düşünce", status: "Tamamlandı" },
  { id: "ct-8", subject: "AYT Fizik", name: "Elektrik ve Manyetizma", status: "Eksik" },
];

export function QuestionResourceTrackerWidget({
  defaultStudentId = "stu-1",
  isStudentView = false,
}: {
  defaultStudentId?: string;
  isStudentView?: boolean;
}) {
  const {
    students,
    dailyQuestionLogs,
    resourceBooks,
    logDailyQuestions,
    incrementResourceBookProgress,
    addResourceBook,
  } = useEduMyBackend();

  const [selectedStudentId, setSelectedStudentId] = useState(defaultStudentId);
  const [showLogForm, setShowLogForm] = useState(false);
  const [showBookForm, setShowBookForm] = useState(false);
  const [topics, setTopics] = useState<CurriculumTopic[]>(
    INITIAL_CURRICULUM_TOPICS
  );

  // Question Log Form State
  const [qSubject, setQSubject] = useState("TYT Matematik");
  const [qTopic, setQTopic] = useState("Problemler");
  const [qBook, setQBook] = useState("EduMy Orijinal TYT Matematik Soru Bankası");
  const [qCorrect, setQCorrect] = useState("42");
  const [qWrong, setQWrong] = useState("5");
  const [qBlank, setQBlank] = useState("3");
  const [qDuration] = useState("60");

  // New Book Form State
  const [bookTitle, setBookTitle] = useState("");
  const [publisher, setPublisher] = useState("EduMy Yayınları");
  const [bookSubject, setBookSubject] = useState("TYT Matematik");
  const [totalTests, setTotalTests] = useState("60");

  const activeStudent =
    students.find((s) => s.id === selectedStudentId) || students[0];

  const studentLogs = dailyQuestionLogs.filter(
    (l) => l.studentId === activeStudent.id
  );
  const studentBooks = resourceBooks.filter(
    (b) => b.studentId === activeStudent.id
  );

  const totalSolvedQuestions = studentLogs.reduce(
    (acc, l) => acc + l.correct + l.wrong + l.blank,
    0
  );
  const totalBookSolved = studentBooks.reduce(
    (acc, b) => acc + b.solvedQuestions,
    0
  );

  const handleLogQuestions = (e: React.FormEvent) => {
    e.preventDefault();
    logDailyQuestions({
      studentId: activeStudent.id,
      subject: qSubject,
      topic: qTopic,
      sourceBook: qBook,
      correct: Number(qCorrect) || 0,
      wrong: Number(qWrong) || 0,
      blank: Number(qBlank) || 0,
      durationMinutes: Number(qDuration) || 45,
    });
    setShowLogForm(false);
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitle.trim()) return;
    addResourceBook({
      studentId: activeStudent.id,
      bookTitle: bookTitle.trim(),
      publisher,
      subject: bookSubject,
      totalTests: Number(totalTests) || 50,
    });
    setBookTitle("");
    setShowBookForm(false);
  };

  const cycleTopicStatus = (id: string) => {
    const order: CurriculumTopic["status"][] = [
      "Tamamlandı",
      "Çalışılıyor",
      "Eksik",
      "Tekrar Edilecek",
    ];
    setTopics((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextIdx = (order.indexOf(t.status) + 1) % order.length;
        return { ...t, status: order[nextIdx] };
      })
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0b2e22] to-[#165640] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
            EDUMY SORU, DERS, KONU VE KAYNAK TAKİP MODÜLÜ
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold">
            {isStudentView
              ? "Günlük Çözdüğüm Sorular, Kaynak Kitaplarım ve Konu Takibim"
              : `${activeStudent.name} • Soru Çözüm, Kaynak Kitap ve Müfredat Takibi`}
          </h2>
          <p className="text-xs text-emerald-100/80">
            Öğrencinin çözdüğü her soru, takip ettiği soru bankalarının bitirme oranı
            ve müfredat konu ilerlemesi anlık olarak koç ekranına yansır.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!isStudentView && (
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
                  Öğrenci: {s.name}
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={() => setShowLogForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#0b2e22] text-xs font-extrabold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Günlük Soru Çözümü Gir</span>
          </button>

          <button
            type="button"
            onClick={() => setShowBookForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#0b2e22] hover:bg-emerald-50 text-xs font-bold cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Kaynak Kitap Ekle</span>
          </button>
        </div>
      </div>

      {/* Form 1: Log Daily Solved Questions */}
      {showLogForm && (
        <form
          onSubmit={handleLogQuestions}
          className="bg-white rounded-2xl border-2 border-[#0b2e22] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-[#0b2e22]">
              Günlük Soru Çözümü Kaydı Ekle ({activeStudent.name})
            </h4>
            <button
              type="button"
              onClick={() => setShowLogForm(false)}
              className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              Kapat
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            <input
              type="text"
              value={qSubject}
              onChange={(e) => setQSubject(e.target.value)}
              placeholder="Ders (TYT Mat)"
              className="text-xs px-3 py-2 rounded-xl border border-slate-200"
            />
            <input
              type="text"
              value={qTopic}
              onChange={(e) => setQTopic(e.target.value)}
              placeholder="Konu"
              className="text-xs px-3 py-2 rounded-xl border border-slate-200"
            />
            <input
              type="text"
              value={qBook}
              onChange={(e) => setQBook(e.target.value)}
              placeholder="Kaynak Kitap"
              className="text-xs px-3 py-2 rounded-xl border border-slate-200"
            />
            <input
              type="number"
              value={qCorrect}
              onChange={(e) => setQCorrect(e.target.value)}
              placeholder="Doğru"
              className="text-xs px-3 py-2 rounded-xl border border-slate-200"
            />
            <input
              type="number"
              value={qWrong}
              onChange={(e) => setQWrong(e.target.value)}
              placeholder="Yanlış"
              className="text-xs px-3 py-2 rounded-xl border border-slate-200"
            />
            <input
              type="number"
              value={qBlank}
              onChange={(e) => setQBlank(e.target.value)}
              placeholder="Boş"
              className="text-xs px-3 py-2 rounded-xl border border-slate-200"
            />
            <button
              type="submit"
              className="py-2 px-4 rounded-xl bg-[#0b2e22] text-white text-xs font-bold cursor-pointer"
            >
              Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Form 2: Add Resource Book */}
      {showBookForm && (
        <form
          onSubmit={handleAddBook}
          className="bg-white rounded-2xl border-2 border-[#165640] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-[#0b2e22]">
              Öğrenciye Yeni Soru Bankası / Kaynak Kitap Tanımla
            </h4>
            <button
              type="button"
              onClick={() => setShowBookForm(false)}
              className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              Kapat
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              required
              value={bookTitle}
              onChange={(e) => setBookTitle(e.target.value)}
              placeholder="Kitap Adı (Örn: Orijinal AYT Matematik)"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
            <input
              type="text"
              value={publisher}
              onChange={(e) => setPublisher(e.target.value)}
              placeholder="Yayınevi"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
            <input
              type="text"
              value={bookSubject}
              onChange={(e) => setBookSubject(e.target.value)}
              placeholder="Ders (AYT Matematik)"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
            <div className="flex gap-2">
              <input
                type="number"
                value={totalTests}
                onChange={(e) => setTotalTests(e.target.value)}
                placeholder="Toplam Test"
                className="w-24 text-xs px-3 py-2.5 rounded-xl border border-slate-200"
              />
              <button
                type="submit"
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#0b2e22] text-white text-xs font-bold cursor-pointer"
              >
                Kaynağı Ekle
              </button>
            </div>
          </div>
        </form>
      )}

      {/* 3 KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Kaynaklarda Çözülen Toplam</p>
            <p className="text-2xl font-extrabold text-[#0b2e22] mt-0.5">
              {(totalBookSolved + totalSolvedQuestions).toLocaleString("tr-TR")} Soru
            </p>
            <span className="text-[11px] text-emerald-700 font-semibold">
              Hedef: Haftalık 1.400 Soru
            </span>
          </div>
          <Target className="w-8 h-8 text-[#165640]" />
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Takip Edilen Kaynak Kitap</p>
            <p className="text-2xl font-extrabold text-[#0b2e22] mt-0.5">
              {studentBooks.length} Soru Bankası
            </p>
            <span className="text-[11px] text-slate-500">
              {studentBooks.filter((b) => b.status === "Tamamlandı").length} kaynak
              tamamen bitti
            </span>
          </div>
          <BookOpen className="w-8 h-8 text-[#165640]" />
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Müfredat Konu İlerlemesi</p>
            <p className="text-2xl font-extrabold text-[#0b2e22] mt-0.5">
              {topics.filter((t) => t.status === "Tamamlandı").length} /{" "}
              {topics.length} Konu
            </p>
            <span className="text-[11px] text-amber-700 font-semibold">
              {topics.filter((t) => t.status === "Eksik").length} eksik konu takipte
            </span>
          </div>
          <Layers className="w-8 h-8 text-[#165640]" />
        </div>
      </div>

      {/* Resource Books Progress & Daily Question Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <WidgetCard
          title="Kaynak Kitap & Soru Bankası Takibi"
          subtitle="Öğrencinin elindeki kaynakların test ve soru bazlı bitirme oranı"
          className="lg:col-span-7"
        >
          <div className="space-y-3.5">
            {studentBooks.map((book) => {
              const pct = Math.min(
                100,
                Math.round((book.completedTests / book.totalTests) * 100)
              );
              return (
                <div
                  key={book.id}
                  className="p-4 rounded-2xl bg-[#f6f8f7] border border-slate-200/75 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#165640]">
                        {book.publisher} • {book.subject}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-[#0b2e22]">
                        {book.bookTitle}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          book.status === "Tamamlandı"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-sky-100 text-sky-800"
                        }`}
                      >
                        {book.status} (%{pct})
                      </span>
                      {book.completedTests < book.totalTests && (
                        <button
                          type="button"
                          onClick={() => incrementResourceBookProgress(book.id, 2)}
                          className="px-2.5 py-1 rounded-lg bg-[#0b2e22] hover:bg-[#165640] text-white text-[11px] font-semibold cursor-pointer"
                        >
                          +2 Test Bitir
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#165640] rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>
                      Test: <strong>{book.completedTests}</strong> / {book.totalTests}
                    </span>
                    <span>
                      Çözülen Soru:{" "}
                      <strong>{book.solvedQuestions.toLocaleString("tr-TR")}</strong> /{" "}
                      {book.totalQuestions.toLocaleString("tr-TR")}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </WidgetCard>

        <WidgetCard
          title="Günlük Soru Çözüm Kayıtları"
          subtitle="Ders ve kaynak bazlı son çözülen soru girişleri"
          className="lg:col-span-5"
        >
          <div className="space-y-3">
            {studentLogs.map((log) => {
              const total = log.correct + log.wrong + log.blank;
              const net = (log.correct - log.wrong * 0.25).toFixed(2);
              return (
                <div
                  key={log.id}
                  className="p-3.5 rounded-xl bg-[#f6f8f7] border border-slate-200/70 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0b2e22]">
                      {log.subject} • {log.topic}
                    </span>
                    <span className="text-[11px] text-slate-400">{log.date}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate">
                    Kaynak: {log.sourceBook}
                  </p>
                  <div className="flex items-center justify-between pt-1 text-[11px]">
                    <span className="font-semibold text-emerald-700">
                      {total} Soru ({log.correct}D / {log.wrong}Y / {log.blank}B) →{" "}
                      {net} Net
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="w-3 h-3" />
                      {log.durationMinutes} dk
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </WidgetCard>
      </div>

      {/* Curriculum Topic Matrix */}
      <WidgetCard
        title="Müfredat Konu Takip Çizelgesi"
        subtitle="Konunun durumunu değiştirmek için üzerine tıklayın (Tamamlandı / Çalışılıyor / Eksik / Tekrar Edilecek)"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {topics.map((tp) => (
            <button
              key={tp.id}
              type="button"
              onClick={() => cycleTopicStatus(tp.id)}
              className="p-3.5 rounded-xl bg-[#f6f8f7] hover:bg-slate-100 border border-slate-200/80 text-left flex flex-col justify-between gap-2.5 cursor-pointer transition-colors"
            >
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400">
                  {tp.subject}
                </span>
                <p className="text-xs font-bold text-[#0b2e22] mt-0.5">
                  {tp.name}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    tp.status === "Tamamlandı"
                      ? "bg-emerald-100 text-emerald-800"
                      : tp.status === "Eksik"
                        ? "bg-rose-100 text-rose-700"
                        : tp.status === "Çalışılıyor"
                          ? "bg-sky-100 text-sky-800"
                          : "bg-amber-100 text-amber-800"
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {tp.status}
                </span>
                <span className="text-[10px] text-slate-400">Durum Değiştir</span>
              </div>
            </button>
          ))}
        </div>
      </WidgetCard>
    </div>
  );
}
