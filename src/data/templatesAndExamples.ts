import type { ReportExample, WizardStepData } from '../types/portal';

export interface WizardStepMeta {
  key: keyof WizardStepData;
  index: number;
  title: string;
  guidance: string;
  evidenceHint: string;
  placeholder: string;
}

export const WIZARD_STEPS: WizardStepMeta[] = [
  {
    key: 'kunye',
    index: 0,
    title: 'Künye',
    guidance:
      'Mahkeme adı, esas/dosya numarası, görevlendirme tarihi, keşif tarihi ve bilirkişi uzmanlık/sicil bilgilerini eksiksiz yazın. Sık hata: görevlendirme veya değerleme tarihini belirtmemek.',
    evidenceHint: 'Görevlendirme yazısı, UYAP tebligat tarihi, bilirkişi sicil ve oda bilgisi.',
    placeholder:
      'Örn: [A] Asliye Hukuk Mahkemesi · Dosya No: [XXX] · Görevlendirme Tarihi: [GG.AA.YYYY] · Bilirkişi: [B.1 — Uzmanlık Alanı]',
  },
  {
    key: 'taraflar',
    index: 1,
    title: 'Taraflar ve Belgeler',
    guidance:
      'Davacı/davalı ve vekil bilgilerini (veya anonimleştirilmiş yer tutucuları) tarafsız dille aktarın; dosya kapsamında incelenen tüm belgeleri tek tek listeleyin.',
    evidenceHint: 'Dava ve cevap dilekçeleri, tapu/ÇKS kaydı, fatura, analiz raporu, keşif tutanağı.',
    placeholder:
      'Örn: Davacı: Taraf A · Davalı: Taraf B · İncelenen Belgeler: Dava dilekçesi, cevap dilekçesi, keşif tutanağı, ilgili teknik kayıtlar.',
  },
  {
    key: 'konu',
    index: 2,
    title: 'Konu ve Görev',
    guidance:
      'Mahkemenin bilirkişiye yönelttiği soruları ve görev sınırını aynen listeleyin; soruyu değiştirmeyin, görev dışı yeni soru eklemeyin.',
    evidenceHint: 'Ara karar metni, mahkeme müzekkeresi ve açık görev tanımı.',
    placeholder:
      'Örn: Sayın Mahkemenin [tarih] ara kararı uyarınca; iddia edilen olayın üründe/taşınmazda yol açtığı teknik etkinin ve hesap yönteminin tespiti.',
  },
  {
    key: 'yontem',
    index: 3,
    title: 'İnceleme Yöntemi',
    guidance:
      'Keşif tarihi, örnekleme noktaları, sayım/ölçüm yöntemi, karşılaştırma (kontrol parseli/grubu) ve başvurulan bilimsel veya mevzuat kaynaklarını açıklayın.',
    evidenceHint: 'Keşif tutanağı, fotoğraf kayıtları, meteoroloji istasyonu çıktısı, akredite laboratuvar metodu.',
    placeholder:
      'Örn: Keşif tarihinde taşınmaz/işletme yerinde incelenmiş, kontrol grubu ile karşılaştırmalı ölçüm yapılmış ve belgelerle çapraz kontrol edilmiştir.',
  },
  {
    key: 'tespit',
    index: 4,
    title: 'Maddi Tespitler',
    guidance:
      'Gözlenen olguları tarih, yer ve ölçülebilir değerlerle yazın. Varsayımı veya taraf beyanını kesin tespit gibi sunmayın.',
    evidenceHint: 'Yerinde sayım cetvelleri, sıcaklık/süre logları, fotoğraf ekleri, laboratuvar sonuç tablosu.',
    placeholder:
      'Örn: Parsel X üzerinde yapılan sayımda belirlenen ölçüm değerleri ve kontrol parseli karşılaştırması aşağıda sunulmuştur...',
  },
  {
    key: 'gorus',
    index: 5,
    title: 'Hesap ve Gerekçeli Görüş',
    guidance:
      'Her soruyu "tespit + dayanak + gerekçe" üçlüsüyle yanıtlayın. Teknik hesaplamaları açık formülle gösterin; hukuki nitelendirme veya kusur hükmü kurmayın.',
    evidenceHint: 'Verim/fiyat/gider dayanakları, mevzuat limit tabloları, bilimsel literatür referansları.',
    placeholder:
      'Örn: Teknik hesaplama yöntemi ve gerekçeli değerlendirme... Hukuki nitelendirme yapılmaksızın teknik bağ kurulmuştur.',
  },
  {
    key: 'sonucImza',
    index: 6,
    title: 'Sonuç, Tarih ve Önizleme',
    guidance:
      'Sorularla birebir uyumlu kısa sonuç cümlelerini yazın, "Takdir Sayın Mahkemenindir" ilkesiyle kapatın; tarih, tarafsızlık beyanı ve imza alanını kontrol edin.',
    evidenceHint: 'HMK m.279 zorunlu unsurları: görev, vakıa, gerekçe, sonuç, tarih ve imza.',
    placeholder:
      'Örn: Yukarıda açıklanan teknik tespit ve gerekçeler doğrultusunda görüşümüzü sunarız. Nihai hukuki takdir Sayın Mahkemenindir.',
  },
];

