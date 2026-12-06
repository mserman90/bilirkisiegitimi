import React, { useState } from 'react';
import {
  Archive,
  BookOpen,
  CheckSquare,
  Compass,
  FileCheck2,
  FileText,
  FolderOpen,
  Gavel,
  GraduationCap,
  HelpCircle,
  Home,
  Landmark,
  Menu,
  Newspaper,
  Scale,
  ShieldAlert,
  Table2,
  User,
  X,
} from 'lucide-react';
import type { SectionId, UserProfile } from '../types/portal';

interface NavGroup {
  label: string;
  items: { id: SectionId; label: string; icon: React.ComponentType<{ className?: string }> }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Genel Bakış',
    items: [{ id: 'overview', label: 'Ana Sayfa', icon: Home }],
  },
  {
    label: 'Raporlama ve Denetim',
    items: [
      { id: 'wizard', label: 'Rapor Sihirbazı', icon: Compass },
      { id: 'examples', label: 'Rapor Örnekleri (20)', icon: FileText },
      { id: 'hmk', label: 'HMK 279 Tarayıcı', icon: Scale },
      { id: 'saved', label: 'Kayıtlı Raporlarım', icon: FolderOpen },
    ],
  },
  {
    label: 'Başvuru ve Hesaplama',
    items: [
      { id: 'caselaw', label: 'İçtihat Arama', icon: Gavel },
      { id: 'legislation', label: 'Mevzuat ve İlkeler', icon: Landmark },
      { id: 'checklist', label: 'Kontrol Listesi', icon: CheckSquare },
      { id: 'uyap', label: 'UYAP Rehberi', icon: FileCheck2 },
      { id: 'tables', label: 'Cetveller ve Hesap', icon: Table2 },
    ],
  },
  {
    label: 'Eğitim, Arşiv ve Kurumsal',
    items: [
      { id: 'education', label: 'Eğitim Modülleri', icon: GraduationCap },
      { id: 'knowledge', label: 'Bilgi Merkezi', icon: Newspaper },
      { id: 'archive', label: 'Veri Arşivi', icon: Archive },
      { id: 'profile', label: 'Profil ve Tercihler', icon: User },
      { id: 'guide', label: 'Kullanım Kılavuzu', icon: BookOpen },
      { id: 'legal', label: 'Yasal Uyarı ve KVKK', icon: ShieldAlert },
    ],
  },
];

export const SECTION_TITLES: Record<SectionId, string> = {
  overview: 'Ana Sayfa',
  wizard: 'Akıllı Rapor Sihirbazı',
  examples: 'Anonimleştirilmiş Rapor Örnekleri',
  hmk: 'HMK 279 Uygunluk Tarayıcı',
  saved: 'Kayıtlı Raporlarım',
  caselaw: 'İçtihat Arama',
  legislation: 'Mevzuat ve İlkeler',
  checklist: 'Dosya Kontrol Listesi',
  uyap: 'UYAP Başvuru Rehberi',
  tables: 'Verim ve Rayiç Cetvelleri',
  education: 'Eğitim Modülleri',
  knowledge: 'Bilgi Merkezi',
  archive: 'Veri Arşivi',
  profile: 'Profil ve Tercihler',
  guide: 'Detaylı Kullanım Kılavuzu',
  legal: 'Yasal Uyarı, KVKK ve Kurumsal',
};

interface LayoutProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  onStartNewReport: () => void;
  profile: UserProfile;
  toastMessage: string | null;
  onDismissToast: () => void;
  children: React.ReactNode;
}

