import { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { REPORT_EXAMPLES } from '../data/templatesAndExamples';

interface ExamplesSectionProps {
  onLoadExampleIntoWizard: (index: number) => void;
}

export function ExamplesSection({ onLoadExampleIntoWizard }: ExamplesSectionProps) {
  const [discipline, setDiscipline] = useState<'all' | 'ziraat' | 'gida' | 'veteriner'>('all');
  const [selectedSlug, setSelectedSlug] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  const disciplineLabel = {
    ziraat: 'Ziraat Mühendisliği',
    gida: 'Gıda Mühendisliği',
    veteriner: 'Veteriner Hekimlik',
  } as const;

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REPORT_EXAMPLES.filter((ex) => {
      if (discipline !== 'all' && ex.discipline !== discipline) return false;
      if (selectedSlug && ex.slug !== selectedSlug) return false;
      if (!q) return true;
      return (
        ex.title.toLowerCase().includes(q) ||
        ex.branchLabel.toLowerCase().includes(q) ||
        ex.task.toLowerCase().includes(q) ||
        ex.findings.toLowerCase().includes(q)
      );
    });
  }, [discipline, selectedSlug, searchQuery]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-forest-900">
          Anonimleştirilmiş Bilirkişi Rapor Örnekleri
        </h1>
        <p className="text-sm text-ink-muted mt-1">
          8 Ziraat Mühendisliği, 6 Gıda Mühendisliği ve 6 Veteriner Hekimlik branşı · Her örnek doğrudan 7 adımlı Rapor Sihirbazı’na yüklenebilir.
        </p>
      </div>

      {/* Mandatory Anonymization Disclaimer */}
      <div className="bg-harvest-50 border border-harvest-500/40 rounded-xl p-4 text-xs text-ink leading-relaxed">
        <span className="font-semibold text-harvest-700">Eğitim Amaçlı Kurgusal Örnekler:</span> Bu örnekler gerçek bir
        mahkeme dosyasından alınmamıştır. HMK m.279 zorunlu unsurları ve yüksek mahkeme kararlarında aranan teknik
        kalıplar esas alınarak hazırlanmıştır. Tüm mahkeme, dosya, taraf, parsel ve kişi adları anonimleştirilmiştir (
        <span className="font-mono">[A] Mahkemesi, Dosya [XXX], Taraf A / B, Parsel X</span>). Sayılar ve oranlar
        temsilidir; gerçek dosyada kendi keşif ve ölçüm verilerinizle yeniden yazılmalıdır.
      </div>

      {/* Filter Bar */}
      <div className="bg-surface border border-hairline rounded-xl p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-canvas rounded-lg border border-hairline shrink-0">
          {[
            { id: 'all' as const, label: 'Tümü (20)' },
            { id: 'ziraat' as const, label: 'Ziraat (8)' },
            { id: 'gida' as const, label: 'Gıda (6)' },
            { id: 'veteriner' as const, label: 'Veteriner Hekimlik (6)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setDiscipline(tab.id);
                setSelectedSlug('');
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                discipline === tab.id ? 'bg-surface text-forest-900 shadow-xs' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 lg:max-w-xl">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Branş, yöntem veya bulgu ara..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
            />
          </div>
          <select
            value={selectedSlug}
            onChange={(e) => setSelectedSlug(e.target.value)}
            aria-label="Branşa göre süz"
            className="px-3 py-2 text-sm bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
          >
            <option value="">Tüm Branşlar</option>
            {REPORT_EXAMPLES.filter((e) => discipline === 'all' || e.discipline === discipline).map((ex) => (
              <option key={ex.slug} value={ex.slug}>
                {ex.id}. {ex.branchLabel}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Examples Grid */}
      {filtered.length === 0 ? (
        <div className="bg-surface border border-hairline rounded-xl p-8 text-center">
          <p className="text-sm text-ink-muted">Seçili filtrelere uygun örnek bulunamadı.</p>
          <button
            type="button"
            onClick={() => {
              setDiscipline('all');
              setSelectedSlug('');
              setSearchQuery('');
            }}
            className="mt-3 px-4 py-2 text-xs font-semibold text-forest-900 border border-hairline rounded-lg hover:bg-canvas cursor-pointer"
          >
            Filtreleri Sıfırla
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((ex) => (
            <article key={ex.id} className="bg-surface border border-hairline rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-hairline">
                <div>
                  <p className="text-xs text-ink-muted">
                    <span>{disciplineLabel[ex.discipline]}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{ex.branchLabel}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">Örnek {ex.id}</span>
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-forest-900 mt-1">{ex.title}</h2>
                </div>

                <button
                  type="button"
                  onClick={() => onLoadExampleIntoWizard(ex.id - 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-forest-950 bg-harvest-500 hover:bg-[#D49D35] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Sihirbazda Aç</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm leading-relaxed">
                <div>
                  <p className="text-xs font-semibold text-forest-900">Anonim Kimlik ve Görev</p>
                  <p className="text-ink-muted mt-0.5">{ex.courtMeta}</p>
                  <p className="mt-1">{ex.task}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-forest-900">İncelenen Belgeler</p>
                  <p className="mt-0.5">{ex.documents}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-forest-900">İnceleme Yöntemi</p>
                  <p className="mt-0.5">{ex.method}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-forest-900">Maddi Tespitler (Kurgusal)</p>
                  <p className="mt-0.5">{ex.findings}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-forest-900">Hesap / Değerlendirme Matrisi</p>
                  <p className="mt-0.5">{ex.calculation}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-forest-900">Sonuç</p>
                  <p className="mt-0.5">{ex.conclusion}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-hairline text-xs text-ink-muted space-y-1">
                <p>
                  <span className="font-semibold text-ink">Sık Yapılan Hata:</span> {ex.commonMistake}
                </p>
                {ex.sourceNote && (
                  <p>
                    <span className="font-semibold text-ink">Uygulama Kalıbı Notu:</span> {ex.sourceNote}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Anonymization Rules Footer Card */}
      <section className="bg-surface border border-hairline rounded-xl p-6">
        <h2 className="font-serif text-lg font-semibold text-forest-900">Anonimleştirme ve Kullanım Kuralları</h2>
        <ul className="mt-3 space-y-2 text-sm text-ink-muted list-disc pl-5">
          <li>
            Gerçek mahkeme, dosya, taraf, parsel, kişi, kurum, tarih ve tutar kullanılmamıştır; tamamı{' '}
            <span className="font-mono text-ink">[XXX] / Taraf A / Parsel X</span> yer tutucularıyla düzenlenmiştir.
          </li>
          <li>
            Örnekler (Ziraat 1–8, Gıda Mühendisliği 9–14 ve Veteriner Hekimlik 15–20) gerçek bir raporun kopyası
            değildir; eğitim amaçlı şablon iskeletidir. Gerçek dosyanızda kendi keşif, muayene, ölçüm ve tutanak
            verilerinizle yeniden yazılmalıdır.
          </li>
          <li>
            Tüm örneklerde sonuç bölümü “Takdir Sayın Mahkemenindir” ilkesiyle kapanır; hukuki nitelendirme veya tazminat
            hükmü kurulmaz.
          </li>
        </ul>
      </section>
    </div>
  );
}
