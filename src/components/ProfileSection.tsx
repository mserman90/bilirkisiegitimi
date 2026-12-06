import { useState } from 'react';
import { LogOut, Save } from 'lucide-react';
import type { UserProfile } from '../types/portal';

interface ProfileSectionProps {
  profile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
  onClearProfile: () => void;
  completedLessonsCount: number;
  savedReportsCount: number;
  scansCount: number;
  checklistDoneCount: number;
}

const ROLES = [
  'Bilirkişi — Ziraat Mühendisi',
  'Bilirkişi — Gıda Mühendisi',
  'Bilirkişi — Veteriner Hekim',
  'Avukat',
  'Kurum Uzmanı',
];
const SPECIALTIES = [
  'Tarla Bitkileri',
  'Bahçe Bitkileri',
  'Bitki Koruma',
  'Hayvancılık / Zootekni',
  'Toprak-Su ve Sulama',
  'Tarım Ekonomisi / Kamulaştırma',
  'Gıda Mühendisliği',
  'Veteriner Hekimlik — Klinik ve Cerrahi',
  'Veteriner Hekimlik — Sürü Sağlığı, Salgın ve Adli',
];

export function ProfileSection({
  profile,
  onSaveProfile,
  onClearProfile,
  completedLessonsCount,
  savedReportsCount,
  scansCount,
  checklistDoneCount,
}: ProfileSectionProps) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [role, setRole] = useState(profile.role || ROLES[0]);
  const [specialty, setSpecialty] = useState(profile.specialty || SPECIALTIES[0]);
  const [chamberNo, setChamberNo] = useState(profile.chamberNo);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      fullName: fullName.trim(),
      role,
      specialty,
      chamberNo: chamberNo.trim(),
      updatedAt: new Date().toLocaleString('tr-TR'),
    });
  };

  const handleLogout = () => {
    setFullName('');
    setChamberNo('');
    onClearProfile();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-forest-900">Kullanıcı Profili ve Çalışma Özeti</h1>
        <p className="text-sm text-ink-muted mt-1">
          Profil bilgileriniz yalnızca bu tarayıcıda saklanır ve Rapor Sihirbazı künye/imza alanlarında kolaylık sağlar.
        </p>
      </div>

      <div className="bg-harvest-50 border border-harvest-500/40 rounded-xl p-4 text-xs text-ink leading-relaxed">
        <span className="font-semibold text-harvest-700">Yerel Oturum Notu:</span> Bu profil tarayıcınızın yerel
        depolama alanında (localStorage) tutulur; şifre veya uzak kimlik doğrulama içermez. Ortak cihazda işiniz bitince
        “Çıkış Yap / Profili Temizle” butonunu kullanın.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-7 bg-surface border border-hairline rounded-xl p-6 space-y-4">
          <h2 className="font-serif text-xl font-semibold text-forest-900">Bilirkişi / Uzman Bilgileri</h2>

          <div>
            <label htmlFor="prof-name" className="block text-xs font-semibold text-ink mb-1">
              Ad Soyad
            </label>
            <input
              id="prof-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Örn: Dr. Ahmet Yılmaz"
              className="w-full px-3 py-2 text-sm bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="prof-role" className="block text-xs font-semibold text-ink mb-1">
                Rol
              </label>
              <select
                id="prof-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="prof-spec" className="block text-xs font-semibold text-ink mb-1">
                Uzmanlık Alanı
              </label>
              <select
                id="prof-spec"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
              >
                {SPECIALTIES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="prof-sicil" className="block text-xs font-semibold text-ink mb-1">
              Oda / Bilirkişilik Sicil No (Opsiyonel)
            </label>
            <input
              id="prof-sicil"
              type="text"
              value={chamberNo}
              onChange={(e) => setChamberNo(e.target.value)}
              placeholder="Örn: ZMO-XXXX veya GMO-XXXX"
              className="w-full px-3 py-2 text-sm font-mono bg-canvas border border-hairline rounded-lg focus:outline-2 focus:outline-forest-800"
            />
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Profili Kaydet</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-ink-muted hover:text-ink border border-hairline rounded-lg cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Çıkış Yap / Temizle</span>
            </button>
          </div>
        </form>

        <div className="lg:col-span-5 bg-surface border border-hairline rounded-xl p-6 space-y-4">
          <h2 className="font-serif text-xl font-semibold text-forest-900">Aktivite Özeti</h2>

          {profile.fullName ? (
            <div className="bg-forest-50 border border-forest-700/20 rounded-xl p-4 text-sm space-y-1">
              <p className="font-semibold text-forest-900">{profile.fullName}</p>
              <p className="text-xs text-ink-muted">
                {profile.role} · {profile.specialty}
              </p>
              {profile.chamberNo && (
                <p className="text-xs font-mono text-forest-800">Sicil: {profile.chamberNo}</p>
              )}
              {profile.updatedAt && (
                <p className="text-[11px] font-mono text-ink-muted pt-1">Son kayıt: {profile.updatedAt}</p>
              )}
            </div>
          ) : (
            <p className="text-sm text-ink-muted">Henüz kayıtlı profil bulunmuyor; misafir modundasınız.</p>
          )}

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="bg-canvas rounded-lg p-3.5">
              <p className="text-xs text-ink-muted">Tamamlanan Ders</p>
              <p className="font-mono tabular-nums text-xl font-semibold text-forest-900 mt-0.5">
                {completedLessonsCount}
              </p>
            </div>
            <div className="bg-canvas rounded-lg p-3.5">
              <p className="text-xs text-ink-muted">Kaydedilen Rapor</p>
              <p className="font-mono tabular-nums text-xl font-semibold text-forest-900 mt-0.5">
                {savedReportsCount}
              </p>
            </div>
            <div className="bg-canvas rounded-lg p-3.5">
              <p className="text-xs text-ink-muted">HMK Taraması</p>
              <p className="font-mono tabular-nums text-xl font-semibold text-forest-900 mt-0.5">{scansCount}</p>
            </div>
            <div className="bg-canvas rounded-lg p-3.5">
              <p className="text-xs text-ink-muted">İşaretli Kontrol</p>
              <p className="font-mono tabular-nums text-xl font-semibold text-forest-900 mt-0.5">
                {checklistDoneCount} / 35
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
