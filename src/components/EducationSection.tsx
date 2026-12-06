import { useState } from 'react';
import { CheckCircle2, Circle, Eye, EyeOff } from 'lucide-react';
import { EDUCATION_MODULES } from '../data/legalAndReference';

interface EducationSectionProps {
  completedLessonIds: string[];
  onToggleLessonComplete: (lessonId: string) => void;
}

export function EducationSection({ completedLessonIds, onToggleLessonComplete }: EducationSectionProps) {
  const [selectedModuleId, setSelectedModuleId] = useState<string>(EDUCATION_MODULES[0].id);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(EDUCATION_MODULES[0].lessons[0].id);
  const [showAnswer, setShowAnswer] = useState(false);

  const activeModule = EDUCATION_MODULES.find((m) => m.id === selectedModuleId) ?? EDUCATION_MODULES[0];
  const activeLesson =
    activeModule.lessons.find((l) => l.id === selectedLessonId) ?? activeModule.lessons[0];

  const totalLessons = EDUCATION_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedCount = completedLessonIds.length;
  const overallPct = Math.round((completedCount / totalLessons) * 100);
  const isLessonDone = completedLessonIds.includes(activeLesson.id);

  const handleSelectModule = (modId: string) => {
    const mod = EDUCATION_MODULES.find((m) => m.id === modId) ?? EDUCATION_MODULES[0];
    setSelectedModuleId(mod.id);
    setSelectedLessonId(mod.lessons[0].id);
    setShowAnswer(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-forest-900">Eğitim Modülleri — 6 Modül, 23 Ders</h1>
          <p className="text-sm text-ink-muted mt-1">
            Modül sonu kontrol soruları ile pratik yapın; ders ilerlemeniz bu tarayıcıda kalıcı olarak kaydedilir.
          </p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs text-ink-muted">Tamamlanma</p>
          <p className="font-mono tabular-nums text-lg font-semibold text-forest-900">
            {completedCount}/{totalLessons} ders · %{overallPct}
          </p>
        </div>
      </div>

      <div className="bg-harvest-50 border border-harvest-500/40 rounded-xl p-4 text-xs text-ink leading-relaxed">
        <span className="font-semibold text-harvest-700">Bilgilendirme:</span> Bu eğitim modülleri kişisel mesleki
        hazırlık ve tekrar amaçlıdır; resmî bilirkişilik temel eğitimi, sertifika veya yetki belgesi yerine geçmez.
      </div>

      {/* 6 Modules Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {EDUCATION_MODULES.map((mod) => {
          const modDone = mod.lessons.filter((l) => completedLessonIds.includes(l.id)).length;
          const active = mod.id === activeModule.id;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => handleSelectModule(mod.id)}
              className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                active
                  ? 'bg-forest-900 text-white border-forest-900'
                  : 'bg-surface text-ink border-hairline hover:border-forest-700/50'
              }`}
            >
              <p className={`text-xs font-mono tabular-nums ${active ? 'text-harvest-100' : 'text-ink-muted'}`}>
                Modül 0{mod.number} · {mod.level} · {mod.lessons.length} ders · {mod.totalMinutes} dk
              </p>
              <h2 className={`font-serif text-lg font-semibold mt-1 ${active ? 'text-white' : 'text-forest-900'}`}>
                {mod.title}
              </h2>
              <p className={`text-xs mt-1.5 leading-relaxed ${active ? 'text-white/80' : 'text-ink-muted'}`}>
                {mod.summary}
              </p>
              <p
                className={`text-xs font-mono tabular-nums mt-3 pt-2.5 border-t ${
                  active ? 'border-white/15 text-harvest-100' : 'border-hairline text-forest-800'
                }`}
              >
                İlerleme: {modDone} / {mod.lessons.length} ders tamamlandı
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Module Lessons + Lesson Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 bg-surface border border-hairline rounded-xl overflow-hidden">
          <div className="px-4 py-3.5 bg-canvas/70 border-b border-hairline">
            <p className="text-xs text-ink-muted">Modül 0{activeModule.number} Dersleri</p>
            <h3 className="font-serif text-base font-semibold text-forest-900 mt-0.5">{activeModule.title}</h3>
          </div>
          <div className="divide-y divide-hairline">
            {activeModule.lessons.map((lesson, idx) => {
              const done = completedLessonIds.includes(lesson.id);
              const selected = lesson.id === activeLesson.id;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => {
                    setSelectedLessonId(lesson.id);
                    setShowAnswer(false);
                  }}
                  className={`w-full px-4 py-3.5 flex items-start gap-2.5 text-left transition-colors cursor-pointer ${
                    selected ? 'bg-forest-50' : 'hover:bg-canvas/50'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] mt-0.5 shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-ink-muted/50 mt-0.5 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-forest-900 leading-snug">
                      {idx + 1}. {lesson.title}
                    </p>
                    <p className="text-[11px] font-mono tabular-nums text-ink-muted mt-0.5">
                      {lesson.durationMin} dk · {done ? 'Tamamlandı' : 'Devam ediyor'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <article className="lg:col-span-8 bg-surface border border-hairline rounded-xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-hairline">
            <div>
              <p className="text-xs text-ink-muted">
                <span>{activeModule.title}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{activeLesson.durationMin} dk</span>
              </p>
              <h3 className="font-serif text-2xl font-semibold text-forest-900 mt-1">{activeLesson.title}</h3>
            </div>

            <button
              type="button"
              onClick={() => onToggleLessonComplete(activeLesson.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isLessonDone
                  ? 'bg-forest-50 text-forest-900 border border-forest-700/30 hover:bg-forest-100'
                  : 'bg-forest-900 text-white hover:bg-forest-800'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isLessonDone ? 'Tamamlandı (Geri Al)' : 'Dersi Tamamla'}</span>
            </button>
          </div>

          <div className="space-y-4 text-sm leading-relaxed">
            <div>
              <h4 className="text-xs font-semibold text-forest-900">Öğrenme Çıktısı</h4>
              <p className="mt-1 text-ink">{activeLesson.outcomes}</p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-forest-900">Ders Bölümleri</h4>
              <ol className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-ink">
                {activeLesson.sections.map((sec, idx) => (
                  <li key={sec} className="flex items-baseline gap-2">
                    <span className="font-mono tabular-nums text-xs text-forest-800 font-semibold">{idx + 1}.</span>
                    <span>{sec}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-forest-50 border border-forest-700/20 rounded-xl p-4">
              <h4 className="text-xs font-semibold text-forest-900">Uygulama Notu</h4>
              <p className="mt-1 text-sm text-ink">{activeLesson.practiceNote}</p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-forest-900">Ana Noktalar</h4>
              <p className="mt-1 text-ink-muted">{activeLesson.keyPoints.join(' · ')}</p>
            </div>

            {/* Interactive Check Question */}
            <div className="pt-4 border-t border-hairline space-y-3">
              <h4 className="text-xs font-semibold text-forest-900">Ders Sonu Kontrol Sorusu</h4>
              <p className="text-sm font-medium text-ink">{activeLesson.question}</p>
              <button
                type="button"
                onClick={() => setShowAnswer((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-forest-950 bg-harvest-500 hover:bg-[#D49D35] rounded-lg cursor-pointer"
              >
                {showAnswer ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showAnswer ? 'Cevabı Gizle' : 'Cevabı Göster'}</span>
              </button>
              {showAnswer && (
                <div className="bg-canvas border border-hairline rounded-lg p-4 text-sm text-ink leading-relaxed">
                  <span className="font-semibold text-forest-900">Doğru Yaklaşım: </span>
                  {activeLesson.answer}
                </div>
              )}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
