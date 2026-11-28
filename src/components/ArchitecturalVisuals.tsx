import React from 'react';

export const SuiteBlueprintVisual: React.FC<{ title?: string; subtitle?: string }> = ({
  title = 'Executive Sanctuary · 940 sq. ft.',
  subtitle = 'Two-Bay Architectural Floorplan · Scale 1:50',
}) => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0B132B] text-[#FAF8F4] select-none flex flex-col justify-between p-5">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(198,164,92,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(198,164,92,0.22) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-[11px] tracking-widest uppercase text-[#C6A45C]">
        <span>Library & Study Pavilion</span>
        <span className="tabular-nums">940 SQ. FT.</span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center py-2">
        <svg
          viewBox="0 0 360 200"
          className="w-full max-w-[320px] h-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Architectural floorplan of the Executive Sanctuary suite"
        >
          {/* Outer suite perimeter */}
          <rect x="20" y="20" width="320" height="160" stroke="#C6A45C" strokeWidth="1.5" />
          {/* Inner bay partition */}
          <line x1="175" y1="20" x2="175" y2="128" stroke="#C6A45C" strokeWidth="1" />
          <line x1="175" y1="154" x2="175" y2="180" stroke="#C6A45C" strokeWidth="1" />
          {/* Door swing arc */}
          <path d="M175 128 A26 26 0 0 1 201 154" stroke="#C6A45C" strokeWidth="0.8" strokeDasharray="3 3" />

          {/* Study / Salon Bay (Left) */}
          <rect x="38" y="42" width="66" height="32" stroke="#FAF8F4" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="48" y1="58" x2="94" y2="58" stroke="#C6A45C" strokeOpacity="0.6" strokeWidth="0.8" />
          <circle cx="132" cy="58" r="14" stroke="#FAF8F4" strokeOpacity="0.45" strokeWidth="1" />
          <rect x="38" y="114" width="108" height="44" stroke="#FAF8F4" strokeOpacity="0.45" strokeWidth="1" />
          <text x="92" y="139" textAnchor="middle" fill="#FAF8F4" fillOpacity="0.72" fontSize="9" letterSpacing="1.5">
            PRIVATE STUDY &amp; SALON
          </text>

          {/* King Bedroom & Limestone Bath (Right) */}
          <rect x="196" y="38" width="76" height="62" stroke="#FAF8F4" strokeOpacity="0.65" strokeWidth="1" />
          <rect x="204" y="42" width="26" height="14" stroke="#C6A45C" strokeOpacity="0.8" strokeWidth="0.8" />
          <rect x="238" y="42" width="26" height="14" stroke="#C6A45C" strokeOpacity="0.8" strokeWidth="0.8" />
          <text x="234" y="84" textAnchor="middle" fill="#FAF8F4" fillOpacity="0.78" fontSize="8.5" letterSpacing="1.4">
            KING SUITE
          </text>

          {/* Limestone Bath & Dressing */}
          <line x1="286" y1="20" x2="286" y2="180" stroke="#C6A45C" strokeOpacity="0.5" strokeWidth="1" />
          <rect x="296" y="38" width="32" height="58" rx="14" stroke="#C6A45C" strokeOpacity="0.75" strokeWidth="1" />
          <text x="312" y="128" textAnchor="middle" fill="#C6A45C" fillOpacity="0.8" fontSize="7.5" letterSpacing="1.2">
            BATH
          </text>

          {/* Arched Colonnade Terrace */}
          <path d="M20 180 Q65 194 110 180 Q155 194 200 180 Q245 194 290 180 Q315 190 340 180" stroke="#C6A45C" strokeOpacity="0.65" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 flex items-end justify-between border-t border-[#C6A45C]/25 pt-3 text-[11px] text-[#FAF8F4]/75">
        <span>{title}</span>
        <span className="text-[#C6A45C]">{subtitle}</span>
      </div>
    </div>
  );
};

export const ExperienceMotif: React.FC<{ motif: 'spa' | 'pool' | 'dining' | 'concierge' }> = ({ motif }) => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#0B132B] p-8 text-[#C6A45C]">
      {motif === 'spa' && (
        <svg viewBox="0 0 220 150" className="w-full max-w-[210px]" fill="none" aria-hidden="true">
          <path d="M35 125 L35 65 A75 75 0 0 1 185 65 L185 125" stroke="currentColor" strokeWidth="1.25" />
          <path d="M55 125 L55 72 A55 55 0 0 1 165 72 L165 125" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" />
          <ellipse cx="110" cy="108" rx="46" ry="12" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="110" cy="108" rx="28" ry="6.5" stroke="#FAF8F4" strokeOpacity="0.45" strokeWidth="0.9" />
          <path d="M110 38 C118 52 126 60 110 72 C94 60 102 52 110 38 Z" stroke="#FAF8F4" strokeOpacity="0.7" strokeWidth="1" />
        </svg>
      )}
      {motif === 'dining' && (
        <svg viewBox="0 0 220 150" className="w-full max-w-[210px]" fill="none" aria-hidden="true">
          <circle cx="110" cy="75" r="48" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="110" cy="75" r="34" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="110" cy="75" r="14" stroke="#FAF8F4" strokeOpacity="0.7" strokeWidth="1" />
          <line x1="42" y1="36" x2="42" y2="114" stroke="currentColor" strokeOpacity="0.75" strokeWidth="1.2" />
          <path d="M38 36 L38 56 M42 36 L42 56 M46 36 L46 56" stroke="currentColor" strokeOpacity="0.75" strokeWidth="1" />
          <path d="M178 36 L178 114 M178 36 C185 48 185 64 178 72" stroke="currentColor" strokeOpacity="0.75" strokeWidth="1.2" />
        </svg>
      )}
      {motif === 'concierge' && (
        <svg viewBox="0 0 220 150" className="w-full max-w-[210px]" fill="none" aria-hidden="true">
          <circle cx="78" cy="75" r="24" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="78" cy="75" r="12" stroke="#FAF8F4" strokeOpacity="0.6" strokeWidth="1" />
          <line x1="102" y1="75" x2="176" y2="75" stroke="currentColor" strokeWidth="1.5" />
          <line x1="154" y1="75" x2="154" y2="94" stroke="currentColor" strokeWidth="1.5" />
          <line x1="168" y1="75" x2="168" y2="88" stroke="currentColor" strokeWidth="1.5" />
          <rect x="26" y="22" width="168" height="106" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
        </svg>
      )}
      {motif === 'pool' && (
        <svg viewBox="0 0 220 150" className="w-full max-w-[210px]" fill="none" aria-hidden="true">
          <path d="M25 90 Q65 80 110 90 T195 90" stroke="currentColor" strokeWidth="1.2" />
          <path d="M25 110 Q65 100 110 110 T195 110" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" />
          <circle cx="110" cy="54" r="22" stroke="#FAF8F4" strokeOpacity="0.65" strokeWidth="1" />
        </svg>
      )}
    </div>
  );
};
