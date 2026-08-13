import React from 'react';
import { TabType, UserProfile } from '../types';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenSearch: () => void;
  onOpenAuth: () => void;
  user: UserProfile;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  onOpenSearch,
  onOpenAuth,
  user
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks: { id: TabType; label: string }[] = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'materi', label: 'Materi' },
    { id: 'soal', label: 'Soal-soal' },
    { id: 'ar', label: 'Konten AR' },
    { id: 'video', label: 'Video' }
  ];

  return (
    <nav className="bg-[#faf5ee]/80 backdrop-blur-md sticky top-0 z-50 border-b border-[#d8d0c8]/30 shadow-sm transition-all duration-300">
      <div className="flex justify-between items-center w-full px-6 md:px-12 py-4 max-w-7xl mx-auto">
        {/* Brand */}
        <button
          onClick={() => setActiveTab('beranda')}
          className="flex items-center gap-2 text-left group cursor-pointer"
        >
          <span className="font-headline text-2xl font-bold text-[#c2652a] tracking-tight group-hover:text-[#8a4518] transition-colors">
            EduSahara
          </span>
        </button>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8 font-body text-base">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[#c2652a] border-b-2 border-[#c2652a] font-bold pb-1'
                    : 'text-[#605850] hover:text-[#c2652a]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          {/* Quick Search Bar */}
          <div className="relative hidden sm:block">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={onOpenSearch}
              className="bg-[#f6f0e8] border border-[#d8d0c8] rounded-full py-2 pl-4 pr-10 text-sm focus:outline-none focus:border-[#c2652a] focus:ring-1 focus:ring-[#c2652a] w-48 transition-all"
            />
            <span
              onClick={onOpenSearch}
              className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#605850] text-sm cursor-pointer hover:text-[#c2652a]"
            >
              search
            </span>
          </div>

          <button
            onClick={onOpenSearch}
            className="sm:hidden p-2 text-[#605850] hover:text-[#c2652a]"
            aria-label="Search"
          >
            <span className="material-symbols-outlined">search</span>
          </button>

          {/* User / Login Button */}
          {user.isLoggedIn ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col text-right hidden sm:block">
                <span className="font-body text-xs font-bold text-[#3a302a]">{user.name}</span>
                <span className="font-body text-[10px] text-[#c2652a] font-semibold">{user.points} Poin Belajar</span>
              </div>
              <button
                onClick={onOpenAuth}
                className="w-10 h-10 rounded-full bg-[#fbe8d8] border border-[#c2652a]/30 text-[#c2652a] font-bold text-sm flex items-center justify-center hover:bg-[#c2652a] hover:text-white transition-colors cursor-pointer"
                title="Profil Pengguna"
              >
                {user.name.charAt(0)}
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="bg-[#c2652a] hover:bg-[#8a4518] text-white font-body text-sm py-2 px-6 rounded-lg transition-colors duration-300 shadow-sm cursor-pointer"
            >
              Masuk
            </button>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#3a302a] hover:text-[#c2652a] cursor-pointer"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#faf5ee] border-b border-[#d8d0c8]/40 px-6 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActiveTab(link.id);
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-left py-2 border-b border-[#d8d0c8]/20 font-body text-base cursor-pointer ${
                activeTab === link.id
                  ? 'text-[#c2652a] font-bold'
                  : 'text-[#605850]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};
