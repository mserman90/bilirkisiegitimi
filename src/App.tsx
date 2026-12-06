import { useCallback, useEffect, useState } from 'react';
import { ArchiveSection } from './components/ArchiveSection';
import { CaseLawSection } from './components/CaseLawSection';
import { ChecklistSection } from './components/ChecklistSection';
import { EducationSection } from './components/EducationSection';
import { ExamplesSection } from './components/ExamplesSection';
import { GuideSection, LegalSection } from './components/GuideAndLegalSection';
import { HmkScannerSection } from './components/HmkScannerSection';
import { KnowledgeSection } from './components/KnowledgeSection';
import { Layout } from './components/Layout';
import { LegislationSection } from './components/LegislationSection';
import { OverviewSection } from './components/OverviewSection';
import { ProfileSection } from './components/ProfileSection';
import { ReportWizardSection } from './components/ReportWizardSection';
import { SavedReportsSection } from './components/SavedReportsSection';
import { TablesAndCalculatorSection } from './components/TablesAndCalculatorSection';
import { UyapSection } from './components/UyapSection';
import { CHECKLIST_ITEMS, EDUCATION_MODULES } from './data/legalAndReference';
import {
  EMPTY_WIZARD_STEPS,
  REPORT_EXAMPLES,
  mapExampleToWizardSteps,
} from './data/templatesAndExamples';
import { useLocalStorage } from './hooks/useLocalStorage';
import type {
  ArchiveEntry,
  HmkScanResult,
  LegalConsent,
  SavedReport,
  SectionId,
  UserProfile,
  WizardStepData,
} from './types/portal';

const DEFAULT_PROFILE: UserProfile = {
  fullName: '',
  role: 'Bilirkişi — Ziraat Mühendisi',
  specialty: 'Tarla Bitkileri',
  chamberNo: '',
};

