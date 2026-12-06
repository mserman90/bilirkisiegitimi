import { useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileDown,
  FileText,
  Printer,
  RotateCcw,
  Save,
  Wand2,
} from 'lucide-react';
import {
  EMPTY_WIZARD_STEPS,
  REPORT_EXAMPLES,
  WIZARD_STEPS,
  mapExampleToWizardSteps,
} from '../data/templatesAndExamples';
import { HMK_CRITERIA } from '../data/legalAndReference';
import type { SavedReport, SectionId, UserProfile, WizardStepData } from '../types/portal';

interface ReportWizardSectionProps {
  selectedTemplateIndex: number;
  onSelectTemplateIndex: (index: number) => void;
  stepsData: WizardStepData;
  onChangeStepsData: (data: WizardStepData) => void;
  reportTitle: string;
  onChangeReportTitle: (title: string) => void;
  editingReportId: string | null;
  loadedExampleIndex: number | null;
  onLoadExampleIntoWizard: (index: number) => void;
  onClearLoadedExample: () => void;
  onSaveReport: (report: Omit<SavedReport, 'id' | 'updatedAt'>, existingId?: string | null) => void;
  onSendToScanner: (compiledText: string) => void;
  onNavigate: (section: SectionId) => void;
  profile: UserProfile;
  onNotify: (msg: string) => void;
}

export function compileReportPlainText(
  title: string,
  templateName: string,
  steps: WizardStepData,
  profile: UserProfile,
): string {
  const lines = [
    'T.C.',
    'BİLİRKİŞİ RAPORU TASLAĞI (HMK m.279 UYUMLU ÇALIŞMA FORMATI)',
    '============================================================',
    `Rapor Başlığı : ${title || templateName}`,
    `Konu Şablonu  : ${templateName}`,
    profile.fullName
      ? `Bilirkişi     : ${profile.fullName} (${profile.specialty}${profile.chamberNo ? ` · Sicil: ${profile.chamberNo}` : ''})`
      : 'Bilirkişi     : [Ad Soyad / Uzmanlık Alanı / Sicil No]',
    '',
    '1. KÜNYE VE GÖREVLENDİRME BİLGİLERİ',
    steps.kunye || '[Henüz doldurulmadı]',
    '',
    '2. TARAFLAR VE İNCELENEN BELGELER',
    steps.taraflar || '[Henüz doldurulmadı]',
    '',
    '3. İNCELEME KONUSU VE MAHKEME SORULARI',
    steps.konu || '[Henüz doldurulmadı]',
    '',
    '4. İNCELEME YÖNTEMİ',
    steps.yontem || '[Henüz doldurulmadı]',
    '',
    '5. MADDİ TESPİTLER',
    steps.tespit || '[Henüz doldurulmadı]',
    '',
    '6. TEKNİK HESAPLAMA VE GEREKÇELİ GÖRÜŞ',
    steps.gorus || '[Henüz doldurulmadı]',
    '',
    '7. SONUÇ, TARAFSIZLIK BEYANI, TARİH VE İMZA',
    steps.sonucImza || '[Henüz doldurulmadı]',
  ];
  return lines.join('\n');
}

export function evaluateWizardHmkScore(steps: WizardStepData): { score: number; completedSteps: number } {
  const keys = Object.keys(steps) as (keyof WizardStepData)[];
  const filledSteps = keys.filter((k) => steps[k].trim().length >= 25).length;
  const fullText = keys.map((k) => steps[k]).join(' ').toLowerCase();

  let criterionMatches = 0;
  HMK_CRITERIA.forEach((c) => {
    if (c.keywords.some((kw) => fullText.includes(kw))) {
      criterionMatches += 1;
    }
  });

  // Base 10 + up to 55 from filled steps + up to 35 from HMK criterion coverage
  const raw = 10 + Math.round((filledSteps / 7) * 55) + Math.round((criterionMatches / HMK_CRITERIA.length) * 35);
  return { score: Math.min(100, raw), completedSteps: filledSteps };
}

