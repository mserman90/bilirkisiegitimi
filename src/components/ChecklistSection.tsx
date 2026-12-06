import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { CHECKLIST_ITEMS } from '../data/legalAndReference';

interface ChecklistSectionProps {
  checkedMap: Record<string, boolean>;
  onToggleItem: (id: string) => void;
  onResetAll: () => void;
}

export function ChecklistSection({ checkedMap, onToggleItem, onResetAll }: ChecklistSectionProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [onlyCriticalOpen, setOnlyCriticalOpen] = useState(false);

  const categories = useMemo(() => {
    const map = new Map<string, typeof CHECKLIST_ITEMS>();
    CHECKLIST_ITEMS.forEach((item) => {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    });
    return Array.from(map.entries());
  }, []);

  const totalCount = CHECKLIST_ITEMS.length;
  const doneCount = CHECKLIST_ITEMS.filter((i) => !!checkedMap[i.id]).length;
  const pct = Math.round((doneCount / totalCount) * 100);
  const criticalTotal = CHECKLIST_ITEMS.filter((i) => i.critical).length;
  const criticalOpen = CHECKLIST_ITEMS.filter((i) => i.critical && !checkedMap[i.id]).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-forest-900">Dosya Kontrol Listesi — 35 Madde</h1>
          <p className="text-sm text-ink-muted mt-1">
            6 aşamada görevlendirme, keşif, inceleme, HMK m.279 rapor yazımı, teslim ve ücret kontrolü. İşaretlemeler bu tarayıcıda saklanır.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-ink-muted hover:text-ink border border-hairline rounded-lg bg-surface cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Listeyi Sıfırla</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 bg-surface border border-hairline rounded-lg p-1.5">
              <span className="text-xs text-ink px-1.5">Tüm işaretler silinsin mi?</span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 text-xs font-semibold text-white bg-[#DC2626] rounded-md cursor-pointer"
              >
                Evet, Sıfırla
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1 text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
              >
                Vazgeç
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Progress & Critical Open Summary */}
      <section className="bg-surface border border-hairline rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <div>
              <p className="text-xs text-ink-muted">Genel Tamamlanma</p>
              <p className="font-mono tabular-nums text-2xl font-semibold text-forest-900">
                %{pct}{' '}
                <span className="text-xs font-normal text-ink-muted">
                  ({doneCount} / {totalCount} madde)
                </span>
              </p>
            </div>
            <div>
              <p className="text-xs text-ink-muted">Kritik Açık Madde</p>
              <p
                className={`font-mono tabular-nums text-2xl font-semibold ${
                  criticalOpen === 0 ? 'text-[#16A34A]' : 'text-[#D97706]'
                }`}
              >
                {criticalOpen}{' '}
                <span className="text-xs font-normal text-ink-muted">/ {criticalTotal} kritik</span>
              </p>
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-ink cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyCriticalOpen}
              onChange={(e) => setOnlyCriticalOpen(e.target.checked)}
              className="w-4 h-4 accent-forest-900 rounded"
            />
            <span>Yalnızca tamamlanmamış kritik maddeleri göster</span>
          </label>
        </div>

        <div className="w-full h-2.5 bg-canvas rounded-full overflow-hidden border border-hairline">
          <div className="h-full bg-forest-800 transition-all duration-200" style={{ width: `${pct}%` }} />
        </div>
      </section>

      {/* Categories */}
      <div className="space-y-5">
        {categories.map(([catName, items], catIdx) => {
          const catDone = items.filter((i) => !!checkedMap[i.id]).length;
          const catPct = Math.round((catDone / items.length) * 100);
          const visibleItems = onlyCriticalOpen
            ? items.filter((i) => i.critical && !checkedMap[i.id])
            : items;

          if (onlyCriticalOpen && visibleItems.length === 0) return null;

          return (
            <section key={catName} className="bg-surface border border-hairline rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 bg-canvas/70 border-b border-hairline flex items-center justify-between gap-4">
                <h2 className="font-serif text-lg font-semibold text-forest-900">
                  {catIdx + 1}. {catName}
                </h2>
                <span className="font-mono tabular-nums text-xs font-semibold text-ink-muted shrink-0">
                  {catDone}/{items.length} · %{catPct}
                </span>
              </div>

              <div className="divide-y divide-hairline">
                {visibleItems.map((item) => {
                  const checked = !!checkedMap[item.id];
                  return (
                    <label
                      key={item.id}
                      className={`flex items-start gap-3.5 px-5 py-3.5 cursor-pointer transition-colors ${
                        checked ? 'bg-forest-50/60' : 'hover:bg-canvas/50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleItem(item.id)}
                        className="mt-1 w-4 h-4 accent-forest-900 rounded shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <span
                            className={`text-sm font-medium ${
                              checked ? 'line-through text-ink-muted' : 'text-ink'
                            }`}
                          >
                            {item.title}
                          </span>
                          {item.critical && (
                            <span className="text-[11px] font-semibold text-harvest-700">
                              · Kritik kontrol
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-ink-muted mt-0.5">{item.guidance}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
