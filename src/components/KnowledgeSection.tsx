import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { KNOWLEDGE_ARTICLES } from '../data/legalAndReference';
import type { SectionId } from '../types/portal';

interface KnowledgeSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function KnowledgeSection({ onNavigate }: KnowledgeSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(KNOWLEDGE_ARTICLES[0].id);
  const [categoryFilter, setCategoryFilter] = useState<string>('');

  const categories = useMemo(
    () => Array.from(new Set(KNOWLEDGE_ARTICLES.map((a) => a.category))),
    [],
  );

  const filtered = useMemo(
    () =>
      categoryFilter
        ? KNOWLEDGE_ARTICLES.filter((a) => a.category === categoryFilter)
        : KNOWLEDGE_ARTICLES,
    [categoryFilter],
  );

  const activeArticle = filtered.find((a) => a.id === selectedId) ?? filtered[0] ?? KNOWLEDGE_ARTICLES[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-forest-900">Bilgi Merkezi — 12 Uzman Yazısı</h1>
          <p className="text-sm text-ink-muted mt-1">
            Uygulamada sık karşılaşılan zirai ve gıda bilirkişiliği sorunlarına yönelik pratik rehber yazıları.
          </p>
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Kategori filtresi"
          className="px-3 py-2 text-sm bg-surface border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800 shrink-0"
        >
          <option value="">Tüm Kategoriler (12)</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Featured Lead Banner */}
      <section className="bg-forest-900 text-white rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs text-harvest-100">Öne Çıkan Rehber · 6 dk okuma</p>
          <h2 className="font-serif text-xl font-semibold text-white">
            HMK 279 Uyumlu Zirai Rapor Nasıl Yazılır?
          </h2>
          <p className="text-sm text-white/80 leading-relaxed">
            Görev, inceleme yöntemi, somut tespit ve gerekçeli görüş olmadan rapor eksik kalır. Her bölüm mahkemenin
            sorularıyla birebir eşleşmelidir.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setCategoryFilter('');
            setSelectedId(KNOWLEDGE_ARTICLES[0].id);
          }}
          className="px-4 py-2 text-xs font-semibold text-forest-950 bg-harvest-500 hover:bg-[#D49D35] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          Yazıyı Oku
        </button>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Article List */}
        <div className="lg:col-span-5 bg-surface border border-hairline rounded-xl divide-y divide-hairline overflow-hidden">
          {filtered.map((art) => {
            const active = art.id === activeArticle.id;
            return (
              <button
                key={art.id}
                type="button"
                onClick={() => setSelectedId(art.id)}
                className={`w-full text-left p-4 transition-colors cursor-pointer ${
                  active ? 'bg-forest-50' : 'hover:bg-canvas/70'
                }`}
              >
                <p className="text-xs text-ink-muted">
                  <span>{art.category}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{art.readMinutes} dk</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{art.relatedLabel}</span>
                </p>
                <p className="text-sm font-semibold text-forest-900 mt-1 leading-snug">{art.title}</p>
              </button>
            );
          })}
        </div>

        {/* Full Article View */}
        <article className="lg:col-span-7 bg-surface border border-hairline rounded-xl p-6 sm:p-8 space-y-5">
          <div className="pb-4 border-b border-hairline">
            <p className="text-xs text-ink-muted">
              <span>{activeArticle.category}</span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{activeArticle.readMinutes} dakika okuma</span>
            </p>
            <h2 className="font-serif text-2xl font-semibold text-forest-900 mt-1">{activeArticle.title}</h2>
            <p className="text-base text-ink-muted mt-2 leading-relaxed">{activeArticle.lead}</p>
          </div>

          <div className="space-y-4 text-sm text-ink leading-relaxed">
            {activeArticle.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="bg-forest-50 border border-forest-700/20 rounded-xl p-4 text-sm">
            <p className="text-xs font-semibold text-forest-900">Özet Uygulama Kuralı</p>
            <p className="text-ink mt-1">{activeArticle.checklistTakeaway}</p>
          </div>

          <div className="pt-4 border-t border-hairline flex items-center justify-between gap-4">
            <span className="text-xs text-ink-muted">İlgili modüle geçerek doğrudan uygulayın:</span>
            <button
              type="button"
              onClick={() => onNavigate(activeArticle.relatedSection)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{activeArticle.relatedLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
