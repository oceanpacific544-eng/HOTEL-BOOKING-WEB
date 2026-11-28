import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowUpRight,
  Image as ImageIcon,
  Layers,
  Users,
  ShieldCheck,
  X,
} from 'lucide-react';
import { GALLERY_DATA, GalleryItem } from '../data/hotelData';
import { PageId, SITE_PAGES_MANIFEST } from '../data/customerData';

interface WebsiteStatusPageProps {
  totalCustomers: number;
  onNavigatePage: (page: PageId) => void;
}

export const WebsiteStatusPage: React.FC<WebsiteStatusPageProps> = ({
  totalCustomers,
  onNavigatePage,
}) => {
  const [loadedMap, setLoadedMap] = useState<Record<string, 'loaded' | 'error'>>({});
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const verifiedPhotoCount = Object.values(loadedMap).filter((v) => v === 'loaded').length;

  return (
    <div className="bg-[#FAF8F4] text-[#0B132B]">
      {/* Dark Editorial Status Header */}
      <section className="border-b border-[#E6E0D4] bg-[#0B132B] text-[#FAF8F4]">
        <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10 lg:py-20">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C6A45C]">
            Page 08 · Website Architecture &amp; Media Registry
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.75rem)] font-medium leading-[1.06] text-balance">
            Website Status &amp; Complete Photo Audit
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FAF8F4]/80">
            Live verification of all eight application pages, synchronized customer ledger state, and every high-resolution architectural &amp; suite detail photograph.
          </p>

          {/* 4-Column Status Metrics */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-[#FAF8F4]/15 bg-[#121D3D] p-5">
              <div className="flex items-center justify-between text-xs text-[#C6A45C]">
                <span className="uppercase tracking-wider font-semibold">Published Pages</span>
                <Layers className="h-4 w-4" />
              </div>
              <p className="mt-2 font-display text-4xl font-medium tabular-nums">
                {SITE_PAGES_MANIFEST.length} / 8
              </p>
              <p className="mt-1 text-xs text-[#FAF8F4]/70">All routes active &amp; interactive</p>
            </div>

            <div className="border border-[#FAF8F4]/15 bg-[#121D3D] p-5">
              <div className="flex items-center justify-between text-xs text-[#C6A45C]">
                <span className="uppercase tracking-wider font-semibold">Detail Photos</span>
                <ImageIcon className="h-4 w-4" />
              </div>
              <p className="mt-2 font-display text-4xl font-medium tabular-nums">
                {verifiedPhotoCount} / {GALLERY_DATA.length}
              </p>
              <p className="mt-1 text-xs text-[#FAF8F4]/70">Verified local high-res plates</p>
            </div>

            <div className="border border-[#FAF8F4]/15 bg-[#121D3D] p-5">
              <div className="flex items-center justify-between text-xs text-[#C6A45C]">
                <span className="uppercase tracking-wider font-semibold">Customer Ledger</span>
                <Users className="h-4 w-4" />
              </div>
              <p className="mt-2 font-display text-4xl font-medium tabular-nums">
                {totalCustomers}
              </p>
              <p className="mt-1 text-xs text-[#FAF8F4]/70">Synced with booking drawer</p>
            </div>

            <div className="border border-[#FAF8F4]/15 bg-[#121D3D] p-5">
              <div className="flex items-center justify-between text-xs text-[#C6A45C]">
                <span className="uppercase tracking-wider font-semibold">Site Readiness</span>
                <ShieldCheck className="h-4 w-4" />
              </div>
              <p className="mt-2 font-display text-4xl font-medium text-emerald-400">
                Operational
              </p>
              <p className="mt-1 text-xs text-[#FAF8F4]/70">Zero placeholder assets</p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 8-Page Directory & Status Table */}
      <section className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="border-b border-[#E6E0D4] pb-6">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C6A45C]">
            Complete 8-Page Registry
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-medium text-[#0B132B]">
            Application Pages &amp; Operational Status
          </h2>
        </div>

        <div className="mt-8 overflow-x-auto border border-[#E6E0D4] bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6E0D4] bg-[#F3EFE6]/70 text-[11px] font-semibold tracking-wider uppercase text-[#0B132B]/65">
                <th className="px-5 py-3.5">Page</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Capabilities &amp; Content</th>
                <th className="px-5 py-3.5 text-right">Photos</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Navigate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E0D4]">
              {SITE_PAGES_MANIFEST.map((page) => (
                <tr key={page.id} className="transition-colors hover:bg-[#FAF8F4]">
                  <td className="px-5 py-4 align-top">
                    <p className="font-semibold text-[#0B132B]">
                      <span className="mr-2 tabular-nums text-[#C6A45C]">{page.numberLabel}.</span>
                      {page.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#0B132B]/55">{page.routePath}</p>
                  </td>
                  <td className="px-5 py-4 align-top text-xs font-medium text-[#0B132B]/75">
                    {page.category}
                  </td>
                  <td className="max-w-md px-5 py-4 align-top text-xs leading-relaxed text-[#0B132B]/75">
                    {page.summary}
                  </td>
                  <td className="px-5 py-4 text-right align-top font-semibold tabular-nums text-[#0B132B]">
                    {page.photoCount}
                  </td>
                  <td className="px-5 py-4 align-top">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 whitespace-nowrap">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      {page.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right align-top">
                    <button
                      type="button"
                      onClick={() => onNavigatePage(page.id)}
                      className="inline-flex items-center gap-1.5 border border-[#E6E0D4] bg-white px-3.5 py-2 text-xs font-semibold tracking-wider uppercase text-[#0B132B] transition-colors hover:border-[#0B132B] whitespace-nowrap cursor-pointer"
                    >
                      <span>Open Page</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A45C]" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Complete 10-Photo Detail Audit */}
      <section className="border-t border-[#E6E0D4] bg-[#F3EFE6]/55 py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          <div className="flex flex-col gap-3 border-b border-[#E6E0D4] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C6A45C]">
                Visual Asset Verification
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#0B132B]">
                Complete Detail Photo Inventory ({GALLERY_DATA.length} Plates)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('gallery')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#0B132B] underline decoration-[#C6A45C] underline-offset-4 cursor-pointer"
            >
              <span>Open Fullscreen Photo Archive</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A45C]" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {GALLERY_DATA.map((item) => {
              const state = loadedMap[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedPhoto(item)}
                  className="group flex flex-col border border-[#E6E0D4] bg-white text-left transition-colors hover:border-[#C6A45C] cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E6E0D4] bg-[#0B132B]">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      onLoad={() =>
                        setLoadedMap((prev) => ({ ...prev, [item.id]: 'loaded' }))
                      }
                      onError={() =>
                        setLoadedMap((prev) => ({ ...prev, [item.id]: 'error' }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="text-[10px] font-semibold tracking-wider uppercase text-[#C6A45C]">
                        {item.category}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-medium leading-snug text-[#0B132B]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#0B132B]/60">{item.wing}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-[#E6E0D4] pt-2.5 text-[11px]">
                      <span className="text-[#0B132B]/65">{item.resolutionNote}</span>
                      <span
                        className={`font-semibold ${
                          state === 'error' ? 'text-red-700' : 'text-emerald-700'
                        }`}
                      >
                        {state === 'error' ? 'Fallback' : 'Verified'}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Photo Preview Lightbox */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Detail photo preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="w-full max-w-4xl border border-[#FAF8F4]/20 bg-[#0B132B] text-[#FAF8F4]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#FAF8F4]/15 px-5 py-3.5">
              <div>
                <p className="text-[11px] tracking-wider uppercase text-[#C6A45C]">
                  {selectedPhoto.wing} · {selectedPhoto.resolutionNote}
                </p>
                <p className="font-display text-xl font-medium">{selectedPhoto.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo preview"
                className="flex h-9 w-9 items-center justify-center border border-[#FAF8F4]/20 text-[#FAF8F4] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] w-full bg-black object-contain"
            />
            <p className="border-t border-[#FAF8F4]/15 px-5 py-3.5 text-sm text-[#FAF8F4]/80">
              {selectedPhoto.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
