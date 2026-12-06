import { useState } from 'react';
import { Copy, Edit3, FolderOpen, Printer, Trash2 } from 'lucide-react';
import { WIZARD_STEPS } from '../data/templatesAndExamples';
import { compileReportPlainText } from './ReportWizardSection';
import type { SavedReport, UserProfile } from '../types/portal';

interface SavedReportsSectionProps {
  reports: SavedReport[];
  onEditReport: (report: SavedReport) => void;
  onDeleteReport: (id: string) => void;
  onStartNewReport: () => void;
  profile: UserProfile;
  onNotify: (msg: string) => void;
}

export function SavedReportsSection({
  reports,
  onEditReport,
  onDeleteReport,
  onStartNewReport,
  profile,
  onNotify,
}: SavedReportsSectionProps) {
  const [selectedId, setSelectedId] = useState<string | null>(reports[0]?.id ?? null);
  const selectedReport = reports.find((r) => r.id === selectedId) ?? reports[0] ?? null;

  const handleCopy = async (report: SavedReport) => {
    const text = compileReportPlainText(report.title, report.templateName, report.steps, profile);
    try {
      await navigator.clipboard.writeText(text);
      onNotify(`"${report.title}" metni panoya kopyalandı.`);
    } catch {
      onNotify('Panoya kopyalama tarayıcı tarafından engellendi.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-forest-900">Kayıtlı Raporlarım ve Yazdır / PDF</h1>
          <p className="text-sm text-ink-muted mt-1">
            Rapor Sihirbazı’ndan kaydettiğiniz tüm taslaklar bu tarayıcıda saklanır; tekrar düzenlenebilir, silinebilir ve yazdırılabilir.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {selectedReport && (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-forest-900 bg-surface border border-hairline hover:bg-forest-50 rounded-lg cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Seçili Raporu Yazdır / PDF</span>
            </button>
          )}
          <button
            type="button"
            onClick={onStartNewReport}
            className="px-4 py-2 text-xs font-semibold text-forest-950 bg-harvest-500 hover:bg-[#D49D35] rounded-lg cursor-pointer whitespace-nowrap"
          >
            Yeni Rapor Başlat
          </button>
        </div>
      </div>

      {reports.length === 0 ? (
        <div className="no-print bg-surface border border-hairline rounded-2xl p-10 text-center space-y-3">
          <FolderOpen className="w-8 h-8 text-ink-muted mx-auto" />
          <h2 className="font-serif text-xl font-semibold text-forest-900">Henüz kayıtlı raporunuz yok</h2>
          <p className="text-sm text-ink-muted max-w-md mx-auto">
            Rapor Sihirbazı’nda 20 şablondan birini seçip adımları doldurduktan sonra “Raporu Kaydet” butonuna basın.
          </p>
          <button
            type="button"
            onClick={onStartNewReport}
            className="mt-2 px-5 py-2.5 text-sm font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg cursor-pointer"
          >
            İlk Raporunuzu Oluşturun
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Reports List */}
          <div className="no-print lg:col-span-5 bg-surface border border-hairline rounded-xl divide-y divide-hairline overflow-hidden">
            {reports.map((report) => {
              const isSelected = selectedReport?.id === report.id;
              return (
                <div
                  key={report.id}
                  onClick={() => setSelectedId(report.id)}
                  className={`p-4 cursor-pointer transition-colors ${
                    isSelected ? 'bg-forest-50' : 'hover:bg-canvas/70'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-forest-900 truncate">{report.title}</p>
                      <p className="text-xs text-ink-muted mt-1">
                        <span>{report.templateName}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{report.updatedAt}</span>
                      </p>
                    </div>
                    <span className="font-mono tabular-nums text-xs font-semibold text-forest-900 shrink-0">
                      %{report.hmkScore}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditReport(report);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-forest-900 bg-surface border border-hairline hover:border-forest-700 rounded-md cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Sihirbazda Düzenle</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopy(report);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-ink-muted hover:text-ink border border-hairline rounded-md cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      <span>Kopyala</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteReport(report.id);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#B91C1C] hover:bg-red-50 border border-hairline rounded-md cursor-pointer ml-auto"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Sil</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Printable Preview of Selected Report */}
          {selectedReport && (
            <div className="print-sheet lg:col-span-7 bg-surface border border-hairline rounded-xl p-6 sm:p-8 space-y-5">
              <div className="pb-4 border-b border-hairline">
                <p className="text-xs text-ink-muted">
                  <span>{selectedReport.templateName}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">Son kayıt: {selectedReport.updatedAt}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">HMK Puanı: %{selectedReport.hmkScore}</span>
                </p>
                <h2 className="font-serif text-2xl font-semibold text-forest-900 mt-1">{selectedReport.title}</h2>
              </div>

              {WIZARD_STEPS.map((step) => (
                <div key={step.key} className="space-y-1">
                  <h3 className="text-xs font-bold text-forest-900">
                    {step.index + 1}. {step.title.toUpperCase()}
                  </h3>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap text-ink/90">
                    {selectedReport.steps[step.key].trim() || (
                      <span className="text-ink-muted italic">Doldurulmadı.</span>
                    )}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
