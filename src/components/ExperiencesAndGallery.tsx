import React, { useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight, Clock } from 'lucide-react';
import { EXPERIENCES_DATA, GALLERY_DATA, GalleryCategory } from '../data/hotelData';
import { ExperienceMotif } from './ArchitecturalVisuals';

interface ExperiencesAndGalleryProps {
  onReserveExperience: () => void;
  showExperiences?: boolean;
  showGallery?: boolean;
}

type GalleryFilter = 'All' | GalleryCategory;

export const ExperiencesAndGallery: React.FC<ExperiencesAndGalleryProps> = ({
  onReserveExperience,
  showExperiences = true,
  showGallery = true,
}) => {
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [brokenGalleryIds, setBrokenGalleryIds] = useState<Record<string, boolean>>({});

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'All') return GALLERY_DATA;
    return GALLERY_DATA.filter((item) => item.category === galleryFilter);
  }, [galleryFilter]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredGallery.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredGallery.length) % filteredGallery.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredGallery.length]);

  return (
    <>
      {/* Curated Experiences Section */}
      {showExperiences && (
        <section id="experiences" className="border-y border-[#E6E0D4] bg-[#F3EFE6]/60 py-20 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
            <div className="flex flex-col gap-4 border-b border-[#E6E0D4] pb-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C6A45C]">
                  Life Within The Palace
                </p>
                <h2 className="mt-2 font-display text-[clamp(2rem,3.5vw,3.15rem)] font-medium leading-[1.08] text-[#0B132B] text-balance">
                  Curated Experiences &amp; Rituals
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#0B132B]/70">
                From dawn swims above Lake Pichola to subterranean Ayurvedic thermal rituals and wood-fired Mewari tasting menus.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {EXPERIENCES_DATA.slice(0, 2).map((exp, idx) => (
                <article
                  key={exp.id}
                  className={`flex flex-col border border-[#E6E0D4] bg-white ${
                    idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E6E0D4] bg-[#0B132B]">
                    {exp.image ? (
                      <img
                        src={exp.image}
                        alt={exp.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ExperienceMotif motif={exp.motif} />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#0B132B]/65">
                        <span className="font-semibold tracking-wider uppercase text-[#C6A45C]">
                          {exp.indexLabel}. {exp.subtitle}
                        </span>
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <Clock className="h-3.5 w-3.5 text-[#C6A45C]" />
                          {exp.timing}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-3xl font-medium text-[#0B132B]">
                        {exp.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#0B132B]/75">
                        {exp.description}
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6E0D4] pt-4">
                      <p className="text-xs text-[#0B132B]/65">
                        {exp.highlights.join(' · ')}
                      </p>
                      <button
                        type="button"
                        onClick={onReserveExperience}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#0B132B] hover:text-[#8C6D2E] cursor-pointer"
                      >
                        <span>Arrange With Stay</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A45C]" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}

              {EXPERIENCES_DATA.slice(2).map((exp) => (
                <article
                  key={exp.id}
                  className="grid grid-cols-1 border border-[#E6E0D4] bg-white sm:grid-cols-12 lg:col-span-6"
                >
                  <div className="overflow-hidden border-b border-[#E6E0D4] bg-[#0B132B] sm:col-span-5 sm:border-b-0 sm:border-r">
                    {exp.image ? (
                      <img
                        src={exp.image}
                        alt={exp.title}
                        referrerPolicy="no-referrer"
                        className="h-full min-h-[200px] w-full object-cover"
                      />
                    ) : (
                      <ExperienceMotif motif={exp.motif} />
                    )}
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:col-span-7">
                    <div>
                      <p className="text-xs font-semibold tracking-wider uppercase text-[#C6A45C]">
                        {exp.indexLabel}. {exp.subtitle}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-medium text-[#0B132B]">
                        {exp.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#0B132B]/75">
                        {exp.description}
                      </p>
                    </div>
                    <div className="mt-5 border-t border-[#E6E0D4] pt-3 text-xs text-[#0B132B]/65">
                      <span className="font-medium text-[#0B132B]">{exp.timing}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{exp.highlights[0]}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Visual Property Gallery */}
      {showGallery && (
        <section id="gallery" className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="flex flex-col gap-6 border-b border-[#E6E0D4] pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C6A45C]">
                Architectural Study · {filteredGallery.length} Photographs
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.5vw,3.15rem)] font-medium leading-[1.08] text-[#0B132B] text-balance">
                Property &amp; Suite Photo Archive
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1 border border-[#E6E0D4] bg-[#F3EFE6]/70 p-1">
              {(['All', 'Grounds & Campus', 'Suites & Villas', 'Dining & Wellness'] as GalleryFilter[]).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setGalleryFilter(tab);
                      setLightboxIndex(null);
                    }}
                    className={`px-3 py-2 text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap ${
                      galleryFilter === tab
                        ? 'bg-[#0B132B] text-[#FAF8F4]'
                        : 'text-[#0B132B]/70 hover:text-[#0B132B]'
                    }`}
                  >
                    {tab === 'All' ? 'All Photos' : tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
            {filteredGallery.map((item, idx) => {
              const spanClass = item.aspect === 'wide' ? 'lg:col-span-6' : 'lg:col-span-3';
              const isBroken = brokenGalleryIds[item.id];

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative overflow-hidden border border-[#E6E0D4] bg-[#0B132B] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A45C] cursor-pointer ${spanClass}`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    {!isBroken ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenGalleryIds((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-[#FAF8F4]/70">
                        {item.title}
                      </div>
                    )}
                  </div>
                  <div className="border-t border-[#E6E0D4] bg-white px-4 py-3">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold tracking-wider uppercase text-[#C6A45C]">
                        {item.wing}
                      </span>
                      <span className="text-[#0B132B]/55">{item.resolutionNote}</span>
                    </div>
                    <p className="mt-0.5 truncate font-display text-lg font-medium text-[#0B132B]">
                      {item.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Gallery Lightbox Modal */}
      {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Property gallery fullscreen view"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B132B]/92 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col border border-[#FAF8F4]/15 bg-[#0B132B]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#FAF8F4]/15 px-5 py-3.5 text-[#FAF8F4]">
              <div className="min-w-0">
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#C6A45C]">
                  {filteredGallery[lightboxIndex].wing} · {filteredGallery[lightboxIndex].category}
                </p>
                <p className="truncate font-display text-xl font-medium">
                  {filteredGallery[lightboxIndex].title}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="mr-2 text-xs tabular-nums text-[#FAF8F4]/60">
                  {lightboxIndex + 1} / {filteredGallery.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close gallery lightbox"
                  className="flex h-10 w-10 items-center justify-center border border-[#FAF8F4]/20 text-[#FAF8F4] transition-colors hover:bg-[#FAF8F4] hover:text-[#0B132B] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full bg-black">
              <img
                src={filteredGallery[lightboxIndex].image}
                alt={filteredGallery[lightboxIndex].title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length
                  )
                }
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#FAF8F4]/25 bg-[#0B132B]/75 text-[#FAF8F4] transition-colors hover:bg-[#C6A45C] hover:text-[#0B132B] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredGallery.length)
                }
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#FAF8F4]/25 bg-[#0B132B]/75 text-[#FAF8F4] transition-colors hover:bg-[#C6A45C] hover:text-[#0B132B] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="border-t border-[#FAF8F4]/15 px-5 py-3.5 text-sm text-[#FAF8F4]/80">
              {filteredGallery[lightboxIndex].caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