export const REPORT_EXAMPLES: ReportExample[] = [
  {
    id: 1,
    slug: 'don',
    discipline: 'ziraat',
    branchLabel: 'Don Zararı',
    templateName: 'Don zararı',
    title: 'Örnek 1 — Don Zararı (Bahçe Bitkileri: Sert Çekirdekli Meyve)',
    courtMeta: '[A] Asliye Hukuk Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.1 (Bahçe Bitkileri)',
    parties: 'Davacı: Taraf A · Davalı: Taraf B · Taşınmaz: Parsel X',
    task: '[Tarih] gecesi meydana geldiği iddia edilen don olayının ürün kaybına etkisinin teknik tespiti.',
    documents: 'Dava dilekçesi, cevap dilekçesi, meteoroloji verisi (istasyon çıktısı), parsel krokisi, keşif tutanağı.',
    method:
      'Keşifte 3 ayrı noktada örnek ağaç sayımı, çiçek ve meyve tutumu kontrolü, aynı yörede don görmeyen komşu parsel karşılaştırması yapıldı. Ölçüm ve fotoğraflar keşif tutanağına işlendi.',
    findings:
      "Parsel X'te 120 ağaçtan 78'inde çiçek dökülmesi gözlendi; meyve tutum oranı %35 olarak ölçüldü (kurgusal). Aynı yörede don görmeyen kontrol parselinde tutum oranı %82 olarak kaydedildi.",
    calculation:
      'Beklenen verim 800 kg/da − Gerçekleşen verim 280 kg/da = Kayıp 520 kg/da (kurgusal). 520 kg/da × [temsilî birim fiyat] = [temsilî tutar]. Bu hesap bir tazminat hükmü değil, teknik zarar hesabıdır.',
    conclusion:
      'Meteoroloji kayıtları ve yerinde sayım bulguları birlikte değerlendirildiğinde don olayı ile verim kaybı arasında teknik bağ kurulmuştur. Zararın hukuki sonucu ve miktara ilişkin nihai takdir Sayın Mahkemenindir.',
    commonMistake:
      'Meteoroloji istasyon verisini almadan "don oldu" demek; çiçek dökülmesini örnek ağaçlarda saymadan göz kararı oran yazmak. Yüksek mahkeme kararlarında donun verim düşüşüne etkisinin somut verilerle açıklanması aranmaktadır.',
  },
  {
    id: 2,
    slug: 'dolu',
    discipline: 'ziraat',
    branchLabel: 'Dolu Zararı',
    templateName: 'Dolu zararı',
    title: 'Örnek 2 — Dolu Zararı (Bağ / Meyve + TARSİM Bağlamı)',
    courtMeta: '[B] Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.1 (Bahçe Bitkileri)',
    parties: 'Davacı: Taraf A · Davalı: Taraf B · Taşınmaz: Parsel X',
    task: 'Meydana geldiği bildirilen dolu olayının bağ/meyve ürününde oluşturduğu fiziksel kaybın tespiti.',
    documents: 'Sigorta poliçesi örneği, hasar ihbarı, ekspertiz tutanağı, meteoroloji kaydı, keşif tutanağı.',
    method:
      'Salkım ve meyve üzerinde dolu darbe izi sayımı, yaprak yırtılma oranı tespiti ve 5 örnek omcada dökülen/hasarlı tane sayımı yöntemi uygulandı.',
    findings:
      '5 örnek omcada ortalama %45 tane dökülmesi, yaprak yüzeylerinde %30 yırtılma gözlendi (kurgusal). Dolu darbe izleri tek yönlü değil, parsel geneline homojen biçimde yayılmıştı.',
    calculation:
      'Beklenen verim 1.000 kg/da − Gerçekleşen verim 550 kg/da = 450 kg/da teknik kayıp (kurgusal). Poliçe teminat, muafiyet ve tazminat kapsamı değerlendirmesi bu teknik raporun dışındadır.',
    conclusion:
      'Yerinde gözlenen darbe izleri ile ürün kaybı arasında teknik nedensellik kurulmuştur. Poliçe kapsamı ve hukuki takdir Sayın Mahkemenindir.',
    commonMistake:
      'Dolu izini böcek veya rüzgâr zararı ile karıştırmak; sigorta poliçesi teminat kapsamı hakkında hukuki yorum yapmak.',
  },
  {
    id: 3,
    slug: 'ilac',
    discipline: 'ziraat',
    branchLabel: 'Hatalı İlaç',
    templateName: 'Hatalı ilaç uygulaması',
    title: 'Örnek 3 — Hatalı / Yanlış İlaç Uygulaması (Bitki Koruma)',
    courtMeta: '[C] Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.1 (Bitki Koruma)',
    parties: 'Davacı: Taraf A · Davalı: Taraf B · Taşınmaz: Parsel X',
    task: 'Uygulanan bitki koruma ürününün kültür bitkisinde fitotoksisite ve verim zararına yol açıp açmadığının tespiti.',
    documents: 'Bitki koruma reçetesi, uygulama kaydı, ruhsat/etiket bilgisi, üretici beyanı, keşif tutanağı.',
    method:
      'Uygulama yapılan ve yapılmayan kontrol alanı karşılaştırması, yaprak yanıklık dağılım haritalaması, etiket dozu, uygulama dönemi ve tank karışımı kontrolü yapıldı.',
    findings:
      'İlaçlanan alanda yaprak uçlarında %40 oranında fitotoksik yanıklık; ilaçlanmayan kontrol şeridinde ise %3 düzeyinde yanıklık tespit edildi (kurgusal). Yanıklık, pülverizatör geçiş yönüyle uyumlu şeritler hâlindeydi.',
    calculation:
      'Teknik etki hesabı, ilaçlı ve ilaçsız kontrol alanındaki yanıklık ve verim farkı üzerinden yapılır; tek başına genel bir yüzdelik oranla hüküm kurulmaz.',
    conclusion:
      'Gözlenen yanıklık deseni sulama veya fungal hastalık deseninden ayrışmaktadır. Uygulama kaydı ile birlikte teknik bağ kurulmuştur; ürünün veya uygulayıcının "kusurlu" olduğu yönünde hukuki nitelendirme yapılmamıştır.',
    commonMistake:
      'Doz, ruhsat kapsamı ve uygulama dönemini incelemeden "ilaç yaktı" demek; ürün etiket bilgisini rapora eklememek.',
  },
  {
    id: 4,
    slug: 'sera',
    discipline: 'ziraat',
    branchLabel: 'Sera / Sulama',
    templateName: 'Sera ve sulama sistemi',
    title: 'Örnek 4 — Sera / Sulama Hasarı (Örtü Altı Sebze)',
    courtMeta: '[D] Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.1 (Tarımsal Yapılar ve Sulama)',
    parties: 'Davacı: Taraf A · Davalı: Taraf B · Taşınmaz: Sera Parseli X',
    task: 'Sulama kesintisi ve sera iklimlendirme arızasının örtü altı ürün verimine etkisinin teknik tespiti.',
    documents: 'Sulama kayıtları, sera otomasyon sıcaklık/nem logları, üretim ve fatura kayıtları, keşif tutanağı.',
    method:
      'Sera içi sıcaklık ve bağıl nem kayıtları zaman serisi olarak incelendi; sulama yapılan ve yapılamayan bölmeler karşılaştırıldı, su stresi belirtileri fotoğraflandı.',
    findings:
      '4 gün boyunca sulama yapılamayan bölümde meyve tutumunun %30 düştüğü, yapraklarda solma ve meyvelerde çatlama oluştuğu; düzenli sulanan kontrol bölmesinde bu belirtilerin bulunmadığı tespit edildi (kurgusal).',
    calculation:
      'Teknik Kayıp = (Beklenen verim − Gerçekleşen verim) × Etkilenen alan (da). Hesap yalnızca ölçülen teknik verim farkını gösterir.',
    conclusion:
      'Sulama kesintisi kayıtları ile gözlenen fizyolojik stres ve verim düşüşü arasında zaman ve mekân uyumu vardır. Nihai takdir Sayın Mahkemenindir.',
    commonMistake:
      'Sulama kesintisi kaynaklı su stresini kök hastalıkları veya bitki besin elementi eksikliğinden ayırt etmeden tek nedene bağlamak.',
  },
  {
    id: 5,
    slug: 'hayvan',
    discipline: 'ziraat',
    branchLabel: 'Hayvancılık / Yem',
    templateName: 'Hayvansal üretim ve yem kaybı',
    title: 'Örnek 5 — Hayvancılık / Yem Kaynaklı Verim Düşüşü',
    courtMeta: '[E] Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.1 (Zootekni)',
    parties: 'Davacı: Taraf A · Davalı: Taraf B · İşletme: İşletme X',
    task: 'Yem rasyonu değişimi sonrasında süt veriminde meydana geldiği iddia edilen düşüşün teknik yönden incelenmesi.',
    documents: 'Akredite yem analiz raporu, günlük süt sağım kayıtları, veteriner hekim sağlık kayıtları, keşif tutanağı.',
    method:
      'Yem değişimi öncesi ve sonrası 14 günlük sağım kayıtları karşılaştırıldı; yem etiketi ile laboratuvar analizi uyumu, barınak koşulları ve sürü sağlık kayıtları denetlendi.',
    findings:
      'Yem değişiminden sonraki 14 günlük dönemde sürü süt ortalaması 24 L/gün düzeyinden 19 L/gün düzeyine gerilemiştir (kurgusal). Aynı dönemde salgın hastalık kaydı veya barınak değişikliği görülmemiştir.',
    calculation:
      'Fark = Değişim öncesi ortalama (24 L/gün) − Değişim sonrası ortalama (19 L/gün) = 5 L/hayvan/gün. Bu farkın tek başına yemden kaynaklandığı kesinleştirilmeden alternatif etkenler de not edilmiştir.',
    conclusion:
      'Verim düşüşü yem değişimi ile zaman uyumu göstermektedir; iklim, laktasyon evresi ve bakım gibi diğer etkenler raporda ayrıca listelenmiştir. Yem tedarikçisinin hukuki sorumluluğu hakkında değerlendirme yapılmamıştır.',
    commonMistake:
      'Günlük süt kayıtlarını ve akredite yem analizini görmeden yalnızca taraf beyanıyla "yem bozuktur" sonucuna varmak.',
  },
  {
    id: 6,
    slug: 'kamulastirma',
    discipline: 'ziraat',
    branchLabel: 'Kamulaştırma',
    templateName: 'Kamulaştırma',
    title: 'Örnek 6 — Kamulaştırma (Tarım Arazisi + Muhdesat)',
    courtMeta: '[F] Asliye Hukuk Mahkemesi · Dosya No: [XXX] · Heyet: Ziraat Müh. B.1',
    parties: 'Davacı: İdare [A] · Davalı: Taraf B · Taşınmaz: Parsel X',
    task: 'Tarım arazisi niteliğindeki taşınmazın kamulaştırma bedelinin net gelir yöntemine göre teknik değerlemesi.',
    documents: 'Tapu kaydı, imar yazısı, emsal satışlar, ilçe tarım müdürlüğü son 3 yıl verim/fiyat/gider cetvelleri, keşif tutanağı.',
    method:
      'Kamulaştırma davalarında değerleme tarihi kural olarak dava tarihidir ve raporda açıkça yazılır. Toprak yapısı, kuru/sulu tarım niteliği, münavebe ürün deseni ve muhdesatlar yerinde tespit edildi; heyet çalışmasında uzmanlık alanı sınırı korundu.',
    findings:
      'Parsel X kuru tarım arazisi niteliğinde olup üzerinde [sayı] adet kapama olmayan meyve ağacı ve 1 adet su kuyusu tespit edilmiştir (kurgusal). İlçe tarım verileri ve emsal kaynakları tek tek rapora işlenmiştir.',
    calculation:
      'Net Gelir Yöntemi: Yıllık Net Gelir = (Verim × Birim Fiyat) − Üretim Giderleri. Arazi Değeri = Yıllık Net Gelir / Kapitalizasyon Oranı. Muhdesatlar (ağaç, kuyu) ayrı yöntemle hesaplanır; aynı kalem mükerrer yazılmaz. Yörede verim düşüşü varsa tek yıl yerine son 3 yıl ortalaması esas alınır.',
    conclusion:
      'Sunulan hesaplama yalnızca teknik değerleme görüşüdür. Kamulaştırma bedelinin kesin tespiti ve tescil kararı Sayın Mahkemenin takdirindedir.',
    commonMistake:
      'Verim dalgalanması olan yörede son 3 yıl ortalaması yerine tek yıl verisiyle hesap yapmak, emsal kaynağını belirtmemek ve kuru/sulu arazi ayrımını karıştırmak.',
  },
  {
    id: 7,
    slug: 'toprak',
    discipline: 'ziraat',
    branchLabel: 'Toprak / Su',
    templateName: 'Toprak / Su (arazi niteliği)',
    title: 'Örnek 7 — Toprak / Su (Arazi Niteliği ve Kullanım Uyuşmazlığı)',
    courtMeta: '[G] Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.1 (Toprak Bilimi ve Bitki Besleme)',
    parties: 'Davacı: Taraf A · Davalı: Taraf B · Taşınmaz: Parsel X',
    task: 'Taşınmazın tarımsal niteliği, toprak profili, sulanabilirliği ve fiilî zirai faaliyete konu olup olmadığının tespiti.',
    documents: 'Tapu kaydı, kadastro paftası, toprak etüdü, uydu/parsel geçmiş görüntüleri, keşif tutanağı.',
    method:
      'Yerinde toprak profili ve derinlik ölçümü, eğim ve taşlılık gözlemi, su kaynağı/sulama altyapısı kontrolü ve komşu parsellerle fiilî kullanım karşılaştırması yapıldı.',
    findings:
      "Parsel X'te üst toprak derinliği 20–35 cm, eğim %8–12 aralığında olup sulama imkânı bulunmamaktadır (kurgusal). Son 3 yıla ilişkin toprak işleme veya ekim izi gözlenmemiştir; komşu parsellerde ekim mevcuttur.",
    calculation:
      'Bu görev kapsamında parasal değer hesabı talep edilmemiştir; yalnızca teknik arazi sınıfı ve fiilî kullanım niteliği belirlenmiştir.',
    conclusion:
      'Taşınmaz teknik ölçütler bakımından kuru tarım arazisi niteliğindedir ve sulu tarım arazisi olarak sınıflandırılamaz. Bu tespit taşınmazın hukuki statüsü hakkında hüküm değildir.',
    commonMistake:
      'Yalnızca tapudaki "tarla/bağ" vasfına bakarak yerinde toprak derinliği, sulama olanağı ve fiilî kullanım incelemesi yapmamak.',
  },
  {
    id: 8,
    slug: 'tarla',
    discipline: 'ziraat',
    branchLabel: 'Tarla Bitkileri',
    templateName: 'Tarla Bitkileri (verim kaybı)',
    title: 'Örnek 8 — Tarla Bitkileri (Buğdayda Verim Kaybı / Komşu Parsel Etkisi)',
    courtMeta: '[H] Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.1 (Tarla Bitkileri)',
    parties: 'Davacı: Taraf A · Davalı: Taraf B · Taşınmaz: Parsel X',
    task: 'Komşu parselden kaynaklandığı iddia edilen dış etkinin buğday ekili alanda verime etkisinin tespiti.',
    documents: 'Ekim ve gübreleme kayıtları, yağış verileri, parsel krokisi, keşif tutanağı.',
    method:
      'Etkilenen sınır şeridi ile aynı parsel içindeki etkilenmeyen kontrol alanı arasında metrekarede başak sayımı ve dane dolgunluğu karşılaştırması yapıldı.',
    findings:
      'Etkilenen şeritte m² başına ortalama 280 başak, parsel içi kontrol alanında ise 420 başak sayıldı (kurgusal). Verim azalması sınırdan iç kısma doğru düzenli bir gradyan izlemektedir.',
    calculation:
      'Toplam Teknik Kayıp = Etkilenen alan (da) × (Kontrol alanı verimi − Etkilenen şerit verimi). Hesap yalnızca ölçülen biyolojik verim farkını yansıtır.',
    conclusion:
      'Etkilenen şerit ile kontrol alanı arasında ölçülebilir ve istatistiksel olarak anlamlı bir başak/verim farkı mevcuttur. Hukuki sorumluluk ve sonuç Sayın Mahkemenin takdirindedir.',
    commonMistake:
      'Yağış rejimi, tohum çeşidi veya hastalık farkını elemeden tek nedene bağlamak; parsel içi kontrol alanı almadan kayıp oranı yazmak.',
  },
  {
    id: 9,
    slug: 'gida-zehir',
    discipline: 'gida',
    branchLabel: 'Gıda Zehirlenmesi',
    templateName: 'Gıda zehirlenmesi / Toplu yemek',
    title: 'Örnek 9 — Gıda Zehirlenmesi / Toplu Yemek (Gıda Müh.)',
    courtMeta: '[I] Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.2 (Gıda Mühendisi)',
    parties: 'Şikâyetçi/Davacı: Taraf A · İşletme/Davalı: Taraf B',
    task: 'Toplu yemek servisi sonrası ortaya çıktığı iddia edilen rahatsızlıkların sunulan yemekten kaynaklanıp kaynaklanmadığının teknik tespiti.',
    documents: 'Yemek menüsü, üretim ve servis saat kayıtları, saklama sıcaklık logları, numune alma tutanağı, laboratuvar analiz raporu, anonimleştirilmiş sağlık istatistikleri.',
    method:
      'Hammadde kabul → depolama → hazırlama → pişirme → bekletme → servis akışının geriye dönük izlenmesi; sıcaklık-süre kayıtları ile akredite laboratuvar sonuçlarının birlikte değerlendirilmesi.',
    findings:
      'Pişirme sonrasında yemeğin 4 saatten uzun süre tehlikeli sıcaklık aralığında (oda sıcaklığında) bekletildiği kayıtlardan anlaşılmıştır (kurgusal). Aynı menüyü tüketmeyen grupta benzer şikâyet kaydı bulunmamıştır.',
    calculation:
      'Maruz kalan kişi sayısı, semptom başlangıç saatleri ve tüketilen yemek kalemleri tablosu ile teknik zaman uyumu kurulur; tazminat hesabı bu rapora ait değildir.',
    conclusion:
      'Bekletme süresi ve sıcaklık koşulları mikrobiyal üreme için elverişli ortam oluşturmuştur. Nedensellik yalnızca teknik bulgularla ortaya konulmuş olup ceza veya kusur değerlendirmesi yapılmamıştır. Takdir Sayın Mahkemenindir.',
    commonMistake:
      'Laboratuvar sonucu olmadan tek gıdayı suçlamak; numune alma zincirini (kim, ne zaman, hangi sıcaklıkta aldı) yazmamak; kişisel sağlık verilerini rapora dahil etmek.',
    sourceNote:
      'Kamuoyuna yansıyan toplu gıda zehirlenmesi dosyalarında, soslanan veya pişirilen ürünlerin uygunsuz sıcaklık/süre koşullarında bekletilmesi temel tetikleyici teknik bulgu olarak incelenmektedir.',
  },
  {
    id: 10,
    slug: 'gida-etiket',
    discipline: 'gida',
    branchLabel: 'Gıda Etiketi',
    templateName: 'Gıda etiketi / Kodeks uygunluğu',
    title: 'Örnek 10 — Gıda Etiketi / Kodeks Uygunluğu (Gıda Müh.)',
    courtMeta: '[J] Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.2 (Gıda Mühendisi)',
    parties: 'Davacı: Taraf A · Davalı: Taraf B',
    task: 'Ürün ambalaj etiketinin Türk Gıda Kodeksi Gıda Etiketleme ve Tüketicileri Bilgilendirme Yönetmeliği hükümlerine teknik uygunluğunun tespiti.',
    documents: 'Ürün ambalajı ve etiket örneği, ürün formülasyonu (bileşen listesi), beslenme beyanı dayanak belgeleri, ilgili TGK tebliğ metni.',
    method:
      'Etiket, mevzuattaki zorunlu unsurlarla tek tek karşılaştırıldı: ürün adı, azalan ağırlık sırasıyla içindekiler, 14 alerjenin vurgulu beyanı, net miktar, SKT/TETT, muhafaza koşulları, işletmeci bilgisi, parti no ve beslenme bildirimi.',
    findings:
      'Etikette alerjen bileşenin (ör. süt) tipografik vurgu yapılmadan yazıldığı, "yüksek lifli" beslenme beyanı için dosyada analiz dayanağı bulunmadığı ve parti numarasının okunaksız olduğu tespit edilmiştir (kurgusal).',
    calculation:
      'Uygunsuzluk Matrisi: Zorunlu Unsur → Etiketteki Durum → Mevzuat Gereği → Teknik Değerlendirme (Uygun / Uygunsuz / Tespit Edilemedi).',
    conclusion:
      'İncelenen etiket yukarıda listelenen teknik unsurlar yönünden ilgili Kodeks hükümlerine uygun bulunmamıştır. İdari yaptırım veya hukuki sonuç takdiri idareye ve Sayın Mahkemeye aittir.',
    commonMistake:
      'İlgili yönetmelik/tebliğ maddesini belirtmeden genel ifadeyle "Kodeks\'e aykırı" demek; beslenme beyanı ile sağlık beyanını birbirine karıştırmak.',
  },
  {
    id: 11,
    slug: 'gida-mikro',
    discipline: 'gida',
    branchLabel: 'Mikrobiyolojik',
    templateName: 'Mikrobiyolojik uygunsuzluk (laboratuvar)',
    title: 'Örnek 11 — Mikrobiyolojik Uygunsuzluk / Laboratuvar Sonucu Yorumu (Gıda Müh.)',
    courtMeta: '[K] Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.2 (Gıda Mühendisi)',
    parties: 'Davacı: Taraf A · Davalı: Taraf B',
    task: 'Akredite laboratuvar analiz sonucunun Türk Gıda Kodeksi Mikrobiyolojik Kriterler Yönetmeliği kapsamında teknik yorumlanması.',
    documents: 'Numune alma tutanağı, akredite laboratuvar analiz raporu, ürün spesifikasyonu, üretim ve depolama kayıtları.',
    method:
      'Analiz değerleri ilgili ürün kategorisindeki n / c / m / M limit tablosuyla karşılaştırıldı; numune alma sıcaklığı, mühür bütünlüğü ve laboratuvara taşıma süresi denetlendi.',
    findings:
      'Analiz raporunda incelenen mikroorganizma sayısı mevzuattaki "M" üst sınır değerinin üzerinde tespit edilmiştir (kurgusal). Numunenin soğuk zincir kırılmadan ulaştığı ve referans analiz metodunun raporda yer aldığı görülmüştür.',
    calculation:
      'Parametre Karşılaştırma Tablosu: Parametre → Ölçülen Değer → Limit (m/M) → Örnekleme Planı (n/c) → Sonuç. Tek numune ile partinin tamamı hakkında genelleme yapılmaz.',
    conclusion:
      'İncelenen numune ilgili mikrobiyolojik kriter yönünden uygun bulunmamıştır. Değerlendirme yalnızca incelenen numuneyi bağlar; tüm partiye teşmil edilmesi ancak mevzuattaki örnekleme planına göre mümkündür.',
    commonMistake:
      'm/M sınırları ile n/c örnekleme planını karıştırmak; numune taşıma ve kabul koşullarını incelemeden tek analizle tüm parti hakkında hüküm kurmak.',
  },
  {
    id: 12,
    slug: 'gida-tagsis',
    discipline: 'gida',
    branchLabel: 'Taklit-Tağşiş',
    templateName: 'Katkı maddesi / Taklit-tağşiş',
    title: 'Örnek 12 — Katkı Maddesi / Taklit-Tağşiş (Gıda Müh.)',
    courtMeta: '[L] Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.2 (Gıda Mühendisi)',
    parties: 'Davacı: Taraf A · Davalı: Taraf B',
    task: 'Üründe izin verilmeyen katkı maddesi veya etiket beyanına aykırı bileşen kullanıldığı iddiasının teknik tespiti.',
    documents: 'Ürün numunesi, ambalaj etiketi, ürün reçetesi, akredite laboratuvar analiz raporu, TGK Gıda Katkı Maddeleri Yönetmeliği.',
    method:
      'Laboratuvar bulguları ürün kategorisine ait izinli katkı listesi ve maksimum kullanım limitleriyle karşılaştırıldı; etiket beyanı ile analiz sonucu arasındaki uyum denetlendi.',
    findings:
      'Etikette beyan edilmeyen ve ilgili ürün grubunda kullanımına izin verilmeyen bir katkı maddesi akredite analizde ölçüm belirsizliği sınırlarının üzerinde tespit edilmiştir (kurgusal).',
    calculation:
      'Uyum Matrisi: Madde Adı → Analiz Sonucu (± Belirsizlik) → Mevzuat İzni / Limiti → Etiket Beyanı → Teknik Değerlendirme.',
    conclusion:
      'İncelenen numune beyan ve izinli katkı kriterleri bakımından mevzuata uygun değildir. "Tağşiş / hile / kasıt" gibi ceza hukukuna ilişkin nitelendirmeler yapılmamış olup takdir Sayın Mahkemenindir.',
    commonMistake:
      'Analiz yöntemini ve ölçüm belirsizliğini belirtmeden kesin hüküm kurmak; teknik uygunsuzluk yerine cezai nitelendirme dili kullanmak.',
  },
  {
    id: 13,
    slug: 'gida-hijyen',
    discipline: 'gida',
    branchLabel: 'Hijyen / HACCP',
    templateName: 'Gıda hijyeni / HACCP denetimi',
    title: 'Örnek 13 — Gıda Hijyeni / HACCP Denetimi (Gıda Müh.)',
    courtMeta: '[M] Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.2 (Gıda Mühendisi)',
    parties: 'Davacı: Taraf A · Davalı: Taraf B · İşletme: Üretim Tesisi X',
    task: 'İşletmenin üretim hijyeni, ön koşul programları (PRP) ve HACCP uygulamasının gıda güvenliği mevzuatına teknik uygunluğunun tespiti.',
    documents: 'HACCP planı, Kritik Kontrol Noktası (KKN) izleme kayıtları, personel hijyen eğitim dosyası, temizlik/dezenfeksiyon kayıtları, keşif tutanağı.',
    method:
      'Hammadde kabulünden sevkiyata kadar üretim akışı yerinde takip edildi; KKN sıcaklık-süre kayıtları, fiziksel ayrım ve çapraz bulaşma risk noktaları incelendi.',
    findings:
      'Pişirme KKN sıcaklık izleme kayıtlarında 3 günlük kesinti tespit edildi; çiğ hammadde ile ısıl işlem görmüş ürünün aynı soğuk depoda fiziksel ayrım olmaksızın muhafaza edildiği ve personel hijyen eğitim kayıtlarında eksiklik bulunduğu gözlendi (kurgusal).',
    calculation:
      'Denetim Bulguları Tablosu: Süreç Alanı → Yerinde Gözlem → Gıda Güvenliği Riski → Sınıflandırma (Kritik / Majör / Minör).',
    conclusion:
      'İşletmede HACCP ve hijyen uygulamaları belirtilen noktalarda etkin biçimde işletilmemektedir. Bu tespit idari kapatma veya ceza kararı olmayıp yetki idareye ve Sayın Mahkemeye aittir.',
    commonMistake:
      'Tek günlük gözlemle "sistem hiç yok" genellemesi yapmak; Kritik Kontrol Noktası (KKN) ile Ön Koşul Programını (PRP) karıştırmak.',
  },
  {
    id: 14,
    slug: 'gida-soguk',
    discipline: 'gida',
    branchLabel: 'Soğuk Zincir',
    templateName: 'Soğuk zincir / Muhafaza ve SKT',
    title: 'Örnek 14 — Soğuk Zincir / Muhafaza ve SKT (Gıda Müh.)',
    courtMeta: '[N] Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.2 (Gıda Mühendisi)',
    parties: 'Davacı: Taraf A · Davalı: Taraf B',
    task: 'Soğuk zincir kırılması ve Son Tüketim Tarihi (SKT) uygulamasının ürün güvenliğine etkisinin teknik tespiti.',
    documents: 'Depo ve frigorifik araç sıcaklık logları, kalibrasyon sertifikaları, sevkiyat irsaliyeleri, ürün etiketi, keşif tutanağı.',
    method:
      'Üretimden satış noktasına kadar sıcaklık verileri zaman çizelgesiyle analiz edildi; sıcaklık ölçerlerin kalibrasyon durumu ve SKT/TETT ayrımı mevzuata göre karşılaştırıldı.',
    findings:
      'Sevkiyat sırasında 6 saat boyunca ürün ortam sıcaklığının etikette belirtilen muhafaza aralığının üzerinde seyrettiği kayıtlardan görüldü; satış reyonunda SKT\'si geçmiş ürünlerin güncel partiyle aynı rafta bulunduğu tespit edildi (kurgusal).',
    calculation:
      'Zaman-Sıcaklık Sapma Tablosu: Saat Aralığı → Ölçülen Sıcaklık → İstenen Aralık → Sapma Süresi. SKT geçmiş ürün adedi ayrıca listelenir.',
    conclusion:
      'İncelenen sevkiyatta soğuk zincir kesintiye uğramıştır. Ürünün tüketim açısından güvenli olup olmadığı yalnızca sıcaklık sapmasıyla değil, akredite mikrobiyolojik analizle birlikte değerlendirilmelidir. Takdir Sayın Mahkemenindir.',
    commonMistake:
      'Mikrobiyolojik güvenlik sınırı olan SKT ile kalite göstergesi olan TETT kavramlarını karıştırmak; ölçüm cihazı kalibrasyonunu sorgulamadan tek okumayla hüküm kurmak.',
  },
  {
    id: 15,
    slug: 'vet-klinik',
    discipline: 'veteriner',
    branchLabel: 'Klinik / Cerrahi',
    templateName: 'Veteriner klinik / cerrahi komplikasyon',
    title: 'Örnek 15 — Veteriner Klinik Uygulama ve Cerrahi Komplikasyon (Veteriner Hekim)',
    courtMeta: '[O] Tüketici / Asliye Hukuk Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.3 (Veteriner Hekim)',
    parties: 'Davacı: Hayvan Sahibi Taraf A · Davalı: Veteriner Kliniği Taraf B · Hasta: [Tür / Irk / Çip No XXX]',
    task: 'Uygulanan cerrahi girişim ve post-operatif bakım sürecinin güncel veteriner hekimlik standartlarına uygunluğunun ve gelişen tablonun komplikasyon mu yoksa uygulama hatası mı olduğunun teknik değerlendirmesi.',
    documents: 'Anamnez ve muayene kayıtları, pre-operatif hemogram/biyokimya sonuçları, anestezi takip formu, ameliyat epikrizi, aydınlatılmış onam belgesi, radyografi/USG görüntüleri.',
    method:
      'Klinik kayıtlar kronolojik zaman çizelgesiyle incelendi; pre-operatif risk değerlendirmesi, anestezi protokolü, asepsi/antisepsi kuralları, post-operatif izlem ve reçete dozları veteriner hekimlik literatürü ile karşılaştırıldı.',
    findings:
      'Pre-operatif kan tahlili ve muayene yapıldığı ancak post-operatif 48 saatlik izlemde gelişen enfeksiyon bulgularına rağmen antibiyotik protokolünün revize edildiğine dair kayıt bulunmadığı tespit edildi (kurgusal). Aydınlatılmış onam formunda olası cerrahi komplikasyonların yazılı olduğu görüldü.',
    calculation:
      'Süreç Değerlendirme Tablosu: Aşama (Pre-op / Anestezi / Cerrahi / Post-op) → Dosyadaki Kayıt → Mesleki Standart → Teknik Uyum (Uygun / Eksik Kayıt / Uygunsuz). Tazminat hesabı yapılmamıştır.',
    conclusion:
      'Cerrahi müdahale öncesi hazırlık mesleki standartlarla uyumlu olmakla birlikte, ameliyat sonrası takip ve kayıt düzeninde teknik eksiklik tespit edilmiştir. Kusur oranı ve hukuki sorumluluk takdiri Sayın Mahkemenindir.',
    commonMistake:
      'Öngörülebilir cerrahi komplikasyonu doğrudan tıbbi uygulama hatası gibi sunmak; klinik kayıt ve epikriz eksikliğini göz ardı ederek yalnızca taraf beyanına dayanmak.',
  },
  {
    id: 16,
    slug: 'vet-salgin',
    discipline: 'veteriner',
    branchLabel: 'Salgın / Biyogüvenlik',
    templateName: 'Salgın hastalık ve biyogüvenlik',
    title: 'Örnek 16 — Sürüde Salgın Hastalık, Aşılama ve Biyogüvenlik (Veteriner Hekim)',
    courtMeta: '[P] Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.3 (Veteriner Hekim — Sürü Sağlığı)',
    parties: 'Davacı: İşletme A · Davalı: Taraf B · İşletme: Hayvancılık İşletmesi X (TÜRKVET Kayıt [XXX])',
    task: 'Sürüde ortaya çıkan bulaşıcı hastalığın (ör. şap / bruselloz / BVD) bulaşma kaynağı, aşılama programına uyum ve biyogüvenlik tedbirlerinin teknik açıdan incelenmesi.',
    documents: 'TÜRKVET hayvan hareket ve küpe kayıtları, resmî aşı makbuzları, il/ilçe tarım karantina tutanakları, veteriner kontrol enstitüsü laboratuvar raporları, keşif tutanağı.',
    method:
      'İşletmeye giren yeni hayvanların karantina süresi, sevk raporları, aşılama tarihleri ile kuluçka süresi çakıştırıldı; ahır dezenfeksiyonu, karantina bölmesi ve sürü hareket geçmişi yerinde incelendi.',
    findings:
      'İşletmeye yeni katılan 12 baş hayvanın karantina uygulanmadan ana sürüye alındığı ve ilk klinik belirtilerin kuluçka süresiyle uyumlu biçimde 9 gün sonra başladığı kayıtlardan tespit edildi (kurgusal). Resmî koruyucu aşılama kayıtlarında 2 dönem gecikme bulunduğu görüldü.',
    calculation:
      'Epidemiyolojik Zaman Çizelgesi: Hayvan Giriş Tarihi → Kuluçka Aralığı → İlk Belirti → Laboratuvar Teyidi → Telef/Zorunlu Kesim Sayısı. Yalnızca teknik kayıp adedi ve verim etkisi listelenir.',
    conclusion:
      'Klinik başlangıç zamanı, hayvan hareket kayıtları ve laboratuvar bulguları birlikte değerlendirildiğinde karantinasız hayvan girişi ile salgın arasında teknik zaman uyumu bulunmaktadır. Hukuki sorumluluk takdiri Sayın Mahkemenindir.',
    commonMistake:
      'TÜRKVET sevk ve aşı kayıtlarını incelemeden bulaşma kaynağını kesinleştirmek; hastalığın kuluçka süresini hesaplamadan tarih bağlamak.',
  },
  {
    id: 17,
    slug: 'vet-ayip',
    discipline: 'veteriner',
    branchLabel: 'Gizli Ayıp (Hayvan Satışı)',
    templateName: 'Hayvan satışında gizli ayıp',
    title: 'Örnek 17 — Hayvan Alım-Satımında Gizli Ayıp ve Sağlık Muayenesi (Veteriner Hekim)',
    courtMeta: '[R] Asliye Hukuk / Tüketici Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.3 (Veteriner Hekim)',
    parties: 'Davacı: Alıcı Taraf A · Davalı: Satıcı Taraf B · Hayvan: [Irk / Küpe veya Mikroçip No XXX]',
    task: 'Satış ve teslim sonrasında ortaya çıkan sağlık sorununun (kronik hastalık, infertilite, kalça displazisi veya gebelik uyuşmazlığı) teslim tarihinden önce mevcut olup olmadığının teknik tespiti.',
    documents: 'Satış sözleşmesi/fatura, teslim tutanağı, veteriner sağlık raporu, ultrasonografi/röntgen çıktıları, kan/seroloji test sonuçları, küpe/pasaport kaydı.',
    method:
      'Hastalığın patogenezi ve kronikleşme süresi dikkate alınarak teslim tarihi ile ilk tanı tarihi arasındaki gün farkı analiz edildi; laboratuvar/görüntüleme bulgularının akut mu kronik mi olduğu değerlendirildi.',
    findings:
      'Teslimden 6 gün sonra yapılan muayene ve görüntülemede ileri evre kronik patolojik bulgular tespit edildiği görüldü (kurgusal). Söz konusu bulguların tıbbi gelişim süresi en az 4–8 hafta olup teslim tarihinden önceki döneme işaret etmektedir.',
    calculation:
      'Teknik Kronoloji: Teslim Tarihi → İlk Muayene Tarihi → Patolojinin Bilimsel Gelişim Süresi → Teslim Öncesi Varlık Olasılığı (Yüksek Teknik Uyum / Belirlenemez).',
    conclusion:
      'Mevcut klinik ve görüntüleme bulgularının kronik niteliği dikkate alındığında, rahatsızlığın satış ve teslim tarihinden önce başlamış olduğu teknik olarak değerlendirilmektedir. "Ayıplı ifa" veya sözleşmeden dönme yönündeki hukuki takdir Sayın Mahkemenindir.',
    commonMistake:
      'Akut gelişebilecek bir enfeksiyonu teslim öncesine bağlamak; küpe/mikroçip kimlik eşleştirmesi yapmadan muayene raporunu dosyadaki hayvana mal etmek.',
  },
  {
    id: 18,
    slug: 'vet-refah',
    discipline: 'veteriner',
    branchLabel: 'Hayvan Refahı / Adli',
    templateName: 'Hayvan refahı ve kötü muamele',
    title: 'Örnek 18 — Hayvan Refahı, İhmal veya Travma İncelemesi (Adli Veterinerlik)',
    courtMeta: '[S] Mahkemesi / Savcılık · Dosya No: [XXX] · Bilirkişi: B.3 (Veteriner Hekim)',
    parties: 'İnceleme Konusu: [Hayvan Türü / Adedi] · Yer: [İşletme / Barınak / Konum X]',
    task: 'Hayvanların barınma, beslenme, su erişimi, genel sağlık durumu ve mevcut yaralanma/travma bulgularının veteriner hekimlik ölçütleriyle teknik tespiti (5199 sayılı Kanun bağlamı).',
    documents: 'Olay yeri tespit tutanağı, fotoğraf ve video kayıtları, klinik muayene/radyografi bulguları, varsa nekropsi raporu, keşif tutanağı.',
    method:
      'Vücut Kondisyon Skoru (VKS 1–5 veya 1–9 ölçeği), dehidrasyon düzeyi, barınak alan/havalandırma/altlık koşulları ve lezyonların (eski/yeni travma, künt/kesici darbe uyumu) klinik incelemesi yapıldı.',
    findings:
      'İncelenen 4 hayvanda VKS değerinin 1,5/5 düzeyinde kaşektik olduğu, su kaplarının boş ve altlıkların ıslak/hijyenik olmadığı, 1 hayvanda ise iyileşme evresi 10–14 günlük eski yumuşak doku lezyonu bulunduğu tespit edildi (kurgusal).',
    calculation:
      'Refah Değerlendirme Matrisi: Kriter (Beslenme / Su / Barınak / Sağlık / Travma) → Yerinde Gözlem → VKS / Ölçüm → Teknik Değerlendirme.',
    conclusion:
      'Gözlenen VKS düşüklüğü ve barınma koşulları yetersiz bakım ve beslenme bulguları ile uyumludur. Eylemin 5199 sayılı Kanun kapsamında suç veya kabahat oluşturup oluşturmadığı hususundaki hukuki nitelendirme Sayın Mahkemenin/Savcılığın takdirindedir.',
    commonMistake:
      'Vücut kondisyon skorunu sayısal ölçek belirtmeden "zayıf" diye yazmak; travma bulgularında yara yaşını ve olası kaza/hastalık ayrımını değerlendirmeden cezai hüküm kurmak.',
  },
  {
    id: 19,
    slug: 'vet-toksik',
    discipline: 'veteriner',
    branchLabel: 'Zehirlenme / Kalıntı',
    templateName: 'Hayvan zehirlenmesi / ilaç kalıntısı',
    title: 'Örnek 19 — Hayvan Zehirlenmesi, Yem Mikotoksini ve İlaç Kalıntısı (Veteriner Hekim)',
    courtMeta: '[T] Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.3 (Veteriner Hekim — Toksikoloji / Farmakoloji)',
    parties: 'Davacı: Taraf A · Davalı: Taraf B · İşletme: İşletme X',
    task: 'Ani hayvan ölümleri veya süt/et ürününde tespit edilen veteriner ilaç kalıntısının nedenlerinin nekropsi, toksikoloji analizi ve reçete/arınma süresi kayıtları üzerinden teknik tespiti.',
    documents: 'Nekropsi raporu, akredite toksikoloji/kalıntı analiz raporu, numune alma ve mühür tutanağı, veteriner e-reçete kayıtları, ilaç prospektüsü, yem analiz belgesi.',
    method:
      'Klinik bulgular, nekropsi lezyonları ve laboratuvar toksikoloji/kalıntı sonuçları eşleştirildi; kullanılan veteriner tıbbi ürünün prospektüsündeki yasal kalıntı arınma süresi ile süt/kesim tarihi karşılaştırıldı.',
    findings:
      'Kayıtlarda antibiyotik uygulamasından 3 gün sonra süt sevkiyatı yapıldığı, oysa ürün prospektüsünde süt için yasal kalıntı arınma süresinin 5 gün olduğu tespit edildi (kurgusal). Akredite analizde ilgili etken madde maksimum kalıntı limitinin (MRL) üzerinde bulundu.',
    calculation:
      'Kalıntı ve Süre Tablosu: Etken Madde → Uygulama Tarihi → Yasal Arınma Süresi → Sevkiyat Tarihi → Ölçülen Değer / MRL Limiti.',
    conclusion:
      'Tespit edilen kalıntı düzeyi, yasal arınma süresi tamamlanmadan ürün arzı yapılmasıyla teknik olarak uyumludur. İdari yaptırım veya tazminat sorumluluğu takdiri idareye ve Sayın Mahkemeye aittir.',
    commonMistake:
      'Nekropsi ve akredite toksikoloji analizi olmadan yalnızca ani ölüm görüntüsüne bakarak "zehirlenme" kesin yargısı vermek; numune mühür zincirini yazmamak.',
  },
  {
    id: 20,
    slug: 'vet-deger',
    discipline: 'veteriner',
    branchLabel: 'Hayvan Değerlemesi / Zayi',
    templateName: 'Hayvan değerlemesi ve zayi bedeli',
    title: 'Örnek 20 — Hayvan Değerlemesi, Zayi Bedeli ve İşletme Kaybı (Veteriner Hekim)',
    courtMeta: '[U] Asliye Hukuk Mahkemesi · Dosya No: [XXX] · Bilirkişi: B.3 (Veteriner Hekim)',
    parties: 'Davacı: Yetiştirici Taraf A · Davalı: Taraf B · İşletme: Ahır / Kümes X',
    task: 'Kaza, elektrik/havalandırma kesintisi veya dış etken sonucu telef olan hayvanların ırk, yaş, cinsiyet, gebelik/pedigri durumu ve olay tarihindeki piyasa verilerine göre teknik değer tespiti.',
    documents: 'TÜRKVET küpe/pasaport listesi, soy kütüğü (pedigri) belgeleri, olay/hasar tespit tutanağı, veteriner ölüm raporu, damızlık birliği veya ticaret borsası olay tarihi rayiç verileri.',
    method:
      'Telef olan her hayvanın kimlik (küpe) doğrulaması yapıldı; ırk, yaş, canlı ağırlık, laktasyon/gebelik durumu ve damızlık niteliği esas alınarak olay tarihindeki emsal piyasa ve birlik rayiçleriyle teknik değerleme yapıldı.',
    findings:
      'Olay tutanağı ve küpe kayıtlarına göre 3 baş gebe kültür ırkı düve ve 2 baş sağmal ineğin telef olduğu doğrulandı (kurgusal). Hayvanların tamamının damızlık soy kütüğüne kayıtlı olduğu ve karkas değerlendirmesi yapılamadığı belgelendi.',
    calculation:
      'Değerleme Tablosu: Küpe No → Irk/Yaş/Durum → Olay Tarihi Emsal Birim Değeri (kaynaklı) − Varsa Kurtarılan/Sovtaj Bedeli = Net Teknik Hayvan Değeri. Yavru/gebelik değeri mükerrer hesaplanmaz.',
    conclusion:
      'Sunulan tablo yalnızca olay tarihindeki teknik hayvan değerlemesini gösterir. Kusur, sigorta rücu veya nihai tazminat tutarının takdiri Sayın Mahkemenindir.',
    commonMistake:
      'Küpe doğrulaması yapmadan adet bazlı ortalama değer yazmak; gebe hayvanın piyasa değerini aldıktan sonra doğmamış buzağı bedelini ikinci kez (mükerrer) eklemek.',
  },
];

