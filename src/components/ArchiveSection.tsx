import React, { useMemo, useRef, useState } from 'react';
import { Download, FilePlus2, Search, Trash2, Upload } from 'lucide-react';
import type { ArchiveEntry, HmkScanResult, SavedReport, SectionId } from '../types/portal';

interface ArchiveSectionProps {
  entries: ArchiveEntry[];
  savedReports: SavedReport[];
  scanHistory: HmkScanResult[];
  onAddEntry: (entry: Omit<ArchiveEntry, 'id' | 'addedAt'>) => void;
  onDeleteEntry: (id: string) => void;
  onExportJson: () => void;
  onImportJson: (jsonText: string) => void;
  onNavigate: (section: SectionId) => void;
  onNotify: (msg: string) => void;
}

export function ArchiveSection({
  entries,
  savedReports,
  scanHistory,
  onAddEntry,
  onDeleteEntry,
  onExportJson,
  onImportJson,
  onNavigate,
  onNotify,
}: ArchiveSectionProps) {
  const [activeTab, setActiveTab] = useState<'Raporlar' | 'Belgeler' | 'Taramalar'>('Raporlar');
  const [search, setSearch] = useState('');
  const [noteInput, setNoteInput] = useState('');
  const [selectedFileName, setSelectedFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const jsonImportRef = useRef<HTMLInputElement | null>(null);

  const filteredEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter(
      (e) =>
        e.tab === activeTab &&
        (!q || e.name.toLowerCase().includes(q) || e.note.toLowerCase().includes(q)),
    );
  }, [entries, activeTab, search]);

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFileName(file.name);
    }
  };

  const handleAddRecord = () => {
    if (!selectedFileName.trim()) {
      onNotify('Önce bir dosya seçin veya belge adı yazın.');
      return;
    }
    onAddEntry({
      tab: activeTab,
      name: selectedFileName.trim(),
      note: noteInput.trim() || 'Yerel belge referans kaydı',
    });
    setSelectedFileName('');
    setNoteInput('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleJsonUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImportJson(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-forest-900">Veri Arşivi ve JSON Yedekleme</h1>
          <p className="text-sm text-ink-muted mt-1">
            Çalışma kayıtlarınızı düzenli tutun; yalnızca dosya adı referansı saklanır, tüm veriler kendi tarayıcınızda kalır.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Tüm Kayıtları Dışa Aktar (JSON)</span>
          </button>
          <button
            type="button"
            onClick={() => jsonImportRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-forest-900 bg-surface border border-hairline hover:bg-forest-50 rounded-lg cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>JSON Yedek Yükle</span>
          </button>
          <input
            ref={jsonImportRef}
            type="file"
            accept="application/json"
            onChange={handleJsonUpload}
            className="hidden"
          />
        </div>
      </div>

      <div className="bg-forest-50 border border-forest-700/20 rounded-xl p-4 text-xs text-ink leading-relaxed">
        <span className="font-semibold text-forest-900">Yerel Gizlilik Mimari Notu:</span> Güvenliğiniz ve KVKK
        uyumu gereği verileriniz hiçbir herkese açık (keyless) üçüncü taraf sunucuya gönderilmez. Tüm rapor taslakları,
        kontrol listeleri, eğitim ilerlemesi ve arşiv referansları yalnızca kendi tarayıcınızda (localStorage) saklanır;
        cihaz değiştirirken JSON yedekleme aracını kullanabilirsiniz.
      </div>

      {/* Tabs + Search */}
      <section className="bg-surface border border-hairline rounded-xl overflow-hidden">
        <div className="p-4 border-b border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-canvas rounded-lg border border-hairline shrink-0 self-start">
            {(['Raporlar', 'Belgeler', 'Taramalar'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  activeTab === tab ? 'bg-surface text-forest-900 shadow-xs' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative sm:w-64">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Arşivde ara..."
              className="w-full pl-9 pr-3 py-1.5 text-sm bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
            />
          </div>
        </div>

        {/* Linked System Items Preview */}
        {activeTab === 'Raporlar' && savedReports.length > 0 && (
          <div className="px-5 py-3 bg-canvas/50 border-b border-hairline flex items-center justify-between text-xs">
            <span className="text-ink-muted">
              Rapor Sihirbazı’nda kayıtlı{' '}
              <span className="font-mono tabular-nums font-semibold text-forest-900">{savedReports.length}</span> rapor
              taslağınız bulunuyor.
            </span>
            <button
              type="button"
              onClick={() => onNavigate('saved')}
              className="font-semibold text-forest-800 underline underline-offset-2 cursor-pointer"
            >
              Kayıtlı Raporlara Git
            </button>
          </div>
        )}

        {activeTab === 'Taramalar' && scanHistory.length > 0 && (
          <div className="px-5 py-3 bg-canvas/50 border-b border-hairline flex items-center justify-between text-xs">
            <span className="text-ink-muted">
              HMK 279 Tarayıcı’da kayıtlı{' '}
              <span className="font-mono tabular-nums font-semibold text-forest-900">{scanHistory.length}</span> tarama
              bulunuyor.
            </span>
            <button
              type="button"
              onClick={() => onNavigate('hmk')}
              className="font-semibold text-forest-800 underline underline-offset-2 cursor-pointer"
            >
              Tarayıcıya Git
            </button>
          </div>
        )}

        {/* Entries List */}
        <div className="p-5">
          {filteredEntries.length === 0 ? (
            <div className="py-6 text-center space-y-3">
              <p className="text-sm text-ink-muted">
                “{activeTab}” sekmesinde henüz manuel arşiv kaydınız bulunmuyor.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('wizard')}
                className="px-4 py-2 text-xs font-semibold text-forest-950 bg-harvest-500 hover:bg-[#D49D35] rounded-lg cursor-pointer"
              >
                İlk Raporunuzu Oluşturun
              </button>
            </div>
          ) : (
            <div className="divide-y divide-hairline">
              {filteredEntries.map((entry) => (
                <div key={entry.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-forest-900 truncate">{entry.name}</p>
                    <p className="text-xs text-ink-muted mt-0.5">
                      <span>{entry.note}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{entry.addedAt}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#B91C1C] hover:bg-red-50 border border-hairline rounded-md cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Sil</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add File Reference Form */}
        <div className="p-5 bg-canvas/60 border-t border-hairline space-y-3">
          <p className="text-xs font-semibold text-forest-900">
            “{activeTab}” Sekmesine Belge Adı Kaydı Ekle (Dosya içeriği sunucuya yüklenmez)
          </p>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-4">
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFilePick}
                className="w-full text-xs bg-surface border border-hairline rounded-lg p-2 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-forest-50 file:text-forest-900"
              />
            </div>
            <div className="md:col-span-3">
              <input
                type="text"
                value={selectedFileName}
                onChange={(e) => setSelectedFileName(e.target.value)}
                placeholder="Veya belge adı yazın..."
                className="w-full px-3 py-2 text-sm bg-surface border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
              />
            </div>
            <div className="md:col-span-3">
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Kısa genel not (hassas veri yazmayın)"
                className="w-full px-3 py-2 text-sm bg-surface border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="button"
                onClick={handleAddRecord}
                className="w-full h-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg cursor-pointer whitespace-nowrap"
              >
                <FilePlus2 className="w-3.5 h-3.5" />
                <span>Kayda Ekle</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