const TOTAL_LESSONS = EDUCATION_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('overview');

  // Persistent domain states (strictly local to user's browser)
  const [profile, setProfile] = useLocalStorage<UserProfile>('zb_profile_v1', DEFAULT_PROFILE);
  const [savedReports, setSavedReports] = useLocalStorage<SavedReport[]>('zb_reports_v1', []);
  const [scanHistory, setScanHistory] = useLocalStorage<HmkScanResult[]>('zb_scans_v1', []);
  const [checklistMap, setChecklistMap] = useLocalStorage<Record<string, boolean>>('zb_checklist_v1', {});
  const [completedLessons, setCompletedLessons] = useLocalStorage<string[]>('zb_lessons_v1', []);
  const [archiveEntries, setArchiveEntries] = useLocalStorage<ArchiveEntry[]>('zb_archive_v1', []);
  const [legalConsent, setLegalConsent] = useLocalStorage<LegalConsent | null>('zb_consent_v1', null);

  // Active Wizard & Scanner working state
  const [selectedTemplateIndex, setSelectedTemplateIndex] = useState<number>(0);
  const [wizardSteps, setWizardSteps] = useState<WizardStepData>(EMPTY_WIZARD_STEPS);
  const [wizardTitle, setWizardTitle] = useState<string>('');
  const [editingReportId, setEditingReportId] = useState<string | null>(null);
  const [loadedExampleIndex, setLoadedExampleIndex] = useState<number | null>(null);
  const [scannerInputText, setScannerInputText] = useState<string>('');

  // Accessible Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleStartNewReport = useCallback(() => {
    setEditingReportId(null);
    setLoadedExampleIndex(null);
    setWizardTitle('');
    setWizardSteps(EMPTY_WIZARD_STEPS);
    setActiveSection('wizard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLoadExampleIntoWizard = useCallback(
    (index: number) => {
      const ex = REPORT_EXAMPLES[index] ?? REPORT_EXAMPLES[0];
      setSelectedTemplateIndex(index);
      setEditingReportId(null);
      setLoadedExampleIndex(index);
      setWizardTitle(`${ex.templateName} — Örnek ${ex.id} Taslağı`);
      setWizardSteps(mapExampleToWizardSteps(ex));
      setActiveSection('wizard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      notify(`Örnek ${ex.id} (${ex.branchLabel}) 7 adımlı Rapor Sihirbazı’na yüklendi.`);
    },
    [notify],
  );

  const handleSaveReport = useCallback(
    (data: Omit<SavedReport, 'id' | 'updatedAt'>, existingId?: string | null) => {
      const now = new Date().toLocaleString('tr-TR');
      if (existingId) {
        setSavedReports((prev) =>
          prev.map((r) => (r.id === existingId ? { ...data, id: existingId, updatedAt: now } : r)),
        );
        notify(`"${data.title}" güncellendi ve Kayıtlı Raporlarım’a kaydedildi.`);
      } else {
        const newId = `rapor-${Date.now()}`;
        setSavedReports((prev) => [{ ...data, id: newId, updatedAt: now }, ...prev]);
        setEditingReportId(newId);
        notify(`"${data.title}" tarayıcınıza kaydedildi.`);
      }
    },
    [setSavedReports, notify],
  );

  const handleEditSavedReport = useCallback(
    (report: SavedReport) => {
      setSelectedTemplateIndex(report.templateIndex);
      setWizardTitle(report.title);
      setWizardSteps(report.steps);
      setEditingReportId(report.id);
      setLoadedExampleIndex(null);
      setActiveSection('wizard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      notify(`"${report.title}" düzenlenmek üzere Rapor Sihirbazı’na açıldı.`);
    },
    [notify],
  );

  const handleDeleteSavedReport = useCallback(
    (id: string) => {
      setSavedReports((prev) => prev.filter((r) => r.id !== id));
      if (editingReportId === id) setEditingReportId(null);
      notify('Kayıtlı rapor silindi.');
    },
    [editingReportId, setSavedReports, notify],
  );

  const handleSendToScanner = useCallback(
    (compiledText: string) => {
      setScannerInputText(compiledText);
      setActiveSection('hmk');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      notify('Rapor metni HMK 279 Tarayıcı’ya aktarıldı. "Metni Tara" butonuna basın.');
    },
    [notify],
  );

  const handleAddScanResult = useCallback(
    (result: HmkScanResult) => {
      setScanHistory((prev) => [result, ...prev].slice(0, 10));
    },
    [setScanHistory],
  );

  const handleToggleChecklist = useCallback(
    (id: string) => {
      setChecklistMap((prev) => ({ ...prev, [id]: !prev[id] }));
    },
    [setChecklistMap],
  );

  const handleToggleLesson = useCallback(
    (lessonId: string) => {
      setCompletedLessons((prev) => {
        const exists = prev.includes(lessonId);
        const next = exists ? prev.filter((id) => id !== lessonId) : [...prev, lessonId];
        notify(exists ? 'Ders tamamlanma işareti kaldırıldı.' : 'Ders tamamlandı olarak kaydedildi.');
        return next;
      });
    },
    [setCompletedLessons, notify],
  );

  const handleAddArchiveEntry = useCallback(
    (entry: Omit<ArchiveEntry, 'id' | 'addedAt'>) => {
      const record: ArchiveEntry = {
        ...entry,
        id: `arc-${Date.now()}`,
        addedAt: new Date().toLocaleDateString('tr-TR'),
      };
      setArchiveEntries((prev) => [record, ...prev]);
      notify(`"${entry.name}" belge adı arşive eklendi.`);
    },
    [setArchiveEntries, notify],
  );

  const handleDeleteArchiveEntry = useCallback(
    (id: string) => {
      setArchiveEntries((prev) => prev.filter((e) => e.id !== id));
      notify('Arşiv kaydı silindi.');
    },
    [setArchiveEntries, notify],
  );

  const handleExportJson = useCallback(() => {
    const payload = {
      exportedAt: new Date().toISOString(),
      portal: 'Zirai Bilirkişilik Bilgi Portalı',
      profile,
      savedReports,
      scanHistory,
      checklistMap,
      completedLessons,
      archiveEntries,
      legalConsent,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zirai-bilirkisilik-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Tüm yerel kayıtlarınız JSON dosyası olarak dışa aktarıldı.');
  }, [profile, savedReports, scanHistory, checklistMap, completedLessons, archiveEntries, legalConsent, notify]);

  const handleImportJson = useCallback(
    (jsonText: string) => {
      try {
        const parsed = JSON.parse(jsonText);
        if (parsed.profile) setProfile(parsed.profile);
        if (Array.isArray(parsed.savedReports)) setSavedReports(parsed.savedReports);
        if (Array.isArray(parsed.scanHistory)) setScanHistory(parsed.scanHistory);
        if (parsed.checklistMap && typeof parsed.checklistMap === 'object') setChecklistMap(parsed.checklistMap);
        if (Array.isArray(parsed.completedLessons)) setCompletedLessons(parsed.completedLessons);
        if (Array.isArray(parsed.archiveEntries)) setArchiveEntries(parsed.archiveEntries);
        if (parsed.legalConsent) setLegalConsent(parsed.legalConsent);
        notify('JSON yedek dosyası başarıyla geri yüklendi.');
      } catch {
        notify('Geçersiz JSON yedek dosyası; geri yükleme yapılamadı.');
      }
    },
    [setProfile, setSavedReports, setScanHistory, setChecklistMap, setCompletedLessons, setArchiveEntries, setLegalConsent, notify],
  );

  const checklistDoneCount = CHECKLIST_ITEMS.filter((i) => !!checklistMap[i.id]).length;

  return (
    <Layout
      activeSection={activeSection}
      onSelectSection={setActiveSection}
      onStartNewReport={handleStartNewReport}
      profile={profile}
      toastMessage={toastMessage}
      onDismissToast={() => setToastMessage(null)}
    >
      {activeSection === 'overview' && (
        <OverviewSection
          completedLessonsCount={completedLessons.length}
          totalLessonsCount={TOTAL_LESSONS}
          savedReportsCount={savedReports.length}
          scansCount={scanHistory.length}
          checklistDoneCount={checklistDoneCount}
          checklistTotalCount={CHECKLIST_ITEMS.length}
          latestScanScore={scanHistory[0]?.score ?? null}
          onNavigate={setActiveSection}
          onLoadExample={handleLoadExampleIntoWizard}
        />
      )}

      {activeSection === 'wizard' && (
        <ReportWizardSection
          selectedTemplateIndex={selectedTemplateIndex}
          onSelectTemplateIndex={setSelectedTemplateIndex}
          stepsData={wizardSteps}
          onChangeStepsData={setWizardSteps}
          reportTitle={wizardTitle}
          onChangeReportTitle={setWizardTitle}
          editingReportId={editingReportId}
          loadedExampleIndex={loadedExampleIndex}
          onLoadExampleIntoWizard={handleLoadExampleIntoWizard}
          onClearLoadedExample={() => setLoadedExampleIndex(null)}
          onSaveReport={handleSaveReport}
          onSendToScanner={handleSendToScanner}
          onNavigate={setActiveSection}
          profile={profile}
          onNotify={notify}
        />
      )}

      {activeSection === 'examples' && (
        <ExamplesSection onLoadExampleIntoWizard={handleLoadExampleIntoWizard} />
      )}

      {activeSection === 'hmk' && (
        <HmkScannerSection
          inputText={scannerInputText}
          onChangeInputText={setScannerInputText}
          scanHistory={scanHistory}
          onAddScanResult={handleAddScanResult}
          onClearHistory={() => {
            setScanHistory([]);
            notify('HMK 279 tarama geçmişi temizlendi.');
          }}
          onNotify={notify}
        />
      )}

      {activeSection === 'saved' && (
        <SavedReportsSection
          reports={savedReports}
          onEditReport={handleEditSavedReport}
          onDeleteReport={handleDeleteSavedReport}
          onStartNewReport={handleStartNewReport}
          profile={profile}
          onNotify={notify}
        />
      )}

      {activeSection === 'caselaw' && <CaseLawSection />}

      {activeSection === 'legislation' && <LegislationSection />}

      {activeSection === 'checklist' && (
        <ChecklistSection
          checkedMap={checklistMap}
          onToggleItem={handleToggleChecklist}
          onResetAll={() => {
            setChecklistMap({});
            notify('Kontrol listesi işaretlemeleri sıfırlandı.');
          }}
        />
      )}

      {activeSection === 'uyap' && <UyapSection />}

      {activeSection === 'tables' && <TablesAndCalculatorSection />}

      {activeSection === 'education' && (
        <EducationSection
          completedLessonIds={completedLessons}
          onToggleLessonComplete={handleToggleLesson}
        />
      )}

      {activeSection === 'knowledge' && <KnowledgeSection onNavigate={setActiveSection} />}

      {activeSection === 'archive' && (
        <ArchiveSection
          entries={archiveEntries}
          savedReports={savedReports}
          scanHistory={scanHistory}
          onAddEntry={handleAddArchiveEntry}
          onDeleteEntry={handleDeleteArchiveEntry}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
          onNavigate={setActiveSection}
          onNotify={notify}
        />
      )}

      {activeSection === 'profile' && (
        <ProfileSection
          profile={profile}
          onSaveProfile={(p) => {
            setProfile(p);
            notify('Profil bilgileriniz tarayıcınıza kaydedildi.');
          }}
          onClearProfile={() => {
            setProfile(DEFAULT_PROFILE);
            notify('Profil temizlendi; misafir oturumuna geçildi.');
          }}
          completedLessonsCount={completedLessons.length}
          savedReportsCount={savedReports.length}
          scansCount={scanHistory.length}
          checklistDoneCount={checklistDoneCount}
        />
      )}

      {activeSection === 'guide' && <GuideSection />}

      {activeSection === 'legal' && (
        <LegalSection
          consent={legalConsent}
          onSaveConsent={() => {
            const ts = new Date().toLocaleString('tr-TR');
            setLegalConsent({ accepted: true, timestamp: ts });
            notify(`Bilgilendirme onayınız kaydedildi: ${ts}`);
          }}
        />
      )}
    </Layout>
  );
}
