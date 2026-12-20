import React from 'react';
import {
  Activity,
  Compass,
  Feather,
  Home,
  Plus,
  Repeat2,
  Search,
  Sparkles,
  User,
} from 'lucide-react';
import type { ActiveSection } from '../types';

interface NavbarProps {
  activeSection: ActiveSection;
  onSelectSection: (section: ActiveSection) => void;
  onOpenCreatePost: () => void;
  onOpenSearch: () => void;
  savedCount: number;
}

const NAV_ITEMS: { id: ActiveSection; label: string; icon: React.ComponentType<{ size?: number; strokeWidth?: number }> }[] = [
  { id: 'feed', label: 'Feed', icon: Home },
  { id: 'genres', label: 'Genres', icon: Compass },
  { id: 'habits', label: 'Habits', icon: Activity },
  { id: 'curator', label: 'AI Curator', icon: Sparkles },
  { id: 'exchange', label: 'Exchange', icon: Repeat2 },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onSelectSection,
  onOpenCreatePost,
  onOpenSearch,
  savedCount,
}) => {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E4DDD2] bg-[#FAF8F5]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Wordmark */}
          <button
            type="button"
            onClick={() => onSelectSection('feed')}
            className="flex items-center gap-2.5 group focus:outline-none cursor-pointer"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#1C1917]/20 bg-[#F3EFE9] text-[#2C4C3B] transition-colors group-hover:bg-[#2C4C3B] group-hover:text-[#FAF8F5]">
              <Feather size={13} strokeWidth={1.7} />
            </span>
            <span className="font-serif text-[21px] sm:text-[23px] font-semibold tracking-[0.14em] text-[#1C1917]">
              BOOKCIDENTS
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-0.5 lg:gap-1" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  className={`relative whitespace-nowrap px-2.5 lg:px-3.5 py-2 text-[13px] tracking-[0.02em] transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#1C1917] font-medium'
                      : 'text-[#6B6259] hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-2.5 lg:inset-x-3.5 bottom-0 h-[1.5px] bg-[#2C4C3B]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#5C554E] hover:bg-[#F3EFE9] hover:text-[#1C1917] transition-colors cursor-pointer"
              aria-label="Search books and readers"
              title="Search books"
            >
              <Search size={17} strokeWidth={1.7} />
            </button>

            <button
              type="button"
              onClick={onOpenCreatePost}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1917] px-3.5 py-2 text-[12px] font-medium tracking-[0.02em] text-[#FAF8F5] hover:bg-[#2C4C3B] transition-colors cursor-pointer"
            >
              <Plus size={14} strokeWidth={2} />
              <span className="hidden sm:inline">Review</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectSection('profile')}
              className={`relative flex h-9 w-9 items-center justify-center rounded-full border text-[11px] font-medium transition-colors cursor-pointer ${
                activeSection === 'profile'
                  ? 'border-[#2C4C3B] bg-[#2C4C3B] text-[#FAF8F5]'
                  : 'border-[#D8D0C4] bg-[#F3EFE9] text-[#1C1917] hover:border-[#2C4C3B]'
              }`}
              aria-label="Open reader profile"
              title="My Shelf & Profile"
            >
              MS
              {savedCount > 0 && activeSection !== 'profile' && (
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border border-[#FAF8F5] bg-[#9E4A36]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom tab bar */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 flex md:hidden items-center justify-around border-t border-[#E4DDD2] bg-[#FAF8F5]/95 px-2 py-2 backdrop-blur-md"
        aria-label="Mobile navigation"
      >
        {[...NAV_ITEMS, { id: 'profile' as ActiveSection, label: 'Shelf', icon: User }].map(
          (item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] transition-colors cursor-pointer ${
                  isActive ? 'text-[#2C4C3B] font-medium' : 'text-[#7B7268]'
                }`}
              >
                <Icon size={18} strokeWidth={isActive ? 2 : 1.6} />
                <span>{item.label}</span>
              </button>
            );
          }
        )}
      </nav>
    </>
  );
};
