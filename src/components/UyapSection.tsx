import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { UYAP_APPLICATION_STEPS, UYAP_FAQS, UYAP_SPECIALTIES, UYAP_STAGES } from '../data/legalAndReference';

export function UyapSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-forest-900">UYAP Başvuru ve Görev Süreci Rehberi</h1>
        <p className="text-sm text-ink-muted mt-1">
          8 adımlı başvuru akışı, 7 aşamalı görevlendirme zaman çizelgesi, uzmanlık alanları ve sık sorulan sorular.
        </p>
      </div>

      <div className="bg-harvest-50 border border-harvest-500/40 rounded-xl p-4 text-xs text-ink leading-relaxed">
        <span className="font-semibold text-harvest-700">Resmî İşlem Kuralı:</span> Görevlendirme kabulü, mazeret/ret,
        keşif, ek süre ve rapor yükleme işlemleri yalnızca resmî UYAP Bilirkişi Portalı üzerinden yürütülür. Bu portal
        UYAP’a bağlanmaz ve yasal süre hatırlatması yapmaz.
      </div>

      {/* 8 Quick Application Steps */}
      <section className="bg-surface border border-hairline rounded-xl p-6">
        <h2 className="font-serif text-xl font-semibold text-forest-900">8 Adımda UYAP Görev Akışı</h2>
        <ol className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm">
          {UYAP_APPLICATION_STEPS.map((stepText, idx) => (
            <li key={idx} className="flex items-baseline gap-3">
              <span className="font-mono tabular-nums text-xs font-semibold text-forest-800 shrink-0">
                0{idx + 1}.
              </span>
              <span className="text-ink leading-relaxed">{stepText}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* 7-Stage Detailed Timeline */}
      <section className="space-y-3">
        <h2 className="font-serif text-xl font-semibold text-forest-900">7 Aşamalı Görev Süreci</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {UYAP_STAGES.map((stage) => (
            <article key={stage.step} className="bg-surface border border-hairline rounded-xl p-5 space-y-2.5">
              <p className="font-mono tabular-nums text-xs font-semibold text-forest-800">Aşama 0{stage.step}</p>
              <h3 className="font-serif text-lg font-semibold text-forest-900">{stage.title}</h3>
              <p className="text-sm text-ink leading-relaxed">{stage.description}</p>
              <div className="pt-2.5 border-t border-hairline text-xs space-y-1">
                <p>
                  <span className="font-semibold text-forest-900">Gerekli Belgeler:</span>{' '}
                  <span className="text-ink-muted">{stage.documents}</span>
                </p>
                <p>
                  <span className="font-semibold text-[#B91C1C]">Sık Hata:</span>{' '}
                  <span className="text-ink-muted">{stage.commonMistake}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Specialty Areas */}
      <section className="bg-surface border border-hairline rounded-xl p-6">
        <h2 className="font-serif text-xl font-semibold text-forest-900">Ziraat ve Gıda Uzmanlık Alanları</h2>
        <p className="text-xs text-ink-muted mt-1">
          Bölge kurulu listelerinde yer alan temel uzmanlık alt başlıklarının genel görünümü.
        </p>
        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-ink list-disc pl-5">
          {UYAP_SPECIALTIES.map((sp) => (
            <li key={sp}>{sp}</li>
          ))}
        </ul>
      </section>

      {/* 8 Distinct FAQs */}
      <section className="bg-surface border border-hairline rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-hairline">
          <h2 className="font-serif text-xl font-semibold text-forest-900">Sık Sorulan Sorular (8 Soru)</h2>
        </div>
        <div className="divide-y divide-hairline">
          {UYAP_FAQS.map((faq, idx) => {
            const open = openFaqIndex === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(open ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-canvas/60 transition-colors cursor-pointer"
                >
                  <span className="text-sm font-semibold text-forest-900">
                    <span className="font-mono tabular-nums text-ink-muted mr-2">0{idx + 1}.</span>
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-ink-muted shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                {open && <div className="px-6 pb-4 text-sm text-ink-muted leading-relaxed">{faq.a}</div>}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
