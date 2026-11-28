import React, { useEffect, useState } from 'react';
import { X, Maximize2, Users, BedDouble, Check, ZoomIn, ZoomOut, ShieldCheck } from 'lucide-react';
import { HERO_IMAGE, SuiteItem, formatInr } from '../data/hotelData';
import { SuiteBlueprintVisual } from './ArchitecturalVisuals';

interface SuiteDetailsModalProps {
  suite: SuiteItem | null;
  onClose: () => void;
  onReserve: (suite: SuiteItem) => void;
}

type AngleKey = 'interior' | 'wellness' | 'grounds' | 'floorplan';

export const SuiteDetailsModal: React.FC<SuiteDetailsModalProps> = ({
  suite,
  onClose,
  onReserve,
}) => {
  const [activeAngle, setActiveAngle] = useState<AngleKey>('interior');
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setActiveAngle('interior');
    setZoomed(false);
  }, [suite?.id]);

  useEffect(() => {
    if (!suite) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [suite, onClose]);

  if (!suite) return null;

  const angleOptions: { key: AngleKey; label: string; src?: string; alt: string }[] = [
    {
      key: 'interior',
      label: 'Suite Interior',
      src: suite.image,
      alt: suite.imageAlt,
    },
    {
      key: 'wellness',
      label: 'Thermal & Bath',
      src: '/src/assets/images/experience_thermal_spa_1795883144890.jpg',
      alt: 'Vaulted sandstone thermal bath and spa sanctuary access',
    },
    {
      key: 'grounds',
      label: 'Lakefront View',
      src: HERO_IMAGE,
      alt: 'The Aurelia lakefront reflecting pool and sandstone arches',
    },
    {
      key: 'floorplan',
      label: 'Floorplan',
      alt: `${suite.name} architectural floorplan layout`,
    },
  ];

  const currentAngle = angleOptions.find((a) => a.key === activeAngle) ?? angleOptions[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="suite-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#E6E0D4] bg-[#FAF8F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close suite details"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center border border-[#E6E0D4] bg-[#FAF8F4]/95 text-[#0B132B] transition-colors hover:bg-[#0B132B] hover:text-[#FAF8F4] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Multi-Angle Visual Header */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E6E0D4] bg-[#0B132B]">
          {currentAngle.src ? (
            <img
              src={currentAngle.src}
              alt={currentAngle.alt}
              referrerPolicy="no-referrer"
              onClick={() => setZoomed((z) => !z)}
              className={`h-full w-full object-cover transition-transform duration-300 cursor-zoom-in ${
                zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100'
              }`}
            />
          ) : (
            <SuiteBlueprintVisual
              title={`${suite.name} · ${suite.sizeSqFt.toLocaleString('en-IN')} sq. ft.`}
              subtitle={suite.wing}
            />
          )}

          {currentAngle.src && (
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
              className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 border border-[#FAF8F4]/30 bg-[#0B132B]/80 px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#FAF8F4] cursor-pointer"
            >
              {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
              <span>{zoomed ? 'Reset Zoom' : 'Zoom Photo'}</span>
            </button>
          )}
        </div>

        {/* Angle Switcher Bar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#E6E0D4] bg-[#F3EFE6]/75 px-6 py-3">
          {angleOptions.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => {
                setActiveAngle(opt.key);
                setZoomed(false);
              }}
              className={`px-3 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap ${
                activeAngle === opt.key
                  ? 'bg-[#0B132B] text-[#FAF8F4]'
                  : 'border border-[#E6E0D4] bg-white text-[#0B132B]/75 hover:text-[#0B132B]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Details Content */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#0B132B]/65">
            <span className="font-semibold uppercase tracking-wider text-[#C6A45C]">
              {suite.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{suite.wing}</span>
            <span aria-hidden="true">·</span>
            <span>{suite.viewLabel}</span>
          </div>

          <h3 id="suite-modal-title" className="mt-2 font-display text-3xl font-medium text-[#0B132B] sm:text-4xl">
            {suite.name}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-[#0B132B]/80 sm:text-base">
            {suite.editorialNote}
          </p>

          {/* Architectural Specs */}
          <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#E6E0D4] py-4 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-sm text-[#0B132B]">
              <Maximize2 className="h-4 w-4 text-[#C6A45C]" />
              <span className="tabular-nums font-medium">
                {suite.sizeSqFt.toLocaleString('en-IN')} sq. ft.
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#0B132B]">
              <Users className="h-4 w-4 text-[#C6A45C]" />
              <span className="tabular-nums font-medium">
                Up to {suite.maxOccupancy} Guests
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#0B132B]">
              <BedDouble className="h-4 w-4 text-[#C6A45C]" />
              <span className="font-medium">{suite.bedConfig}</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0B132B]/70">
                Architectural Features
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[#0B132B]/80">
                {suite.architecturalHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A45C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0B132B]/70">
                Complimentary Stay Perks
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[#0B132B]/80">
                {suite.inclusions.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A45C]" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Policies Strip */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border border-[#E6E0D4] bg-white px-4 py-3 text-xs text-[#0B132B]/75">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B132B]">
              <ShieldCheck className="h-4 w-4 text-[#C6A45C]" />
              Stay Policies:
            </span>
            <span>Free cancellation up to 48 hours prior</span>
            <span aria-hidden="true">·</span>
            <span>Check-in 14:00 / Check-out 12:00</span>
            <span aria-hidden="true">·</span>
            <span>Pay-at-hotel option available</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6E0D4] pt-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#0B132B]/60">
                Direct Palace Tariff (Excl. 18% GST)
              </p>
              <p className="mt-0.5 text-2xl font-semibold tabular-nums text-[#0B132B]">
                {formatInr(suite.nightlyRateInr)}
                <span className="text-sm font-normal text-[#0B132B]/60"> / night</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onReserve(suite);
              }}
              className="bg-[#0B132B] px-7 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] transition-colors hover:bg-[#17244A] cursor-pointer"
            >
              Reserve This Suite
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
