import { useMemo, useState } from 'react';
import { Calculator, Search } from 'lucide-react';
import {
  CROP_YIELD_ROWS,
  DISTRICT_SAMPLE_RANGES,
  FEED_ROWS,
  LIVESTOCK_ROWS,
} from '../data/legalAndReference';

export function TablesAndCalculatorSection() {
  const [activeTab, setActiveTab] = useState<'bitkisel' | 'hayvan' | 'yem'>('bitkisel');
  const [cropSearch, setCropSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('');

  // Net Income & Capitalization Calculator State
  const [yieldKgDa, setYieldKgDa] = useState<string>('450');
  const [priceTlKg, setPriceTlKg] = useState<string>('14');
  const [costTlDa, setCostTlDa] = useState<string>('2800');
  const [areaDa, setAreaDa] = useState<string>('10');
  const [capRatePct, setCapRatePct] = useState<string>('5');

  const regions = useMemo(() => Array.from(new Set(CROP_YIELD_ROWS.map((r) => r.region))), []);

  const filteredCrops = useMemo(() => {
    const q = cropSearch.trim().toLowerCase();
    return CROP_YIELD_ROWS.filter((r) => {
      if (regionFilter && r.region !== regionFilter) return false;
      if (!q) return true;
      return r.crop.toLowerCase().includes(q) || r.region.toLowerCase().includes(q);
    });
  }, [cropSearch, regionFilter]);

  const calc = useMemo(() => {
    const v = parseFloat(yieldKgDa) || 0;
    const f = parseFloat(priceTlKg) || 0;
    const g = parseFloat(costTlDa) || 0;
    const a = parseFloat(areaDa) || 0;
    const cap = parseFloat(capRatePct) || 0;

    const grossPerDa = v * f;
    const netPerDa = grossPerDa - g;
    const totalNet = netPerDa * a;
    const landValuePerDa = cap > 0 ? netPerDa / (cap / 100) : 0;
    const landValuePerM2 = landValuePerDa / 1000;
    const totalLandValue = landValuePerDa * a;

    return { grossPerDa, netPerDa, totalNet, landValuePerDa, landValuePerM2, totalLandValue };
  }, [yieldKgDa, priceTlKg, costTlDa, areaDa, capRatePct]);

  const formatTl = (n: number) =>
    new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 }).format(n);

  const districtInfo = selectedDistrict ? DISTRICT_SAMPLE_RANGES[selectedDistrict] : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-forest-900">Verim, Rayiç Cetvelleri ve Net Gelir Hesaplayıcı</h1>
        <p className="text-sm text-ink-muted mt-1">
          Bitkisel üretim, hayvan ırkları ve yem tabloları ile net gelir ve kamulaştırma kapitalizasyon hesaplama aracı.
        </p>
      </div>

      <div className="bg-harvest-50 border border-harvest-500/40 rounded-xl p-4 text-xs text-ink leading-relaxed">
        <span className="font-semibold text-harvest-700">Temsili Veri Uyarısı:</span> Aşağıdaki verim, fiyat, ırk ve yem
        değerleri çalışma/örnek niteliğindedir; resmî tarife, ticaret borsası fiyatı veya ilçe tarım verisi yerine
        geçmez. Raporda kullanmadan önce kendi ölçümünüz ve resmî kurum verileriyle doğrulayın.
      </div>

      {/* Category Switcher */}
      <div className="bg-surface border border-hairline rounded-xl overflow-hidden">
        <div className="p-4 border-b border-hairline flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-canvas rounded-lg border border-hairline shrink-0 self-start">
            {[
              { id: 'bitkisel' as const, label: 'Bitkisel Ürünler (20)' },
              { id: 'hayvan' as const, label: 'Hayvan Irkları (5)' },
              { id: 'yem' as const, label: 'Yem Değerleri (5)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id ? 'bg-surface text-forest-900 shadow-xs' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'bitkisel' && (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={cropSearch}
                  onChange={(e) => setCropSearch(e.target.value)}
                  placeholder="Ürün ara..."
                  className="w-full sm:w-48 pl-9 pr-3 py-1.5 text-sm bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
                />
              </div>
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                aria-label="Bölge filtresi"
                className="px-3 py-1.5 text-sm bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
              >
                <option value="">Tüm Bölgeler</option>
                {regions.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Table Content */}
        {activeTab === 'bitkisel' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-canvas/70 border-b border-hairline text-xs text-ink-muted">
                  <th className="py-2.5 px-4 text-left font-semibold">Ürün</th>
                  <th className="py-2.5 px-4 text-left font-semibold">Bölge</th>
                  <th className="py-2.5 px-4 text-right font-semibold">Yıl</th>
                  <th className="py-2.5 px-4 text-right font-semibold">Verim (kg/da)</th>
                  <th className="py-2.5 px-4 text-right font-semibold">Verim (ton/ha)</th>
                  <th className="py-2.5 px-4 text-right font-semibold">Rayiç (TL/kg)</th>
                  <th className="py-2.5 px-4 text-right font-semibold">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {filteredCrops.map((row) => (
                  <tr key={row.crop} className="hover:bg-forest-50/50 transition-colors">
                    <td className="py-2.5 px-4 font-medium text-ink">{row.crop}</td>
                    <td className="py-2.5 px-4 text-ink-muted">{row.region}</td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-ink-muted">{row.year}</td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-ink">{row.yieldKgDa}</td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-ink-muted">
                      {row.yieldTonHa.toFixed(1)}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums font-medium text-forest-900">
                      {row.priceTlKg}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setYieldKgDa(String(row.yieldKgDa));
                          setPriceTlKg(String(row.priceTlKg));
                        }}
                        className="text-xs font-semibold text-forest-800 hover:text-forest-950 underline underline-offset-2 whitespace-nowrap cursor-pointer"
                      >
                        Hesaba Aktar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'hayvan' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-canvas/70 border-b border-hairline text-xs text-ink-muted">
                  <th className="py-2.5 px-4 text-left font-semibold">Irk</th>
                  <th className="py-2.5 px-4 text-left font-semibold">Tür / Sınıf</th>
                  <th className="py-2.5 px-4 text-left font-semibold">Temsili Verim Göstergesi</th>
                  <th className="py-2.5 px-4 text-left font-semibold">Yaygın Bölge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {LIVESTOCK_ROWS.map((row) => (
                  <tr key={row.breed} className="hover:bg-forest-50/50">
                    <td className="py-2.5 px-4 font-medium text-ink">{row.breed}</td>
                    <td className="py-2.5 px-4 text-ink-muted">{row.type}</td>
                    <td className="py-2.5 px-4 font-mono tabular-nums text-ink">{row.yieldMetric}</td>
                    <td className="py-2.5 px-4 text-ink-muted">{row.region}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'yem' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-canvas/70 border-b border-hairline text-xs text-ink-muted">
                  <th className="py-2.5 px-4 text-left font-semibold">Yem Maddesi</th>
                  <th className="py-2.5 px-4 text-left font-semibold">Enerji (ME)</th>
                  <th className="py-2.5 px-4 text-left font-semibold">Ham Protein (HP)</th>
                  <th className="py-2.5 px-4 text-left font-semibold">Not</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {FEED_ROWS.map((row) => (
                  <tr key={row.name} className="hover:bg-forest-50/50">
                    <td className="py-2.5 px-4 font-medium text-ink">{row.name}</td>
                    <td className="py-2.5 px-4 font-mono tabular-nums text-ink">{row.energy}</td>
                    <td className="py-2.5 px-4 font-mono tabular-nums text-ink">{row.protein}</td>
                    <td className="py-2.5 px-4 text-ink-muted">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* District Cross-Query Bar */}
        <div className="p-4 bg-canvas/60 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <label htmlFor="district-select" className="text-xs font-semibold text-forest-900 whitespace-nowrap">
              İlçe Çapraz Sorgu (Örnek):
            </label>
            <select
              id="district-select"
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="px-3 py-1.5 text-xs bg-surface border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
            >
              <option value="">İlçe seçin</option>
              {Object.keys(DISTRICT_SAMPLE_RANGES).map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          {districtInfo && (
            <p className="text-xs text-ink">
              <span className="font-semibold text-forest-900">{selectedDistrict}</span> ({districtInfo.crop}):{' '}
              <span className="font-mono tabular-nums font-semibold">{districtInfo.range}</span> —{' '}
              <span className="text-ink-muted">{districtInfo.note}</span>
            </p>
          )}
        </div>
      </div>

      {/* Interactive Net Income & Capitalization Calculator */}
      <section className="bg-surface border border-hairline rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-2.5">
          <Calculator className="w-5 h-5 text-forest-800" />
          <div>
            <h2 className="font-serif text-xl font-semibold text-forest-900">
              Net Gelir ve Kamulaştırma Kapitalizasyon Hesaplayıcı
            </h2>
            <p className="text-xs text-ink-muted">
              Formül: Yıllık Net Gelir = (Verim × Birim Fiyat) − Üretim Gideri · Arazi Değeri = Net Gelir / Kapitalizasyon Oranı
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label htmlFor="calc-verim" className="block text-xs font-medium text-ink-muted mb-1">
              Verim (kg/da)
            </label>
            <input
              id="calc-verim"
              type="number"
              value={yieldKgDa}
              onChange={(e) => setYieldKgDa(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
            />
          </div>
          <div>
            <label htmlFor="calc-fiyat" className="block text-xs font-medium text-ink-muted mb-1">
              Birim Fiyat (TL/kg)
            </label>
            <input
              id="calc-fiyat"
              type="number"
              step="0.1"
              value={priceTlKg}
              onChange={(e) => setPriceTlKg(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
            />
          </div>
          <div>
            <label htmlFor="calc-gider" className="block text-xs font-medium text-ink-muted mb-1">
              Üretim Gideri (TL/da)
            </label>
            <input
              id="calc-gider"
              type="number"
              value={costTlDa}
              onChange={(e) => setCostTlDa(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
            />
          </div>
          <div>
            <label htmlFor="calc-alan" className="block text-xs font-medium text-ink-muted mb-1">
              Parsel Alanı (da)
            </label>
            <input
              id="calc-alan"
              type="number"
              step="0.1"
              value={areaDa}
              onChange={(e) => setAreaDa(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
            />
          </div>
          <div>
            <label htmlFor="calc-cap" className="block text-xs font-medium text-ink-muted mb-1">
              Kapitalizasyon Oranı (%)
            </label>
            <input
              id="calc-cap"
              type="number"
              step="0.25"
              value={capRatePct}
              onChange={(e) => setCapRatePct(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-hairline">
          <div className="bg-canvas rounded-lg p-3.5">
            <p className="text-xs text-ink-muted">Gayrisafi Üretim Değeri</p>
            <p className="font-mono tabular-nums text-lg font-semibold text-ink mt-0.5">
              {formatTl(calc.grossPerDa)} TL/da
            </p>
          </div>
          <div className="bg-canvas rounded-lg p-3.5">
            <p className="text-xs text-ink-muted">Yıllık Net Gelir</p>
            <p className="font-mono tabular-nums text-lg font-semibold text-forest-900 mt-0.5">
              {formatTl(calc.netPerDa)} TL/da
            </p>
            <p className="text-[11px] text-ink-muted font-mono tabular-nums">
              Toplam ({areaDa || 0} da): {formatTl(calc.totalNet)} TL
            </p>
          </div>
          <div className="bg-canvas rounded-lg p-3.5">
            <p className="text-xs text-ink-muted">Kapitalize Arazi Değeri (m²)</p>
            <p className="font-mono tabular-nums text-lg font-semibold text-forest-900 mt-0.5">
              {formatTl(calc.landValuePerM2)} TL/m²
            </p>
            <p className="text-[11px] text-ink-muted font-mono tabular-nums">
              Dekar: {formatTl(calc.landValuePerDa)} TL/da
            </p>
          </div>
          <div className="bg-forest-50 border border-forest-700/20 rounded-lg p-3.5">
            <p className="text-xs text-forest-900 font-medium">Tahmini Toplam Arazi Değeri</p>
            <p className="font-mono tabular-nums text-lg font-semibold text-forest-900 mt-0.5">
              {formatTl(calc.totalLandValue)} TL
            </p>
            <p className="text-[11px] text-ink-muted">Muhdesatlar ayrıca hesaplanır</p>
          </div>
        </div>
      </section>
    </div>
  );
}
