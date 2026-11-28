import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId, SITE_PAGES_MANIFEST } from '../data/customerData';

interface NavbarProps {
  activePage: PageId;
  onNavigatePage: (page: PageId) => void;
  onOpenReserve: () => void;
}

const TOP_NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'suites', label: 'Suites' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'company', label: 'Cooltech Rise' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'status', label: 'Site Status' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigatePage,
  onOpenReserve,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#E6E0D4] bg-[#FAF8F4]/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line editorial brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigatePage('home')}
          className="font-display text-2xl font-semibold tracking-[0.14em] text-[#0B132B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A45C] cursor-pointer"
        >
          THE AURELIA
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#0B132B]/75"
        >
          {TOP_NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigatePage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A45C] cursor-pointer ${
                  isActive
                    ? 'text-[#0B132B] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:bg-[#C6A45C]'
                    : 'hover:text-[#0B132B] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#C6A45C] after:transition-all after:duration-200 hover:after:w-full'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenReserve}
            className="hidden sm:inline-flex items-center justify-center bg-[#0B132B] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] transition-colors duration-150 hover:bg-[#162247] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A45C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Reserve Stay
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#E6E0D4] text-[#0B132B] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer listing all 8 pages */}
      {mobileOpen && (
        <div className="max-h-[82vh] overflow-y-auto border-b border-[#E6E0D4] bg-[#FAF8F4] px-6 py-6 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {SITE_PAGES_MANIFEST.map((page) => (
              <button
                key={page.id}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigatePage(page.id);
                }}
                className={`flex items-center justify-between border-b border-[#E6E0D4]/60 pb-2.5 text-left text-sm font-medium cursor-pointer ${
                  activePage === page.id ? 'text-[#8C6D2E]' : 'text-[#0B132B]'
                }`}
              >
                <span>
                  <span className="mr-2 tabular-nums text-xs text-[#C6A45C]">
                    {page.numberLabel}
                  </span>
                  {page.title}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-[#0B132B]/50">
                  {page.category}
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenReserve();
              }}
              className="mt-2 w-full bg-[#0B132B] px-5 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] cursor-pointer"
            >
              Reserve Stay
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
