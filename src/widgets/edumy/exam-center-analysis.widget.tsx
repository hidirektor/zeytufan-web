"use client";

import { useState } from "react";
import {
  Sparkles,
  Plus,
  Play,
  CheckCircle2,
  AlertTriangle,
  FileCheck2,
  Video,
  Layers,
  Award,
  CalendarPlus,
} from "lucide-react";
import { WidgetCard } from "@/components/ui/widget-card";
import { useEduMyBackend } from "@/context/edumy-backend.context";
import type { QuestionPoolItem } from "@/types";

export function ExamCenterAnalysisWidget({
  isStudentView = false,
}: {
  isStudentView?: boolean;
}) {
  const {
    students,
    examResults,
    missingTopics,
    questionPool,
    addExamResult,
    addMissingTopicToWeeklyPlan,
    pushToast,
  } = useEduMyBackend();

  const [activeTab, setActiveTab] = useState<
    "exams" | "missing-topics" | "test-builder"
  >("exams");
  const [selectedStudentId, setSelectedStudentId] = useState<string>("all");
  const [showEvaluateModal, setShowEvaluateModal] = useState(false);
  const [activeVideoItem, setActiveVideoItem] = useState<{
    title: string;
    subtitle: string;
    steps: string[];
  } | null>(null);

  // Evaluate New Exam Form State
  const [evalStudentId, setEvalStudentId] = useState(students[0]?.id || "stu-1");
  const [evalTitle, setEvalTitle] = useState(
    "EduMy Türkiye Geneli Kurumsal TYT Denemesi #5"
  );
  const [evalType, setEvalType] = useState<"TYT" | "AYT" | "LGS" | "KPSS" | "DGS">(
    "TYT"
  );
  const [tC, setTC] = useState("35");
  const [tW, setTW] = useState("4");
  const [mC, setMC] = useState("31");
  const [mW, setMW] = useState("5");
  const [fC, setFC] = useState("15");
  const [fW, setFW] = useState("4");
  const [sC, setSC] = useState("17");
  const [sW, setSW] = useState("2");

  // Custom Test Builder State (Kazanım & Zorluk Seviyesi Etiketli)
  const [builderExamType, setBuilderExamType] = useState<
    "Tümü" | "TYT" | "AYT" | "LGS" | "KPSS"
  >("Tümü");
  const [builderDifficulty, setBuilderDifficulty] = useState<
    "Tümü" | "Kolay" | "Orta" | "Zor"
  >("Tümü");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    {}
  );
  const [testSubmitted, setTestSubmitted] = useState(false);

  const visibleExams =
    selectedStudentId === "all"
      ? examResults
      : examResults.filter((e) => e.studentId === selectedStudentId);

  const visibleMissingTopics =
    selectedStudentId === "all"
      ? missingTopics
      : missingTopics.filter((m) => m.studentId === selectedStudentId);

  const filteredQuestions = questionPool.filter((q) => {
    const matchType =
      builderExamType === "Tümü" || q.examType === builderExamType;
    const matchDiff =
      builderDifficulty === "Tümü" || q.difficulty === builderDifficulty;
    return matchType && matchDiff;
  });

  const handleEvaluateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addExamResult({
      studentId: evalStudentId,
      examTitle: evalTitle,
      examType: evalType,
      turkceCorrect: Number(tC) || 0,
      turkceWrong: Number(tW) || 0,
      matCorrect: Number(mC) || 0,
      matWrong: Number(mW) || 0,
      fenCorrect: Number(fC) || 0,
      fenWrong: Number(fW) || 0,
      sosCorrect: Number(sC) || 0,
      sosWrong: Number(sW) || 0,
    });
    setShowEvaluateModal(false);
  };

  const openVideoForQuestion = (q: QuestionPoolItem) => {
    setActiveVideoItem({
      title: q.videoSolutionTitle,
      subtitle: `${q.examType} ${q.subject} • ${q.topic} (${q.kazanimCode}) • Zorluk: ${q.difficulty}`,
      steps: q.videoSolutionSteps,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#071f17] via-[#0b2e22] to-[#165640] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 text-[11px] font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            %100 Orijinal EduMy Denemeleri • 10.000+ Soru Havuzu • AI Kazanım Analizi
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold">
            Sınav Oluşturma, Deneme Analizi ve Eksik Konu Tespit Merkezi
          </h2>
          <p className="text-xs text-emerald-100/85 leading-relaxed">
            Deneme sınavlarından sonra kazanım bazlı eksik konular yapay zekâ ile
            otomatik tespit edilir. Öğrenciler konu kazanımlı ve Kolay / Orta / Zor
            etiketli kendi testlerini oluşturup takıldığı soruların video çözümünü
            izleyebilir.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!isStudentView && (
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-white/15 border border-white/25 text-white text-xs font-semibold focus:outline-none"
            >
              <option value="all" className="text-slate-900 bg-white">
                Tüm Öğrenciler ({students.length})
              </option>
              {students.map((s) => (
                <option
                  key={s.id}
                  value={s.id}
                  className="text-slate-900 bg-white"
                >
                  {s.name} ({s.examGroup})
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={() => setShowEvaluateModal((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#0b2e22] hover:bg-emerald-50 text-xs font-bold transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Yeni Sınav / Deneme Değerlendir</span>
          </button>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-200/80">
        {[
          {
            id: "exams",
            label: `Deneme Takibi & Sınav Sonuçları (${visibleExams.length})`,
            icon: <FileCheck2 className="w-3.5 h-3.5" />,
          },
          {
            id: "missing-topics",
            label: `AI Kazanım Bazlı Eksik Konu Analizi (${visibleMissingTopics.length})`,
            icon: <Sparkles className="w-3.5 h-3.5" />,
          },
          {
            id: "test-builder",
            label: "Kendi Deneme & Testini Oluştur (Kolay/Orta/Zor + Video Çözüm)",
            icon: <Layers className="w-3.5 h-3.5" />,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() =>
              setActiveTab(
                tab.id as "exams" | "missing-topics" | "test-builder"
              )
            }
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === tab.id
                ? "bg-[#0b2e22] text-white shadow-xs"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Modal Form: Evaluate / Create Exam */}
      {showEvaluateModal && (
        <form
          onSubmit={handleEvaluateSubmit}
          className="bg-white rounded-2xl border-2 border-[#0b2e22] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-[#0b2e22]">
                Yeni Deneme Sınavı Sonucu Gir & Yapay Zekâ Eksik Kazanım Analizi Üret
              </h4>
              <p className="text-xs text-slate-500">
                Doğru ve yanlış sayılarını girdiğinizde sistem netleri, yüzdelik dilimi
                ve eksik konuları otomatik hesaplar.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowEvaluateModal(false)}
              className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              Kapat
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={evalStudentId}
              onChange={(e) => setEvalStudentId(e.target.value)}
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#0b2e22]"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  Öğrenci: {s.name}
                </option>
              ))}
            </select>

            <input
              type="text"
              required
              value={evalTitle}
              onChange={(e) => setEvalTitle(e.target.value)}
              placeholder="Deneme Adı (Örn: EduMy Türkiye Geneli TYT #5)"
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0b2e22]"
            />

            <select
              value={evalType}
              onChange={(e) =>
                setEvalType(
                  e.target.value as "TYT" | "AYT" | "LGS" | "KPSS" | "DGS"
                )
              }
              className="text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#0b2e22]"
            >
              <option value="TYT">TYT Kurumsal Deneme</option>
              <option value="AYT">AYT Kurumsal Deneme</option>
              <option value="LGS">LGS Deneme Sınavı</option>
              <option value="KPSS">KPSS Deneme Sınavı</option>
              <option value="DGS">DGS Deneme Sınavı</option>
            </select>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <p className="text-[11px] font-bold text-[#0b2e22]">
                Türkçe (Doğru / Yanlış)
              </p>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={tC}
                  onChange={(e) => setTC(e.target.value)}
                  className="w-full text-xs px-2 py-1.5 rounded-lg border border-slate-200 bg-white"
                  placeholder="D"
                />
                <input
                  type="number"
                  value={tW}
                  onChange={(e) => setTW(e.target.value)}
                  className="w-full text-xs px-2 py-1.5 rounded-lg border border-slate-200 bg-white"
                  placeholder="Y"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <p className="text-[11px] font-bold text-[#0b2e22]">
                Matematik (Doğru / Yanlış)
              </p>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={mC}
                  onChange={(e) => setMC(e.target.value)}
                  className="w-full text-xs px-2 py-1.5 rounded-lg border border-slate-200 bg-white"
                  placeholder="D"
                />
                <input
                  type="number"
                  value={mW}
                  onChange={(e) => setMW(e.target.value)}
                  className="w-full text-xs px-2 py-1.5 rounded-lg border border-slate-200 bg-white"
                  placeholder="Y"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <p className="text-[11px] font-bold text-[#0b2e22]">
                Fen Bilimleri (D / Y)
              </p>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={fC}
                  onChange={(e) => setFC(e.target.value)}
                  className="w-full text-xs px-2 py-1.5 rounded-lg border border-slate-200 bg-white"
                  placeholder="D"
                />
                <input
                  type="number"
                  value={fW}
                  onChange={(e) => setFW(e.target.value)}
                  className="w-full text-xs px-2 py-1.5 rounded-lg border border-slate-200 bg-white"
                  placeholder="Y"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <p className="text-[11px] font-bold text-[#0b2e22]">
                Sosyal Bilimler (D / Y)
              </p>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={sC}
                  onChange={(e) => setSC(e.target.value)}
                  className="w-full text-xs px-2 py-1.5 rounded-lg border border-slate-200 bg-white"
                  placeholder="D"
                />
                <input
                  type="number"
                  value={sW}
                  onChange={(e) => setSW(e.target.value)}
                  className="w-full text-xs px-2 py-1.5 rounded-lg border border-slate-200 bg-white"
                  placeholder="Y"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
            >
              Sınavı Değerlendir & Eksik Konuları Tespit Et
            </button>
          </div>
        </form>
      )}

      {/* TAB 1: EXAM RESULTS & DENEME TAKİBİ */}
      {activeTab === "exams" && (
        <div className="space-y-4">
          {visibleExams.map((ex) => (
            <WidgetCard
              key={ex.id}
              title={ex.examTitle}
              subtitle={`Öğrenci: ${ex.studentName} • Tarih: ${ex.date} • Türkiye Geneli Dilim: ${ex.percentileRank}`}
              action={
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold">
                    Toplam: {ex.totalNet} Net ({ex.score} Puan)
                  </span>
                </div>
              }
            >
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {ex.subjects.map((sub) => (
                    <div
                      key={sub.subject}
                      className="p-3.5 rounded-xl bg-[#f6f8f7] border border-slate-200/70"
                    >
                      <p className="text-xs font-bold text-[#0b2e22]">
                        {sub.subject}
                      </p>
                      <div className="flex items-baseline justify-between mt-1">
                        <span className="text-lg font-extrabold text-[#165640]">
                          {sub.net} Net
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {sub.correct}D • {sub.wrong}Y • {sub.blank}B
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      Yapay Zekâ Tarafından Tespit Edilen Kazanım Bazlı Eksik Konular:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {ex.aiDetectedMissingTopics.map((tp) => (
                        <span
                          key={tp}
                          className="px-2.5 py-0.5 rounded-md bg-white border border-amber-200 text-[11px] font-semibold text-amber-900"
                        >
                          {tp}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("missing-topics")}
                    className="px-3.5 py-2 rounded-xl bg-[#0b2e22] text-white text-xs font-semibold hover:bg-[#165640] shrink-0 cursor-pointer"
                  >
                    Eksik Konu & Video Çözümlere Git →
                  </button>
                </div>
              </div>
            </WidgetCard>
          ))}
        </div>
      )}

      {/* TAB 2: AI MISSING TOPIC ANALYSIS & VIDEO SOLUTIONS */}
      {activeTab === "missing-topics" && (
        <WidgetCard
          title="Yapay Zekâ Destekli Kazanım Bazlı Eksik Konu Analizi"
          subtitle="Deneme sınavları sonucunda tespit edilen eksik kazanımlar, önerilen soru hedefleri ve video çözümleri"
        >
          <div className="space-y-3">
            {visibleMissingTopics.map((mt) => (
              <div
                key={mt.id}
                className="p-4 rounded-2xl bg-[#f6f8f7] border border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#0b2e22] text-white text-[10px] font-bold">
                      {mt.examType} • {mt.subject}
                    </span>
                    <span className="text-xs font-mono font-semibold text-slate-500">
                      Kazanım: {mt.topicCode}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        mt.severity === "Kritik Eksik"
                          ? "bg-rose-100 text-rose-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      <AlertTriangle className="w-3 h-3" />
                      {mt.severity} (Başarı: %{mt.accuracyRate})
                    </span>
                  </div>

                  <p className="text-sm font-bold text-[#0b2e22]">
                    {mt.studentName} — {mt.topicName}
                  </p>

                  <p className="text-xs text-slate-600">
                    Yapay Zekâ Reçetesi:{" "}
                    <strong>{mt.recommendedQuestionCount} soru çözümü</strong> +{" "}
                    <span>{mt.videoTitle} ({mt.videoDuration})</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveVideoItem({
                        title: mt.videoTitle || "Kazanım Video Çözümü",
                        subtitle: `${mt.examType} ${mt.subject} • ${mt.topicName}`,
                        steps: [
                          `1. Kazanım Özeti: ${mt.topicCode} - ${mt.topicName} temel kavram ve formül hatırlatması.`,
                          `2. Öğrencinin Denemede Hata Yaptığı Soru Tipi Analizi (Başarı oranı %${mt.accuracyRate} -> Hedef %85+).`,
                          `3. EduMy Orijinal Soru Havuzundan 5 Örnek Yeni Nesil Sorunun Tahta Üzerinde Çözümü.`,
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-50 text-[#0b2e22] border border-slate-300 text-xs font-bold cursor-pointer"
                  >
                    <Video className="w-3.5 h-3.5 text-[#165640]" />
                    <span>Video Çözümü İzle</span>
                  </button>

                  {mt.addedToWeeklyPlan ? (
                    <span className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Haftalık Plana Eklendi
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => addMissingTopicToWeeklyPlan(mt.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      <span>Haftalık Plana Ekle</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </WidgetCard>
      )}

      {/* TAB 3: STUDENT SELF-TEST BUILDER & VIDEO SOLUTION */}
      {activeTab === "test-builder" && (
        <WidgetCard
          title="Kazanım ve Zorluk Seviyesi Etiketli Online Test & Deneme Oluşturucu"
          subtitle="Öğrenciler 10.000+ orijinal EduMy sorusu içinden sınav, konu kazanımı ve zorluk seviyesi (Kolay / Orta / Zor) seçerek kendi testini oluşturabilir ve video çözümlerini izleyebilir"
          action={
            <button
              type="button"
              onClick={() => {
                setTestSubmitted(true);
                pushToast(
                  "Online Test Değerlendirildi",
                  "Yanıtlarınız kontrol edildi ve eksik kazanımlar için video çözümler aktif edildi."
                );
              }}
              className="px-4 py-2 rounded-xl bg-[#0b2e22] hover:bg-[#165640] text-white text-xs font-bold cursor-pointer"
            >
              Testi Bitir & Değerlendir
            </button>
          }
        >
          <div className="space-y-5">
            {/* Filters */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#f6f8f7] border border-slate-200/70">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-[#0b2e22]">
                  Sınav Grubu:
                </span>
                {(["Tümü", "TYT", "AYT", "LGS", "KPSS"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setBuilderExamType(t)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                      builderExamType === t
                        ? "bg-[#0b2e22] text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-[#0b2e22]">
                  Zorluk Seviyesi:
                </span>
                {(["Tümü", "Kolay", "Orta", "Zor"] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setBuilderDifficulty(d)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                      builderDifficulty === d
                        ? "bg-[#165640] text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-4">
              {filteredQuestions.map((q, idx) => {
                const picked = selectedAnswers[q.id];
                const isCorrect = picked === q.correctOptionIndex;
                return (
                  <div
                    key={q.id}
                    className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-4 shadow-2xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-[#0b2e22] text-white text-xs font-bold">
                          Soru {idx + 1}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">
                          {q.examType} • {q.subject} • {q.topic}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">
                          Kazanım: {q.kazanimCode}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            q.difficulty === "Zor"
                              ? "bg-rose-100 text-rose-700"
                              : q.difficulty === "Orta"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          Zorluk: {q.difficulty}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => openVideoForQuestion(q)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#f2f9f6] hover:bg-emerald-100 text-[#0b2e22] text-xs font-bold cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-[#0b2e22]" />
                        <span>Video Çözümü İzle</span>
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                      {q.questionText}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const letter = ["A", "B", "C", "D", "E"][optIdx];
                        const isSelected = picked === optIdx;
                        let styleClass =
                          "bg-[#f6f8f7] hover:bg-slate-100 text-slate-700 border-slate-200";
                        if (testSubmitted) {
                          if (optIdx === q.correctOptionIndex) {
                            styleClass =
                              "bg-emerald-100 text-emerald-900 border-emerald-400 font-bold";
                          } else if (isSelected) {
                            styleClass =
                              "bg-rose-100 text-rose-800 border-rose-300";
                          }
                        } else if (isSelected) {
                          styleClass =
                            "bg-[#0b2e22] text-white border-[#0b2e22] font-bold";
                        }

                        return (
                          <button
                            key={letter}
                            type="button"
                            onClick={() =>
                              setSelectedAnswers((prev) => ({
                                ...prev,
                                [q.id]: optIdx,
                              }))
                            }
                            className={`p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-center gap-2 ${styleClass}`}
                          >
                            <span className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center text-[10px] font-bold shrink-0">
                              {letter}
                            </span>
                            <span className="truncate">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {testSubmitted && picked !== undefined && (
                      <div
                        className={`p-3 rounded-xl text-xs font-semibold flex items-center justify-between ${
                          isCorrect
                            ? "bg-emerald-50 text-emerald-800"
                            : "bg-rose-50 text-rose-800"
                        }`}
                      >
                        <span>
                          {isCorrect
                            ? "Tebrikler! Doğru yanıtladınız."
                            : `Yanlış yanıt. Doğru seçenek: ${
                                ["A", "B", "C", "D", "E"][q.correctOptionIndex]
                              }.`}
                        </span>
                        <button
                          type="button"
                          onClick={() => openVideoForQuestion(q)}
                          className="underline font-bold cursor-pointer"
                        >
                          Tahta Video Çözümünü Aç →
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </WidgetCard>
      )}

      {/* Video Solution Player Modal */}
      {activeVideoItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-2xl w-full overflow-hidden shadow-2xl">
            <div className="bg-[#0b2e22] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                  <Play className="w-5 h-5 fill-emerald-300 text-emerald-300" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">{activeVideoItem.title}</h4>
                  <p className="text-[11px] text-emerald-200">
                    {activeVideoItem.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideoItem(null)}
                className="text-xs text-emerald-200 hover:text-white cursor-pointer"
              >
                Kapat ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="rounded-2xl bg-[#071f17] text-emerald-100 p-5 font-mono text-xs space-y-2.5 border border-emerald-800">
                <p className="text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
                  ● EDUMY AKILLI TAHTA VİDEO ÇÖZÜM AKIŞI
                </p>
                {activeVideoItem.steps.map((st) => (
                  <p key={st} className="leading-relaxed">
                    {st}
                  </p>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-slate-500">
                  Kazanım pekiştirme videosu izlendi olarak kaydedildi.
                </span>
                <button
                  type="button"
                  onClick={() => setActiveVideoItem(null)}
                  className="px-4 py-2 rounded-xl bg-[#0b2e22] text-white text-xs font-bold cursor-pointer"
                >
                  Tamamlandı
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
