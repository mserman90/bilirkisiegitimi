import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { LegalConsent } from '../types/portal';

export function GuideSection() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-forest-900">Detaylı Kullanım Kılavuzu</h1>
        <p className="text-sm text-ink-muted mt-1">
          Portal modüllerinin doğru kullanım adımları, sınırlar, yedekleme ve sorun giderme rehberi.
        </p>
      </div>

      <div className="bg-harvest-50 border border-harvest-500/40 rounded-xl p-4 text-xs text-ink leading-relaxed">
        <span className="font-semibold text-harvest-700">Temel Kural:</span> Bu kılavuz bilgilendiricidir. Yargılama
        usulü, süre ve görev konularında her dosyada görevli mahkemenin yazısı ve UYAP tebligatı esastır.
      </div>

      <div className="space-y-4 text-sm leading-relaxed">
        <section className="bg-surface border border-hairline rounded-xl p-6 space-y-2">
          <h2 className="font-serif text-xl font-semibold text-forest-900">0. Önce Bunu Okuyun — 60 Saniyelik Özet</h2>
          <ol className="list-decimal pl-5 space-y-1.5 text-ink">
            <li>Bu portal bir çalışma ve rehber aracıdır; mahkeme, UYAP veya resmî kurum değildir.</li>
            <li>Raporu her zaman kendi keşif, ölçüm ve belge tespitlerinizle yazın; kurgusal örneği değiştirmeden kullanmayın.</li>
            <li>Hassas kişisel verileri (TC kimlik no, sağlık kayıtları, taraf özel bilgileri) çalışma alanlarına yazmayın.</li>
            <li>Teslim öncesi HMK 279 Tarayıcı’daki 7 kriteri ve Kontrol Listesi’ni tek tek doğrulayın.</li>
            <li>Yasal süreleri daima UYAP Bilirkişi Portalı üzerinden takip edin; bu portal süre hatırlatması yapmaz.</li>
          </ol>
        </section>

        {[
          {
            title: '1. Profil ve Çalışma Oturumu',
            body: 'Profil ve Tercihler bölümünden Ad Soyad, Rol, Uzmanlık Alanı ve Sicil No bilgilerinizi kaydedebilirsiniz. Bilgiler yalnızca bu tarayıcıda saklanır. Ortak cihazlarda işiniz bitince Çıkış Yap / Temizle butonunu kullanın.',
          },
          {
            title: '2. Eğitim Modülleri (6 Modül / 23 Ders)',
            body: 'İlgili branş dosyasına başlamadan önce modül derslerini okuyun, ders sonu kontrol sorusuyla kendinizi sınayın ve Dersi Tamamla ile ilerlemenizi kaydedin. Eğitim tamamlama resmî sertifika yerine geçmez.',
          },
          {
            title: '3. Rapor Sihirbazı — 7 Adım ve 20 Şablon',
            body: '20 şablondan (8 Ziraat, 6 Gıda Mühendisliği, 6 Veteriner Hekimlik) birini seçin. İsterseniz eğitim amaçlı kurgusal örneği 7 adıma yükleyip düzenleyebilir, ardından canlı önizlemeden Yazdır / PDF veya TXT çıktısı alabilir ve Kayıtlı Raporlarım bölümüne kaydedebilirsiniz.',
          },
          {
            title: '4. HMK 279 Tarayıcı',
            body: 'Rapor metninizi yapıştırıp Metni Tara butonuna basın. Araç 7 zorunlu HMK m.279 kriterini ayrı ayrı analiz ederek eksik görünen başlıkları ve önerileri listeler. Son 10 tarama geçmişte saklanır.',
          },
          {
            title: '5. İçtihat Arama ve Mevzuat',
            body: 'İçtihat kayıtları temsili/demo niteliğindedir; gerçek karar numarası içermez. Mevzuat bölümü 14 temel madde özeti ve 15 rehber ilke sunar; tam metinler için mevzuat.gov.tr ve Resmî Gazete esas alınır.',
          },
          {
            title: '6. Kontrol Listesi (35 Madde) ve UYAP Rehberi',
            body: '6 kategoride 35 maddelik kontrol listesi kritik açık maddeleri sayar ve ilerlemenizi tarayıcıda korur. UYAP Rehberi 8 başvuru adımı, 7 aşamalı görev süreci ve 8 sık sorulan soru içerir.',
          },
          {
            title: '7. Verim Cetvelleri ve Net Gelir Hesaplayıcı',
            body: 'Bitkisel 20 ürün, hayvan ırkları ve yem değerleri temsili örnek verilerdir. Herhangi bir ürün satırından “Hesaba Aktar” ile verileri Net Gelir ve Kamulaştırma Kapitalizasyon Hesaplayıcı’ya aktarabilirsiniz.',
          },
          {
            title: '8. Veri Arşivi, JSON Yedekleme ve Sorun Giderme',
            body: 'Tüm kayıtlarınız yalnızca bu tarayıcıda saklanır. Tarayıcı verisi temizlenmeden veya cihaz değiştirmeden önce Veri Arşivi bölümünden “Tüm Kayıtları Dışa Aktar (JSON)” ile yedeğinizi alın. Yazdırma çıktısında tarayıcı kenar boşluklarını Varsayılan olarak seçin.',
          },
        ].map((item) => (
          <section key={item.title} className="bg-surface border border-hairline rounded-xl p-5 space-y-1.5">
            <h2 className="font-serif text-lg font-semibold text-forest-900">{item.title}</h2>
            <p className="text-ink-muted">{item.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

interface LegalSectionProps {
  consent: LegalConsent | null;
  onSaveConsent: () => void;
}

export function LegalSection({ consent, onSaveConsent }: LegalSectionProps) {
  const [tab, setTab] = useState<'yasal' | 'kvkk' | 'kurumsal'>('yasal');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-forest-900">Yasal Uyarı, KVKK ve Kurumsal Bilgiler</h1>
          <p className="text-sm text-ink-muted mt-1">
            Sorumluluk sınırları, veri işleme esasları, KVKK aydınlatma metni ve kurumsal ilkeler.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-surface rounded-lg border border-hairline shrink-0 self-start">
          {[
            { id: 'yasal' as const, label: 'Zorunlu Yasal Uyarı' },
            { id: 'kvkk' as const, label: 'KVKK / Gizlilik' },
            { id: 'kurumsal' as const, label: 'Kurumsal ve SSS' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === t.id ? 'bg-forest-900 text-white' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'yasal' && (
        <div className="space-y-4 text-sm leading-relaxed">
          <div className="bg-harvest-50 border border-harvest-500/40 rounded-xl p-4 text-xs text-ink">
            <span className="font-semibold text-harvest-700">Yayına Alma Notu:</span> Aşağıdaki metin genel bilgilendirme
            şablonudur; hukukçu incelemesinden geçirilmeden resmî taahhüt olarak kullanılmamalıdır. Köşeli parantezli
            yayıncı alanları yayın öncesi doldurulmalıdır.
          </div>

          {[
            ['1. Bu portal nedir, ne değildir?', 'Bu portal bir bilgi ve çalışma aracıdır. Mahkeme, savcılık, Adalet Bakanlığı, UYAP, bilirkişilik bölge kurulu veya oda değildir. Kullanıcının yerine bilirkişilik yapmaz, raporu onaylamaz, süre işletmez ve tebligat göndermez.'],
            ['2. Hukuki danışma değildir', 'Eğitim, rehber, şablon, HMK 279 tarayıcı, içtihat özeti, mevzuat özeti, cetvel ve hesaplayıcı içerikleri hukuki danışma veya resmî görüş değildir. Nihai raporun doğruluğundan ve hukuka uygunluğundan kullanıcı bizzat sorumludur.'],
            ['3. İçtihat ve mevzuat', 'İçtihat kayıtları temsili/demo niteliğindedir; gerçek esas/karar numarası içermez. Mevzuat içerikleri özet niteliğindedir; güncel ve tam metin için mevzuat.gov.tr ve Resmî Gazete esas alınır.'],
            ['4. Cetvel, verim ve fiyat verileri', 'Cetvellerdeki verim, rayiç fiyat, ırk ve yem değerleri temsili örnek veridir; resmî tarife veya borsa fiyatı yerine geçmez. Hesaplayıcı sonuçları tahmini ve bilgilendiricidir.'],
            ['5. HMK 279 puanı ve taslaklar', 'HMK 279 puanı anahtar kavramlara dayalı rehber göstergedir; raporun HMK’ya uygun olduğunu kanıtlamaz. Hazır şablon taslakları kullanıcı tarafından kendi dosya verileriyle gözden geçirilmeden kullanılmamalıdır.'],
            ['6. Bilirkişilik yükümlülükleri ve sorumluluk sınırı', 'Bilirkişinin tarafsızlık, dürüstlük, görev sınırında kalma, süreye uyma, sır saklama ve gerekçeli rapor sunma yükümlülükleri 6754 sayılı Kanun ve HMK hükümlerine tabidir; portal bu yükümlülükleri hafifletmez.'],
            ['7. Yayıncı bilgileri [Yayına Almadan Doldurun]', 'Yayıncı / Veri Sorumlusu: [Ad Soyad / Unvan] · İletişim: [E-posta / Adres] · Yayın Tarihi: [GG.AA.YYYY] · Son Güncelleme: [GG.AA.YYYY].'],
          ].map(([h, p]) => (
            <section key={h} className="bg-surface border border-hairline rounded-xl p-5 space-y-1.5">
              <h2 className="font-serif text-lg font-semibold text-forest-900">{h}</h2>
              <p className="text-ink-muted">{p}</p>
            </section>
          ))}
        </div>
      )}

      {tab === 'kvkk' && (
        <div className="space-y-4 text-sm leading-relaxed">
          <section className="bg-surface border border-hairline rounded-xl p-6 space-y-3">
            <h2 className="font-serif text-xl font-semibold text-forest-900">Hangi Veriler Nerede Saklanır?</h2>
            <p className="text-ink-muted">
              Bu uygulama güvenlik öncelikli olarak yalnızca tarayıcınızın yerel depolamasını (localStorage) kullanır.
              Hiçbir rapor metni, profil bilgisi veya dosya adı haricî/herkese açık bir sunucuya gönderilmez; reklam veya
              davranış takibi çerezi kullanılmaz.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border border-hairline rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-canvas text-ink-muted border-b border-hairline">
                    <th className="py-2 px-3 text-left font-semibold">Veri</th>
                    <th className="py-2 px-3 text-left font-semibold">Saklama Yeri</th>
                    <th className="py-2 px-3 text-left font-semibold">Zorunlu mu?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  <tr>
                    <td className="py-2 px-3">Profil (Ad, Rol, Uzmanlık, Sicil)</td>
                    <td className="py-2 px-3">Yalnızca yerel tarayıcı (localStorage)</td>
                    <td className="py-2 px-3">Hayır</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3">Rapor taslakları ve başlıkları</td>
                    <td className="py-2 px-3">Yalnızca yerel tarayıcı (localStorage)</td>
                    <td className="py-2 px-3">Hayır</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3">HMK tarama geçmişi, kontrol listesi, eğitim</td>
                    <td className="py-2 px-3">Yalnızca yerel tarayıcı (localStorage)</td>
                    <td className="py-2 px-3">Hayır</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3">Arşiv dosya adı referansı (içerik yüklenmez)</td>
                    <td className="py-2 px-3">Yalnızca yerel tarayıcı (localStorage)</td>
                    <td className="py-2 px-3">Hayır</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-ink-muted">
              Şifre, TC kimlik no, konum, kredi kartı, sağlık/ceza/banka bilgisi toplanmaz. Bu bilgileri hiçbir alana
              yazmayınız. KVKK m.11 kapsamındaki haklarınız ve yayıncı başvuru kanalı yayın öncesi veri sorumlusu
              tarafından doldurulmalıdır.
            </p>
          </section>

          <section className="bg-surface border border-hairline rounded-xl p-6 space-y-3">
            <h2 className="font-serif text-lg font-semibold text-forest-900">Bilgilendirme ve Sorumluluk Onayı</h2>
            <p className="italic text-ink-muted">
              “Zirai Bilirkişilik Bilgi Portalı’nın Kullanım Kılavuzu, Yasal Uyarı ve KVKK Aydınlatma Metni’ni okudum.
              Portala hassas kişisel veri yazmayacağımı, içeriklerin hukuki danışma olmadığını ve nihai bilirkişi
              raporundan bizzat sorumlu olduğumu kabul ediyorum.”
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onSaveConsent}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Onayı Bu Tarayıcıda Kaydet</span>
              </button>
              {consent?.accepted && (
                <span className="text-xs text-forest-800 font-mono tabular-nums">
                  Onay kaydedildi: {consent.timestamp}
                </span>
              )}
            </div>
          </section>
        </div>
      )}

      {tab === 'kurumsal' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm leading-relaxed">
          <section className="bg-surface border border-hairline rounded-xl p-5 space-y-2">
            <h2 className="font-serif text-lg font-semibold text-forest-900">Hakkımızda ve İlkeler</h2>
            <p className="text-ink-muted">
              Bu portal, ziraat ve gıda mühendisliği bilirkişilik uygulamalarında HMK m.279 uyumlu rapor taslağı,
              eğitim, içtihat ilkeleri, mevzuat ve hesaplama araçlarına tek noktadan düzenli erişim sağlamak için
              hazırlanmıştır. Temel ilkeler: tarafsızlık, denetlenebilirlik ve sade Türkçe.
            </p>
          </section>

          <section className="bg-surface border border-hairline rounded-xl p-5 space-y-2">
            <h2 className="font-serif text-lg font-semibold text-forest-900">İletişim ve Resmî Kanallar</h2>
            <p className="text-ink-muted">
              Portal üzerinden uydurma e-posta veya resmî kurum iletişim formu sunulmaz. Dosya, görevlendirme, ek süre ve
              ücret yazışmaları yalnızca görevli mahkeme ve UYAP Bilirkişi Portalı kanalları üzerinden yürütülür.
            </p>
          </section>

          <section className="bg-surface border border-hairline rounded-xl p-5 space-y-2 md:col-span-2">
            <h2 className="font-serif text-lg font-semibold text-forest-900">Hızlı Sık Sorulan Sorular</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs">
              <div>
                <p className="font-semibold text-forest-900">Raporu nasıl başlatırım?</p>
                <p className="text-ink-muted mt-1">
                  Üst çubuktaki “Yeni Rapor” veya Rapor Sihirbazı bölümünden 14 branş şablonundan birini seçerek.
                </p>
              </div>
              <div>
                <p className="font-semibold text-forest-900">HMK 279 puanı nasıl yükselir?</p>
                <p className="text-ink-muted mt-1">
                  Görev, inceleme yöntemi, maddi tespitler, gerekçeli görüş, sonuç ve tarih/imza bölümlerini somut
                  dayanaklarla doldurarak.
                </p>
              </div>
              <div>
                <p className="font-semibold text-forest-900">İçtihat ve cetveller resmî midir?</p>
                <p className="text-ink-muted mt-1">
                  Hayır; eğitim ve çalışma amaçlı temsili/demo verilerdir. Gerçek dosyada resmî kaynaklarla doğrulayın.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
