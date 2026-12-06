import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, History, Scale, Trash2 } from 'lucide-react';
import { HMK_CRITERIA } from '../data/legalAndReference';
import type { HmkScanResult } from '../types/portal';

interface HmkScannerSectionProps {
  inputText: string;
  onChangeInputText: (text: string) => void;
  scanHistory: HmkScanResult[];
  onAddScanResult: (result: HmkScanResult) => void;
  onClearHistory: () => void;
  onNotify: (msg: string) => void;
}

const SAMPLE_REPORT_SNIPPET = `[A] Asliye Hukuk Mahkemesi · Dosya Esas No: [XXX]
Görev Konusu: Ara karar uyarınca don olayının meyve verimine etkisinin tespiti.
İnceleme Yöntemi: Keşif tarihinde 3 farklı noktada örnek ağaç sayımı ve meteoroloji verisi kontrolü yapılmıştır.
Maddi Tespitler: Parsel X üzerinde yapılan sayımda 120 ağaçtan 78'inde çiçek dökülmesi gözlendi, fotoğraf ve tutanakla belgelendi.
Gerekçeli Görüş ve Hesap: Kontrol parseli dayanağıyla verim farkı formül üzerinden hesaplandı; teknik nedensellik kurulmuştur.
Sonuç: Hukuki nitelendirme yapılmaksızın teknik kanaat sunulmuştur. Nihai takdir Sayın Mahkemenindir.
Tarih: [GG.AA.YYYY] · Bilirkişi Sicil ve İmza: [Ad Soyad]`;