export function Layout({
  activeSection,
  onSelectSection,
  onStartNewReport,
  profile,
  toastMessage,
  onDismissToast,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (id: SectionId) => {
    onSelectSection(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      {/* Top Bar — strict 3-zone contract */}
      <header className="no-print sticky top-0 z-30 h-16 bg-forest-900 text-white border-b border-forest-950/60">
        <div className="h-full px-4 lg:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line wordmark (+ mobile menu button) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-white/90 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-harvest-500"
              aria-label="Menüyü aç veya kapat"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => handleNav('overview')}
              className="font-serif text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-harvest-100 transition-colors cursor-pointer"
            >
              Zirai Bilirkişilik Portalı
            </button>
          </div>

          {/* Zone 2: 4 concise single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/85">
            <button
              type="button"
              onClick={() => handleNav('wizard')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                activeSection === 'wizard'
                  ? 'text-white border-harvest-500'
                  : 'border-transparent hover:text-white hover:border-white/40'
              }`}
            >
              Rapor Sihirbazı
            </button>
            <button
              type="button"
              onClick={() => handleNav('hmk')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                activeSection === 'hmk'
                  ? 'text-white border-harvest-500'
                  : 'border-transparent hover:text-white hover:border-white/40'
              }`}
            >
              HMK 279
            </button>
            <button
              type="button"
              onClick={() => handleNav('tables')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                activeSection === 'tables'
                  ? 'text-white border-harvest-500'
                  : 'border-transparent hover:text-white hover:border-white/40'
              }`}
            >
              Cetveller
            </button>
            <button
              type="button"
              onClick={() => handleNav('guide')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                activeSection === 'guide'
                  ? 'text-white border-harvest-500'
                  : 'border-transparent hover:text-white hover:border-white/40'
              }`}
            >
              Kılavuz
            </button>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => {
                onStartNewReport();
                setMobileMenuOpen(false);
              }}
              className="px-4 py-2 text-sm font-semibold text-forest-950 bg-harvest-500 hover:bg-[#D49D35] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              Yeni Rapor
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex relative">
        {/* Desktop Sidebar */}
        <aside className="no-print hidden lg:flex lg:flex-col w-64 shrink-0 bg-surface border-r border-hairline sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="p-4 flex-1 space-y-6">
            {NAV_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="px-3 mb-1.5 text-xs font-semibold text-ink-muted">{group.label}</p>
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNav(item.id)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg transition-colors text-left cursor-pointer ${
                          active
                            ? 'bg-forest-900 text-white font-medium'
                            : 'text-ink hover:bg-forest-50 hover:text-forest-900'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-harvest-500' : 'text-ink-muted'}`} />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-hairline bg-canvas/60">
            <button
              type="button"
              onClick={() => handleNav('profile')}
              className="w-full text-left hover:bg-white p-2 rounded-lg transition-colors cursor-pointer"
            >
              <p className="text-xs font-semibold text-ink truncate">
                {profile.fullName || 'Misafir Çalışma Oturumu'}
              </p>
              <p className="text-xs text-ink-muted truncate mt-0.5">
                {profile.fullName ? `${profile.role} · ${profile.specialty}` : 'Profil oluşturmak için tıklayın'}
              </p>
            </button>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="no-print fixed inset-0 z-40 lg:hidden flex">
            <div
              className="fixed inset-0 bg-forest-950/50"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <nav className="relative z-10 w-72 max-w-[85vw] bg-surface h-full overflow-y-auto p-4 border-r border-hairline">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-hairline">
                <span className="font-serif font-semibold text-forest-900">Portal Modülleri</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-ink-muted hover:bg-canvas"
                  aria-label="Menüyü kapat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-5">
                {NAV_GROUPS.map((group) => (
                  <div key={group.label}>
                    <p className="px-3 mb-1 text-xs font-semibold text-ink-muted">{group.label}</p>
                    <div className="space-y-0.5">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const active = activeSection === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleNav(item.id)}
                            className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm rounded-lg text-left ${
                              active ? 'bg-forest-900 text-white font-medium' : 'text-ink hover:bg-forest-50'
                            }`}
                          >
                            <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-harvest-500' : 'text-ink-muted'}`} />
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </nav>
          </div>
        )}

        {/* Main Viewport */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Contextual Breadcrumb Strip */}
          <div className="no-print bg-surface border-b border-hairline px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-ink-muted min-w-0">
              <button
                type="button"
                onClick={() => handleNav('overview')}
                className="hover:text-forest-900 transition-colors cursor-pointer shrink-0"
              >
                Portal
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-ink font-medium truncate">{SECTION_TITLES[activeSection]}</span>
            </div>
            <button
              type="button"
              onClick={() => handleNav('legal')}
              className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-forest-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Bilgilendirme · Hukuki Danışma Değildir</span>
            </button>
          </div>

          <main className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-8 py-8">
            {children}
          </main>

          <footer className="no-print mt-12 border-t border-hairline bg-surface">
            <div className="max-w-[1160px] mx-auto px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-muted">
              <div>
                <p className="font-serif text-sm font-semibold text-forest-900">Zirai Bilirkişilik Bilgi Portalı</p>
                <p className="mt-1">
                  Çalışma ve rehber aracıdır; mahkeme, UYAP veya hukuki danışma değildir. İçtihat ve cetveller temsili niteliktedir.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 shrink-0">
                <button type="button" onClick={() => handleNav('guide')} className="hover:text-forest-900 cursor-pointer">
                  Kılavuz
                </button>
                <button type="button" onClick={() => handleNav('legal')} className="hover:text-forest-900 cursor-pointer">
                  Yasal Uyarı
                </button>
                <button type="button" onClick={() => handleNav('legal')} className="hover:text-forest-900 cursor-pointer">
                  KVKK
                </button>
                <button type="button" onClick={() => handleNav('archive')} className="hover:text-forest-900 cursor-pointer">
                  JSON Yedek
                </button>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Accessible Non-Blocking Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 max-w-md bg-forest-900 text-white px-4 py-3 rounded-xl shadow-lg border border-forest-700 flex items-center justify-between gap-4 text-sm"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={onDismissToast}
            className="text-white/75 hover:text-white p-1 rounded cursor-pointer shrink-0"
            aria-label="Bildirimi kapat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