export function ReportWizardSection({
  selectedTemplateIndex,
  onSelectTemplateIndex,
  stepsData,
  onChangeStepsData,
  reportTitle,
  onChangeReportTitle,
  editingReportId,
  loadedExampleIndex,
  onLoadExampleIntoWizard,
  onClearLoadedExample,
  onSaveReport,
  onSendToScanner,
  onNavigate,
  profile,
  onNotify,
}: ReportWizardSectionProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [disciplineFilter, setDisciplineFilter] = useState<'all' | 'ziraat' | 'gida' | 'veteriner'>('all');

  const disciplineLabelMap = {
    ziraat: 'Ziraat Mühendisliği',
    gida: 'Gıda Mühendisliği',
    veteriner: 'Veteriner Hekimlik',
  } as const;

  const currentExample = REPORT_EXAMPLES[selectedTemplateIndex] ?? REPORT_EXAMPLES[0];
  const currentStep = WIZARD_STEPS[activeStepIndex];

  const { score, completedSteps } = useMemo(() => evaluateWizardHmkScore(stepsData), [stepsData]);

  const compiledText = useMemo(
    () => compileReportPlainText(reportTitle, currentExample.templateName, stepsData, profile),
    [reportTitle, currentExample.templateName, stepsData, profile],
  );

  const visibleTemplates = useMemo(() => {
    return REPORT_EXAMPLES.filter((ex) =>
      disciplineFilter === 'all' ? true : ex.discipline === disciplineFilter,
    );
  }, [disciplineFilter]);

  const handleFieldChange = (value: string) => {
    onChangeStepsData({
      ...stepsData,
      [currentStep.key]: value,
    });
  };

  const handleGenerateStructuredDraft = () => {
    const draft = mapExampleToWizardSteps(currentExample);
    if (profile.fullName) {
      draft.kunye = `${currentExample.courtMeta.replace(/B\.1|B\.2|B\.3/, profile.fullName)}\nGörevlendirme Tarihi: [GG.AA.YYYY] · Keşif Tarihi: [GG.AA.YYYY] · Sicil: ${profile.chamberNo || '[Sicil No]'}`;
      draft.sonucImza = draft.sonucImza.replace(
        '[Ad Soyad / Sicil No]',
        `${profile.fullName}${profile.chamberNo ? ` / ${profile.chamberNo}` : ''}`,
      );
    }
    onChangeStepsData(draft);
    if (!reportTitle.trim()) {
      onChangeReportTitle(`${currentExample.templateName} — Çalışma Taslağı`);
    }
    onNotify(`"${currentExample.templateName}" için 7 adımlı yapılandırılmış taslak oluşturuldu. Kendi verilerinizle güncelleyin.`);
  };

  const handleSave = () => {
    const finalTitle = reportTitle.trim() || `${currentExample.templateName} Rapor Taslağı`;
    onSaveReport(
      {
        title: finalTitle,
        templateIndex: selectedTemplateIndex,
        templateName: currentExample.templateName,
        hmkScore: score,
        steps: stepsData,
      },
      editingReportId,
    );
  };

  const handleCopyPreview = async () => {
    try {
      await navigator.clipboard.writeText(compiledText);
      onNotify('Rapor taslağı panoya kopyalandı.');
    } catch {
      onNotify('Kopyalama için önizleme metnini seçip Ctrl+C kullanabilirsiniz.');
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([compiledText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(reportTitle || currentExample.slug).toLowerCase().replace(/\s+/g, '-')}-rapor-taslagi.txt`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Rapor taslağı metin dosyası olarak indirildi.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-forest-900">Akıllı Rapor Sihirbazı — 7 Adım</h1>
          <p className="text-sm text-ink-muted mt-1">
            20 branş şablonu (8 Ziraat · 6 Gıda Mühendisliği · 6 Veteriner Hekimlik) · Tüm adımlar tarayıcınızda düzenlenebilir ve kaydedilebilir.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              onChangeStepsData(EMPTY_WIZARD_STEPS);
              onChangeReportTitle('');
              onClearLoadedExample();
              setActiveStepIndex(0);
              onNotify('Sihirbaz alanları temizlendi.');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-ink-muted hover:text-ink border border-hairline rounded-lg bg-surface cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Temizle</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{editingReportId ? 'Değişiklikleri Kaydet' : 'Raporu Kaydet'}</span>
          </button>
        </div>
      </div>

      {/* Warning Notice */}
      <div className="no-print bg-harvest-50 border border-harvest-500/40 rounded-xl p-4 text-xs text-ink leading-relaxed">
        <span className="font-semibold text-harvest-700">Çalışma ve Gizlilik Notu:</span> 20 şablonun her biri için
        eğitim amaçlı kurgusal örnek tek tıkla 7 adıma yüklenebilir. Gerçek dosyalarda kendi keşif ve ölçüm
        verilerinizle değiştirin; TC kimlik no ve hassas kişisel verileri girmeyin.
      </div>

      {/* Template Selector */}
      <section className="no-print bg-surface border border-hairline rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-forest-900">1. Konu Şablonu Seçimi (20 Şablon)</h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Seçili şablon: <span className="font-medium text-ink">{currentExample.templateName}</span> ·{' '}
              {disciplineLabelMap[currentExample.discipline]}
            </p>
          </div>
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-canvas rounded-lg border border-hairline shrink-0">
            {[
              { id: 'all' as const, label: 'Tümü (20)' },
              { id: 'ziraat' as const, label: 'Ziraat (8)' },
              { id: 'gida' as const, label: 'Gıda (6)' },
              { id: 'veteriner' as const, label: 'Veteriner (6)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDisciplineFilter(tab.id)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  disciplineFilter === tab.id
                    ? 'bg-surface text-forest-900 shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {visibleTemplates.map((ex) => {
            const idx = ex.id - 1;
            const selected = idx === selectedTemplateIndex;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => onSelectTemplateIndex(idx)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'bg-forest-900 text-white border-forest-900'
                    : 'bg-canvas text-ink border-hairline hover:border-forest-700/50'
                }`}
              >
                {ex.id}. {ex.templateName}
              </button>
            );
          })}
        </div>

        <div className="pt-3 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex-1">
            <label htmlFor="wizard-report-title" className="block text-xs font-medium text-ink-muted mb-1">
              Rapor Çalışma Başlığı
            </label>
            <input
              id="wizard-report-title"
              type="text"
              value={reportTitle}
              onChange={(e) => onChangeReportTitle(e.target.value)}
              placeholder={`Örn: ${currentExample.templateName} Teknik İnceleme Raporu`}
              className="w-full px-3 py-2 text-sm bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:pt-5 shrink-0">
            <button
              type="button"
              onClick={() => onLoadExampleIntoWizard(selectedTemplateIndex)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-forest-950 bg-harvest-500 hover:bg-[#D49D35] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Örnek {currentExample.id}’i 7 Adıma Yükle</span>
            </button>
            <button
              type="button"
              onClick={handleGenerateStructuredDraft}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-forest-900 bg-forest-50 hover:bg-forest-100 border border-forest-700/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Şablon Taslağı Doldur</span>
            </button>
          </div>
        </div>

        {loadedExampleIndex !== null && (
          <div className="bg-forest-50 border border-forest-700/20 rounded-lg p-3.5 text-xs text-ink flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="font-semibold text-forest-900">
                Örnek {REPORT_EXAMPLES[loadedExampleIndex].id} yüklendi:
              </span>{' '}
              {REPORT_EXAMPLES[loadedExampleIndex].title}. Tüm 7 adım düzenlenebilir metin olarak dolduruldu. Gerçek
              dosyanızda tüm kurgusal sayıları kendi tespitlerinizle değiştirin.
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('examples')}
                className="text-forest-800 underline underline-offset-2 font-medium cursor-pointer"
              >
                Tüm Örnekler
              </button>
              <button
                type="button"
                onClick={onClearLoadedExample}
                className="text-ink-muted hover:text-ink font-medium cursor-pointer"
              >
                Notu Kapat
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Live HMK 279 Compliance Bar */}
      <section className="no-print bg-surface border border-hairline rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-forest-900">Canlı HMK m.279 Rehber Göstergesi</span>
            <span className="font-mono tabular-nums font-semibold text-forest-900">
              %{score} · {completedSteps}/7 adım dolu
            </span>
          </div>
          <div className="w-full h-2.5 bg-canvas rounded-full overflow-hidden border border-hairline">
            <div
              className="h-full bg-forest-800 transition-all duration-200"
              style={{ width: `${score}%` }}
            />
          </div>
          <p className="text-xs text-ink-muted mt-1.5">
            Gösterge bilgilendiricidir; resmî uygunluk kararı yerine geçmez.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSendToScanner(compiledText)}
          className="px-4 py-2 text-xs font-semibold text-forest-900 bg-canvas hover:bg-forest-50 border border-hairline rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Tam Metni HMK 279’da Tara
        </button>
      </section>

      {/* 7-Step Stepper & Active Editor */}
      <section className="no-print bg-surface border border-hairline rounded-xl overflow-hidden">
        {/* Step Navigation Bar */}
        <div className="border-b border-hairline bg-canvas/70 p-3 flex items-center gap-1.5 overflow-x-auto">
          {WIZARD_STEPS.map((step) => {
            const active = step.index === activeStepIndex;
            const filled = stepsData[step.key].trim().length >= 25;
            return (
              <button
                key={step.key}
                type="button"
                onClick={() => setActiveStepIndex(step.index)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-forest-900 text-white'
                    : filled
                      ? 'bg-forest-50 text-forest-900 border border-forest-700/20 hover:bg-forest-100'
                      : 'text-ink-muted hover:text-ink hover:bg-surface'
                }`}
              >
                <span className="font-mono tabular-nums">{step.index + 1}.</span>
                <span>{step.title}</span>
                {filled && !active && <Check className="w-3.5 h-3.5 text-forest-700" />}
              </button>
            );
          })}
        </div>

        {/* Step Body */}
        <div className="p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <p className="text-xs font-mono tabular-nums text-ink-muted">
                Adım {currentStep.index + 1} / {WIZARD_STEPS.length} · Şablon: {currentExample.templateName}
              </p>
              <h2 className="font-serif text-2xl font-semibold text-forest-900 mt-1">{currentStep.title}</h2>
            </div>
            <div className="text-xs text-ink-muted sm:text-right max-w-sm">
              <span className="font-semibold text-ink">Sık Hata Uyarısı ({currentExample.branchLabel}):</span>{' '}
              {currentExample.commonMistake}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 space-y-2">
              <label htmlFor="wizard-step-textarea" className="block text-xs font-semibold text-ink">
                Bu bölüm için rapor metniniz
              </label>
              <textarea
                id="wizard-step-textarea"
                rows={8}
                value={stepsData[currentStep.key]}
                onChange={(e) => handleFieldChange(e.target.value)}
                placeholder={currentStep.placeholder}
                className="w-full p-3.5 text-sm leading-relaxed bg-canvas border border-hairline rounded-xl focus:outline-2 focus:outline-forest-800 resize-y"
              />
            </div>

            <div className="lg:col-span-4 space-y-4 bg-canvas border border-hairline rounded-xl p-4">
              <div>
                <p className="text-xs font-semibold text-forest-900">Bölüm Rehberi</p>
                <p className="text-xs text-ink-muted mt-1 leading-relaxed">{currentStep.guidance}</p>
              </div>
              <div className="pt-3 border-t border-hairline">
                <p className="text-xs font-semibold text-forest-900">Önerilen Belge Dayanağı</p>
                <p className="text-xs text-ink-muted mt-1 leading-relaxed">{currentStep.evidenceHint}</p>
              </div>
              <div className="pt-3 border-t border-hairline">
                <p className="text-xs font-semibold text-forest-900">Seçili Branş Dayanak Belgeleri</p>
                <p className="text-xs text-ink-muted mt-1 leading-relaxed">{currentExample.documents}</p>
              </div>
            </div>
          </div>

          {/* Step Footer Controls */}
          <div className="pt-4 border-t border-hairline flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={activeStepIndex === 0}
              onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-ink border border-hairline rounded-lg hover:bg-canvas disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Önceki Adım</span>
            </button>

            <div className="flex items-center gap-2">
              {activeStepIndex < WIZARD_STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setActiveStepIndex((i) => Math.min(WIZARD_STEPS.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg cursor-pointer"
                >
                  <span>Sonraki Adım</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-semibold text-forest-950 bg-harvest-500 hover:bg-[#D49D35] rounded-lg cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Raporu Kaydet</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Full Printable Preview Sheet (always available below wizard or highlighted on Step 7) */}
      <section className="print-sheet bg-surface border border-hairline rounded-xl p-6 sm:p-8 space-y-5">
        <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-hairline">
          <div>
            <h2 className="font-serif text-xl font-semibold text-forest-900">Bilirkişi Raporu Canlı Önizleme</h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Yazdır / PDF çıktısı yalnızca bu rapor belgesini temiz sayfa düzeninde verir.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyPreview}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink border border-hairline rounded-lg hover:bg-canvas cursor-pointer whitespace-nowrap"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Kopyala</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink border border-hairline rounded-lg hover:bg-canvas cursor-pointer whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>TXT İndir</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Yazdır / PDF</span>
            </button>
          </div>
        </div>

        <div className="space-y-5 text-sm leading-relaxed text-ink">
          <div className="text-center pb-4 border-b border-hairline">
            <p className="text-xs font-semibold tracking-wider text-ink-muted">T.C. BİLİRKİŞİ RAPORU ÇALIŞMA TASLAĞI</p>
            <h3 className="font-serif text-xl font-semibold text-forest-900 mt-1">
              {reportTitle || `${currentExample.templateName} — Teknik İnceleme Raporu`}
            </h3>
            <p className="text-xs text-ink-muted mt-1">
              Branş Şablonu: {currentExample.templateName} · HMK m.279 Rehber Puanı: %{score}
            </p>
          </div>

          {WIZARD_STEPS.map((step) => (
            <div key={step.key} className="space-y-1">
              <h4 className="text-xs font-bold text-forest-900 tracking-wide">
                {step.index + 1}. {step.title.toUpperCase()}
              </h4>
              <p className="whitespace-pre-wrap text-sm text-ink/90">
                {stepsData[step.key].trim() || (
                  <span className="text-ink-muted italic">Bu bölüm henüz doldurulmadı.</span>
                )}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