export function HmkScannerSection({
  inputText,
  onChangeInputText,
  scanHistory,
  onAddScanResult,
  onClearHistory,
  onNotify,
}: HmkScannerSectionProps) {
  const [lastResult, setLastResult] = useState<HmkScanResult | null>(scanHistory[0] ?? null);

  const runScan = () => {
    const trimmed = inputText.trim();
    if (!trimmed) {
      onNotify('Taramak için önce rapor metninizi kutuya yapıştırın veya örnek metni yükleyin.');
      return;
    }

    const lower = trimmed.toLowerCase();
    const matchedIds: string[] = [];
    const missingIds: string[] = [];

    HMK_CRITERIA.forEach((criterion) => {
      const hit = criterion.keywords.some((kw) => lower.includes(kw));
      if (hit) matchedIds.push(criterion.id);
      else missingIds.push(criterion.id);
    });

    // Length & structure bonus up to 14 pts, criterion matches up to 86 pts
    const wordCount = trimmed.split(/\s+/).length;
    const structureBonus = wordCount >= 40 ? 14 : Math.round((wordCount / 40) * 14);
    const score = Math.min(99, Math.round((matchedIds.length / HMK_CRITERIA.length) * 86) + structureBonus);

    const result: HmkScanResult = {
      id: `scan-${Date.now()}`,
      timestamp: new Date().toLocaleString('tr-TR'),
      excerpt: trimmed.slice(0, 90) + (trimmed.length > 90 ? '…' : ''),
      score,
      matchedIds,
      missingIds,
    };

    setLastResult(result);
    onAddScanResult(result);
    onNotify(`HMK m.279 taraması tamamlandı: %${score} (${matchedIds.length}/${HMK_CRITERIA.length} kriter tespit edildi).`);
  };

  const improvementSummary = useMemo(() => {
    if (!lastResult) return null;
    if (lastResult.missingIds.length === 0) {
      return 'Tüm 7 temel kriter metinde karşılık buldu. Teslim öncesi rakam tutarlılığını, kaynak atıflarını ve hukuki nitelendirme içermediğini son kez gözden geçirin.';
    }
    const missingTitles = HMK_CRITERIA.filter((c) => lastResult.missingIds.includes(c.id))
      .map((c) => c.title)
      .join(', ');
    return `Eksik görünen kriterler (${missingTitles}) için ilgili bölümlere somut tespit + belge dayanağı + teknik gerekçe üçlüsünü eklemeniz önerilir.`;
  }, [lastResult]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-forest-900">HMK 279 Uygunluk Tarayıcı</h1>
          <p className="text-sm text-ink-muted mt-1">
            Rapor taslağınızı 7 zorunlu HMK m.279 kriterine göre tarayın ve eksik görünen bölümleri anında tespit edin.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onChangeInputText(SAMPLE_REPORT_SNIPPET);
            onNotify('Örnek anonim rapor metni kutuya yüklendi.');
          }}
          className="px-3.5 py-2 text-xs font-medium text-forest-900 bg-surface border border-hairline hover:bg-forest-50 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
        >
          Örnek Metin Yükle
        </button>
      </div>

      <div className="bg-harvest-50 border border-harvest-500/40 rounded-xl p-4 text-xs text-ink leading-relaxed">
        <span className="font-semibold text-harvest-700">Bilgilendirme:</span> Tarayıcı yalnızca anahtar kavram ve yapı
        kontrolüne dayalı rehber puan üretir; hukuki danışma değildir ve raporun hukuken yeterli olduğunu onaylamaz.
        Metin yalnızca kendi tarayıcınızda işlenir.
      </div>

      {/* Scanner Input + Score Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 bg-surface border border-hairline rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <label htmlFor="hmk-scanner-input" className="block text-xs font-semibold text-forest-900 mb-1.5">
              Rapor Metni (Anonimleştirilmiş Taslak)
            </label>
            <textarea
              id="hmk-scanner-input"
              rows={9}
              value={inputText}
              onChange={(e) => onChangeInputText(e.target.value)}
              placeholder="Rapor metninizi buraya yapıştırın... Örn: Keşif tarihinde yapılan ölçümde tespitler kaydedilmiş, yöntem açıklanmış, gerekçeli teknik görüş sunulmuştur."
              className="w-full p-3.5 text-sm leading-relaxed bg-canvas border border-hairline rounded-xl focus:outline-2 focus:outline-forest-800 resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-ink-muted font-mono tabular-nums">
              {inputText.trim() ? `${inputText.trim().split(/\s+/).length} kelime` : '0 kelime'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onChangeInputText('')}
                className="px-3.5 py-2 text-xs font-medium text-ink-muted hover:text-ink border border-hairline rounded-lg cursor-pointer"
              >
                Temizle
              </button>
              <button
                type="button"
                onClick={runScan}
                className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-forest-950 bg-harvest-500 hover:bg-[#D49D35] rounded-lg transition-colors cursor-pointer"
              >
                <Scale className="w-4 h-4" />
                <span>Metni Tara</span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 bg-surface border border-hairline rounded-xl p-5 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-ink-muted">Tarama Sonucu</p>
            {lastResult ? (
              <>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-mono tabular-nums text-5xl font-semibold text-forest-900">
                    %{lastResult.score}
                  </span>
                  <span className="text-xs text-ink-muted">
                    {lastResult.matchedIds.length}/{HMK_CRITERIA.length} kriter
                  </span>
                </div>
                <p className="text-xs font-medium mt-2 text-forest-800">
                  {lastResult.score >= 80
                    ? 'Durum: Yüksek yapısal kapsam'
                    : lastResult.score >= 55
                      ? 'Durum: Orta kapsam — eksik kriterleri tamamlayın'
                      : 'Durum: Düşük kapsam — temel bölümler eksik görünüyor'}
                </p>
                <div className="mt-4 pt-4 border-t border-hairline">
                  <p className="text-xs font-semibold text-forest-900">İyileştirme Önerisi</p>
                  <p className="text-xs text-ink-muted mt-1 leading-relaxed">{improvementSummary}</p>
                </div>
              </>
            ) : (
              <div className="mt-4 text-sm text-ink-muted leading-relaxed">
                Henüz tarama yapılmadı. Rapor metninizi yapıştırıp <span className="font-semibold text-ink">Metni Tara</span>{' '}
                butonuna bastığınızda 7 kriterin ayrıntılı sonucu burada görünür.
              </div>
            )}
          </div>
          {lastResult && (
            <p className="text-[11px] text-ink-muted font-mono tabular-nums pt-4 border-t border-hairline mt-4">
              Son tarama: {lastResult.timestamp}
            </p>
          )}
        </div>
      </div>

      {/* 7 Criteria Detailed Cards */}
      <section>
        <h2 className="font-serif text-xl font-semibold text-forest-900 mb-3">7 Zorunlu HMK m.279 Kriteri</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HMK_CRITERIA.map((criterion, idx) => {
            const matched = lastResult ? lastResult.matchedIds.includes(criterion.id) : null;
            return (
              <div key={criterion.id} className="bg-surface border border-hairline rounded-xl p-5 space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono tabular-nums text-ink-muted">Kriter 0{idx + 1}</p>
                    <h3 className="font-serif text-lg font-semibold text-forest-900">{criterion.title}</h3>
                  </div>
                  {matched !== null && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap shrink-0 ${
                        matched ? 'text-[#16A34A]' : 'text-[#D97706]'
                      }`}
                    >
                      {matched ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                      <span>{matched ? 'Tespit Edildi' : 'Eksik Görünüyor'}</span>
                    </span>
                  )}
                </div>
                <p className="text-sm text-ink">{criterion.question}</p>
                <div className="pt-2 border-t border-hairline space-y-1.5 text-xs leading-relaxed">
                  <p>
                    <span className="font-semibold text-forest-800">Uygun örnek:</span>{' '}
                    <span className="text-ink-muted">{criterion.goodExample}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-[#B91C1C]">Uygun değil:</span>{' '}
                    <span className="text-ink-muted">{criterion.badExample}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-ink">Öneri:</span>{' '}
                    <span className="text-ink-muted">{criterion.suggestion}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Persistent Scan History */}
      <section className="bg-surface border border-hairline rounded-xl p-5">
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-hairline">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-forest-800" />
            <h2 className="font-serif text-lg font-semibold text-forest-900">Tarama Geçmişi (Son 10 Kayıt)</h2>
          </div>
          {scanHistory.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-[#DC2626] cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Geçmişi Temizle</span>
            </button>
          )}
        </div>

        {scanHistory.length === 0 ? (
          <p className="text-sm text-ink-muted mt-4">Henüz kayıtlı tarama geçmişi bulunmuyor.</p>
        ) : (
          <div className="divide-y divide-hairline mt-2">
            {scanHistory.map((item) => (
              <div key={item.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                <div className="min-w-0">
                  <p className="text-xs font-mono tabular-nums text-ink-muted">{item.timestamp}</p>
                  <p className="text-ink truncate mt-0.5">{item.excerpt}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono tabular-nums text-sm font-semibold text-forest-900">%{item.score}</span>
                  <span className="text-xs text-ink-muted font-mono tabular-nums">
                    {item.matchedIds.length}/{HMK_CRITERIA.length} kriter
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
