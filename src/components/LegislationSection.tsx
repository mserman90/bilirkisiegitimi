import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { GUIDING_PRINCIPLES, LEGISLATION_ARTICLES } from '../data/legalAndReference';

export function LegislationSection() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return LEGISLATION_ARTICLES;
    return LEGISLATION_ARTICLES.filter(
      (a) =>
        a.code.toLowerCase().includes(q) ||
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.practiceNote.toLowerCase().includes(q),
    );
  }, [search]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-forest-900">Mevzuat ve 15 Rehber İlke</h1>
        <p className="text-sm text-ink-muted mt-1">
          6100 sayılı HMK, 6754 sayılı Bilirkişilik Kanunu ve Bilirkişilik Yönetmeliği madde özetleri ile uygulama notları.
        </p>
      </div>

      <div className="bg-harvest-50 border border-harvest-500/40 rounded-xl p-4 text-xs text-ink leading-relaxed">
        <span className="font-semibold text-harvest-700">Özet Niteliği Uyarısı:</span> Madde açıklamaları özet
        niteliğindedir, kanun ve yönetmelik tam metni yerine geçmez. Güncel ve resmî metinler için{' '}
        <span className="font-mono">mevzuat.gov.tr</span> ve Resmî Gazete esas alınmalıdır.
      </div>

      {/* 15 Guiding Principles */}
      <section className="bg-surface border border-hairline rounded-xl p-6">
        <h2 className="font-serif text-xl font-semibold text-forest-900">15 Temel Bilirkişilik Rehber İlkesi</h2>
        <ol className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5 text-sm">
          {GUIDING_PRINCIPLES.map((principle, idx) => (
            <li key={principle} className="flex items-baseline gap-2.5">
              <span className="font-mono tabular-nums text-xs font-semibold text-forest-800 shrink-0">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <span className="text-ink">{principle}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Searchable 14 Articles */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-serif text-xl font-semibold text-forest-900">
            14 Temel Madde Özeti ({filtered.length})
          </h2>
          <div className="relative sm:w-72">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Madde veya kavram ara..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-surface border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((art) => (
            <article key={art.id} className="bg-surface border border-hairline rounded-xl p-5 space-y-2.5">
              <div>
                <p className="font-mono text-xs font-semibold text-forest-800">{art.code}</p>
                <h3 className="font-serif text-lg font-semibold text-forest-900 mt-0.5">{art.title}</h3>
              </div>
              <p className="text-sm text-ink leading-relaxed">{art.summary}</p>
              <div className="pt-2.5 border-t border-hairline space-y-1.5 text-xs leading-relaxed">
                <p>
                  <span className="font-semibold text-forest-900">Uygulama Notu:</span>{' '}
                  <span className="text-ink-muted">{art.practiceNote}</span>
                </p>
                <p>
                  <span className="font-semibold text-[#B91C1C]">Sık Hata:</span>{' '}
                  <span className="text-ink-muted">{art.commonMistake}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
