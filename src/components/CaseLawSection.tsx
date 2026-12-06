import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { CASE_LAW_ITEMS } from '../data/legalAndReference';

const SUBJECTS = ['Don', 'Dolu', 'İlaç', 'Kamulaştırma', 'Hayvancılık', 'Sera', 'Veterinerlik'];
const COURTS = ['Asliye Hukuk', 'Sulh Hukuk', 'Yargıtay — Temsili Daire'];

export function CaseLawSection() {
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('');
  const [court, setCourt] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [selectedId, setSelectedId] = useState<string>(CASE_LAW_ITEMS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const yr = yearFilter.trim();
    return CASE_LAW_ITEMS.filter((item) => {
      if (subject && item.subject !== subject) return false;
      if (court && item.court !== court) return false;
      if (yr) {
        if (yr.includes('-')) {
          const [startStr, endStr] = yr.split('-').map((s) => s.trim());
          const start = Number(startStr);
          const end = Number(endStr);
          if (!Number.isNaN(start) && !Number.isNaN(end) && (item.year < start || item.year > end)) {
            return false;
          }
        } else {
          const single = Number(yr);
          if (!Number.isNaN(single) && item.year !== single) return false;
        }
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.dispute.toLowerCase().includes(q) ||
        item.principle.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q)
      );
    });
  }, [query, subject, court, yearFilter]);

  const activeItem = filtered.find((i) => i.id === selectedId) ?? filtered[0] ?? null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-forest-900">Akıllı İçtihat Arama</h1>
        <p className="text-sm text-ink-muted mt-1">
          Zirai uyuşmazlıklarda rapor tekniği ve denetlenebilirlik ilkelerini konu, mahkeme ve temsili yıl aralığına göre filtreleyin.
        </p>
      </div>

      <div className="bg-harvest-50 border border-harvest-500/40 rounded-xl p-4 text-xs text-ink leading-relaxed">
        <span className="font-semibold text-harvest-700">Temsili / Demo Kayıt Uyarısı:</span> Aşağıdaki kayıtlar eğitim
        ve teknik ilke çalışması amaçlı temsili özetlerdir; gerçek esas/karar numarası veya kesin karar tarihi içermez.
        Rapora gerçek karar atfı yapılacaksa yalnızca resmî kaynaklardan doğrulanmalıdır.
      </div>

      {/* Filters */}
      <div className="bg-surface border border-hairline rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Anahtar kelime: don, dolu, drift..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
          />
        </div>

        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-label="Konu filtresi"
          className="px-3 py-2 text-sm bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
        >
          <option value="">Tüm Konular</option>
          {SUBJECTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={court}
          onChange={(e) => setCourt(e.target.value)}
          aria-label="Mahkeme filtresi"
          className="px-3 py-2 text-sm bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
        >
          <option value="">Tüm Mahkemeler</option>
          {COURTS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <input
          type="text"
          value={yearFilter}
          onChange={(e) => setYearFilter(e.target.value)}
          placeholder="Yıl / aralık (örn: 2024 veya 2023-2025)"
          className="px-3 py-2 text-sm bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800 font-mono tabular-nums"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface border border-hairline rounded-xl p-8 text-center space-y-3">
          <p className="text-sm text-ink-muted">Arama kriterlerine uygun temsili içtihat kaydı bulunamadı.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSubject('');
              setCourt('');
              setYearFilter('');
            }}
            className="px-4 py-2 text-xs font-semibold text-forest-900 border border-hairline rounded-lg hover:bg-canvas cursor-pointer"
          >
            Filtreleri Sıfırla
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* List */}
          <div className="lg:col-span-5 bg-surface border border-hairline rounded-xl divide-y divide-hairline overflow-hidden">
            {filtered.map((item) => {
              const active = activeItem?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-4 transition-colors cursor-pointer ${
                    active ? 'bg-forest-50' : 'hover:bg-canvas/70'
                  }`}
                >
                  <p className="text-xs text-ink-muted">
                    <span>{item.subject}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{item.court}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.year} (temsili)</span>
                  </p>
                  <p className="text-sm font-semibold text-forest-900 mt-1 leading-snug">{item.title}</p>
                </button>
              );
            })}
          </div>

          {/* Detail Reader */}
          {activeItem && (
            <article className="lg:col-span-7 bg-surface border border-hairline rounded-xl p-6 space-y-4">
              <div className="pb-4 border-b border-hairline">
                <p className="text-xs text-ink-muted">
                  <span>Konu: {activeItem.subject}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{activeItem.court}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">Temsili Yıl: {activeItem.year}</span>
                </p>
                <h2 className="font-serif text-2xl font-semibold text-forest-900 mt-1">{activeItem.title}</h2>
              </div>

              <div className="space-y-4 text-sm leading-relaxed">
                <div>
                  <h3 className="text-xs font-semibold text-forest-900">Uyuşmazlık Konusu</h3>
                  <p className="mt-1 text-ink">{activeItem.dispute}</p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-forest-900">Olay Özeti</h3>
                  <p className="mt-1 text-ink-muted">{activeItem.summary}</p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-forest-900">Temel Teknik ve Usul İlkesi</h3>
                  <p className="mt-1 text-ink">{activeItem.principle}</p>
                </div>
                <div className="bg-forest-50 border border-forest-700/20 rounded-xl p-4">
                  <h3 className="text-xs font-semibold text-forest-900">Bilirkişi Uygulama Notu</h3>
                  <p className="mt-1 text-sm text-ink">{activeItem.expertNote}</p>
                </div>
                <div className="pt-3 border-t border-hairline text-xs text-ink-muted">
                  <span className="font-semibold text-ink">İlgili Mevzuat (Özet):</span> {activeItem.relatedLaw}
                </div>
              </div>
            </article>
          )}
        </div>
      )}
    </div>
  );
}
