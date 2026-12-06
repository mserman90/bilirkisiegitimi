import { ArrowRight, CheckSquare, Compass, FileText, Gavel, GraduationCap, Scale, Table2 } from 'lucide-react';
import type { SectionId } from '../types/portal';

interface OverviewSectionProps {
  completedLessonsCount: number;
  totalLessonsCount: number;
  savedReportsCount: number;
  scansCount: number;
  checklistDoneCount: number;
  checklistTotalCount: number;
  latestScanScore: number | null;
  onNavigate: (section: SectionId) => void;
  onLoadExample: (index: number) => void;
}

export function OverviewSection({
  completedLessonsCount,
  totalLessonsCount,
  savedReportsCount,
  scansCount,
  checklistDoneCount,
  checklistTotalCount,
  latestScanScore,
  onNavigate,
  onLoadExample,
}: OverviewSectionProps) {
  const checklistPct = checklistTotalCount > 0 ? Math.round((checklistDoneCount / checklistTotalCount) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Split Hero Banner — items-stretch balance */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 bg-forest-900 text-white rounded-2xl p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-harvest-100">
              HMK m.279 Uyumlu · Ziraat, Gıda Mühendisliği ve Veteriner Hekimlik · Çalışma Portalı
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white mt-3 leading-tight max-w-2xl">
              Zirai Bilirkişilik Bilgi ve Raporlama Portalı
            </h1>
            <p className="text-white/85 text-base leading-relaxed mt-4 max-w-2xl">
              Mahkeme bilirkişisi ziraat mühendisleri, gıda mühendisleri, veteriner hekimler ve hukukçular için 7 adımlı
              rapor sihirbazı, 20 anonimleştirilmiş branş örneği, HMK m.279 tarayıcısı, içtihat, mevzuat, UYAP rehberi ve
              verim cetvelleri tek çalışma ortamında.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('wizard')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-harvest-500 hover:bg-[#D49D35] text-forest-950 font-semibold text-sm rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Yeni Rapor Oluştur</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('examples')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-medium text-sm rounded-lg border border-white/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>20 Rapor Örneğini İncele</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('education')}
              className="px-4 py-2.5 text-sm font-medium text-white/90 hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Eğitime Başla
            </button>
          </div>
        </div>

        {/* Right Companion Card: Live HMK 279 Readiness */}
        <div className="lg:col-span-4 bg-surface border border-hairline rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-ink-muted">HMK m.279 Uyum Denetimi</p>
            <h2 className="font-serif text-xl font-semibold text-forest-900 mt-1">7 Zorunlu Kriter Tarayıcısı</h2>
            <div className="mt-5 flex items-baseline gap-2">
              <span className="font-mono tabular-nums text-5xl font-semibold text-forest-900">
                %{latestScanScore ?? 86}
              </span>
              <span className="text-xs text-ink-muted">
                {latestScanScore !== null ? 'Son tarama puanınız' : 'Örnek referans puanı'}
              </span>
            </div>
            <p className="text-sm text-ink-muted mt-3 leading-relaxed">
              Görev sınırı, inceleme yöntemi, somut maddi tespitler, gerekçeli görüş, sorularla uyum, tarih/imza ve
              tarafsızlık ilkelerini teslim öncesi denetleyin.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('hmk')}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-forest-900 hover:bg-forest-800 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <Scale className="w-4 h-4" />
            <span>Tarayıcıyı Aç</span>
          </button>
        </div>
      </section>

      {/* Full-width 4-column Activity Metrics Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('saved')}
          className="bg-surface border border-hairline rounded-xl p-5 text-left hover:border-forest-700/40 transition-colors cursor-pointer"
        >
          <p className="text-xs text-ink-muted">Kayıtlı Raporlar</p>
          <p className="font-mono tabular-nums text-2xl font-semibold text-forest-900 mt-1">{savedReportsCount}</p>
          <p className="text-xs text-ink-muted mt-1">Bu tarayıcıda saklı taslak</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('education')}
          className="bg-surface border border-hairline rounded-xl p-5 text-left hover:border-forest-700/40 transition-colors cursor-pointer"
        >
          <p className="text-xs text-ink-muted">Eğitim İlerlemesi</p>
          <p className="font-mono tabular-nums text-2xl font-semibold text-forest-900 mt-1">
            {completedLessonsCount} / {totalLessonsCount}
          </p>
          <p className="text-xs text-ink-muted mt-1">6 modül · tamamlanan ders</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('checklist')}
          className="bg-surface border border-hairline rounded-xl p-5 text-left hover:border-forest-700/40 transition-colors cursor-pointer"
        >
          <p className="text-xs text-ink-muted">Dosya Kontrol Listesi</p>
          <p className="font-mono tabular-nums text-2xl font-semibold text-forest-900 mt-1">%{checklistPct}</p>
          <p className="text-xs text-ink-muted mt-1">
            {checklistDoneCount} / {checklistTotalCount} madde işaretli
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('hmk')}
          className="bg-surface border border-hairline rounded-xl p-5 text-left hover:border-forest-700/40 transition-colors cursor-pointer"
        >
          <p className="text-xs text-ink-muted">HMK 279 Taramaları</p>
          <p className="font-mono tabular-nums text-2xl font-semibold text-forest-900 mt-1">{scansCount}</p>
          <p className="text-xs text-ink-muted mt-1">Kaydedilen denetim geçmişi</p>
        </button>
      </section>

      {/* Primary Workflow Modules */}
      <section>
        <div className="flex items-end justify-between gap-4 mb-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest-900">Çalışma Modülleri</h2>
            <p className="text-sm text-ink-muted mt-0.5">
              Dosya kabulünden keşfe, hesaplamadan UYAP teslimine kadar tüm araçlar.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              id: 'wizard' as SectionId,
              icon: Compass,
              title: '7 Adımlı Rapor Sihirbazı',
              meta: '20 şablon · 8 Ziraat · 6 Gıda · 6 Veteriner',
              desc: 'Künye, taraflar, görev, yöntem, tespit, gerekçeli görüş ve yazdırılabilir önizleme adımlarıyla rapor taslağı hazırlayın.',
            },
            {
              id: 'examples' as SectionId,
              icon: FileText,
              title: 'Anonim Rapor Örnekleri',
              meta: '20 kurgusal eğitim örneği',
              desc: 'Don, dolu, kamulaştırma, gıda hijyeni/HACCP, veteriner cerrahi komplikasyon, salgın ve gizli ayıp örneklerini tek tıkla sihirbaza aktarın.',
            },
            {
              id: 'caselaw' as SectionId,
              icon: Gavel,
              title: 'İçtihat ve Mevzuat',
              meta: '10 temsili karar · 14 madde · 15 ilke',
              desc: 'Konu, mahkeme ve yıl filtreli içtihat özetleri ile HMK, 6754 sayılı Kanun ve Yönetmelik esaslarını inceleyin.',
            },
            {
              id: 'tables' as SectionId,
              icon: Table2,
              title: 'Verim Cetvelleri ve Hesaplayıcı',
              meta: '20 ürün · Hayvan · Yem · Net Gelir',
              desc: 'Temsili bitkisel verim, hayvan ırkı ve yem tabloları ile net gelir ve kamulaştırma kapitalizasyon hesabı yapın.',
            },
            {
              id: 'checklist' as SectionId,
              icon: CheckSquare,
              title: 'Kontrol Listesi ve UYAP',
              meta: '35 madde · 7 aşama · 8 SSS',
              desc: 'Görevlendirme, keşif, rapor yazımı ve teslim aşamalarında kritik açık maddeleri kalıcı olarak takip edin.',
            },
            {
              id: 'education' as SectionId,
              icon: GraduationCap,
              title: 'Eğitim ve Bilgi Merkezi',
              meta: '6 modül · 23 ders · 12 uzman yazısı',
              desc: 'Etkileşimli kontrol soruları ile bilginizi sınayın, ders ilerlemenizi kaydedin ve uygulama yazılarını okuyun.',
            },
          ].map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="group bg-surface border border-hairline rounded-xl p-5 text-left hover:border-forest-700/50 transition-colors flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Icon className="w-5 h-5 text-forest-800" />
                    <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-forest-900 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-forest-900 mt-3">{mod.title}</h3>
                  <p className="text-xs text-ink-muted mt-1">{mod.meta}</p>
                  <p className="text-sm text-ink-muted mt-2.5 leading-relaxed">{mod.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick-Load Sample Templates Strip */}
      <section className="bg-surface border border-hairline rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-hairline">
          <div>
            <h2 className="font-serif text-xl font-semibold text-forest-900">Hızlı Başlangıç Şablonları</h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Eğitim amaçlı kurgusal örneklerden birini doğrudan 7 adımlı rapor sihirbazına yükleyin.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('examples')}
            className="text-xs font-semibold text-forest-800 hover:text-forest-950 underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tüm 20 örneği görüntüle
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { idx: 0, title: 'Don Zararı', sub: 'Ziraat · Bahçe Bitkileri' },
            { idx: 5, title: 'Kamulaştırma + Muhdesat', sub: 'Ziraat · Net Gelir Yöntemi' },
            { idx: 8, title: 'Gıda Zehirlenmesi', sub: 'Gıda Müh. · Toplu Yemek' },
            { idx: 12, title: 'Hijyen / HACCP Denetimi', sub: 'Gıda Müh. · KKN Kayıtları' },
            { idx: 14, title: 'Klinik / Cerrahi Komplikasyon', sub: 'Veteriner Hekimlik · Epikriz' },
            { idx: 15, title: 'Salgın Hastalık ve Biyogüvenlik', sub: 'Veteriner Hekimlik · TÜRKVET' },
          ].map((item) => (
            <button
              key={item.idx}
              type="button"
              onClick={() => onLoadExample(item.idx)}
              className="p-3.5 rounded-lg border border-hairline hover:bg-forest-50 hover:border-forest-700/40 text-left transition-colors cursor-pointer"
            >
              <p className="text-sm font-semibold text-forest-900">{item.title}</p>
              <p className="text-xs text-ink-muted mt-0.5">{item.sub}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