export function mapExampleToWizardSteps(example: ReportExample): WizardStepData {
  return {
    kunye: `${example.courtMeta}\nGörevlendirme Tarihi: [GG.AA.YYYY] · Keşif Tarihi: [GG.AA.YYYY] · Değerleme/İnceleme Tarihi: [GG.AA.YYYY]`,
    taraflar: `${example.parties}\n\nİncelenen Belgeler:\n${example.documents}`,
    konu: `Mahkeme Görev Tanımı:\n${example.task}`,
    yontem: `${example.method}`,
    tespit: `${example.findings}\n\n(Not: Yukarıdaki sayılar eğitim amaçlı kurgusal değerlerdir; gerçek dosyada kendi yerinde ölçüm ve tutanak verilerinizle değiştiriniz.)`,
    gorus: `Teknik Hesaplama / Değerlendirme:\n${example.calculation}\n\nSık Yapılan Hatalardan Kaçınma Notu:\n${example.commonMistake}`,
    sonucImza: `${example.conclusion}\n\nTarafsızlık Beyanı: İşbu rapor, HMK m.279 ve 6754 sayılı Bilirkişilik Kanunu ilkeleri çerçevesinde tarafsız ve denetlenebilir teknik verilere dayanılarak hazırlanmıştır.\nTarih: [GG.AA.YYYY] · Bilirkişi İmza: [Ad Soyad / Sicil No]`,
  };
}

export const EMPTY_WIZARD_STEPS: WizardStepData = {
  kunye: '',
  taraflar: '',
  konu: '',
  yontem: '',
  tespit: '',
  gorus: '',
  sonucImza: '',
};
