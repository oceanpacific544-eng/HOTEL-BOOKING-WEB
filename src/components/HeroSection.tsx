import React, { useState, useRef, useEffect } from 'react';
import { Calendar, Users, ChevronDown, Minus, Plus, ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/hotelData';

export interface SearchCriteria {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
}

interface HeroSectionProps {
  criteria: SearchCriteria;
  nights: number;
  onUpdateCriteria: (next: SearchCriteria) => void;
  onCheckAvailability: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  criteria,
  nights,
  onUpdateCriteria,
  onCheckAvailability,
}) => {
  const [guestMenuOpen, setGuestMenuOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const guestMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (guestMenuRef.current && !guestMenuRef.current.contains(event.target as Node)) {
        setGuestMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCheckInChange = (val: string) => {
    if (!val) return;
    const inDate = new Date(val);
    const outDate = new Date(criteria.checkOut);
    let nextCheckOut = criteria.checkOut;

    if (outDate <= inDate) {
      const nextDay = new Date(inDate);
      nextDay.setDate(nextDay.getDate() + 1);
      nextCheckOut = nextDay.toISOString().split('T')[0];
    }

    onUpdateCriteria({ ...criteria, checkIn: val, checkOut: nextCheckOut });
  };

  const handleCheckOutChange = (val: string) => {
    if (!val) return;
    const inDate = new Date(criteria.checkIn);
    const outDate = new Date(val);
    if (outDate <= inDate) {
      const nextDay = new Date(inDate);
      nextDay.setDate(nextDay.getDate() + 1);
      onUpdateCriteria({ ...criteria, checkOut: nextDay.toISOString().split('T')[0] });
      return;
    }
    onUpdateCriteria({ ...criteria, checkOut: val });
  };

  const adjustGuest = (field: 'adults' | 'children' | 'rooms', delta: number) => {
    const limits = {
      adults: { min: 1, max: 12 },
      children: { min: 0, max: 8 },
      rooms: { min: 1, max: 4 },
    };
    const nextVal = Math.min(limits[field].max, Math.max(limits[field].min, criteria[field] + delta));
    onUpdateCriteria({ ...criteria, [field]: nextVal });
  };

  const totalGuests = criteria.adults + criteria.children;
  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section id="top" className="relative">
      {/* Full-viewport atmospheric hero */}
      <div className="relative min-h-[78vh] lg:min-h-[84vh] w-full overflow-hidden bg-[#0B132B] flex items-end">
        {!imgError ? (
          <img
            src={HERO_IMAGE}
            alt="The Aurelia Udaipur sandstone palace colonnade reflected in the lakefront infinity pool at twilight"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0B132B] via-[#132044] to-[#1D2D58]" />
        )}

        {/* Measured contrast scrim for 4.5:1+ legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/90 via-[#0B132B]/40 to-[#0B132B]/25" />

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-6 pb-28 pt-24 lg:px-10 lg:pb-36">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-medium tracking-[0.22em] uppercase text-[#C6A45C]">
              Lake Pichola · Udaipur, Rajasthan
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.04] text-[#FAF8F4] text-balance">
              Quiet grandeur on the water’s edge.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FAF8F4]/85 sm:text-lg">
              Carved Jaisalmer sandstone, tranquil inner courtyards, and forty-two private suites tailored for unhurried stays.
            </p>
          </div>
        </div>
      </div>

      {/* Overlapping Floating Availability Bar */}
      <div className="relative z-20 mx-auto -mt-16 max-w-[1220px] px-4 sm:px-6 lg:px-10">
        <div className="border border-[#E6E0D4] bg-[#FAF8F4] p-4 shadow-[0_20px_50px_rgba(11,19,43,0.10)] sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E0D4] pb-3 text-xs text-[#0B132B]/70">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium text-[#0B132B]">Direct Palace Tariff</span>
              <span aria-hidden="true">·</span>
              <span>Free cancellation (48h) · Pay at hotel · Complimentary breakfast</span>
            </div>
            <div className="flex items-center gap-2 font-medium tabular-nums text-[#0B132B]">
              <span>Currency: INR (₹)</span>
              <span aria-hidden="true">·</span>
              <span>{nights} {nights === 1 ? 'Night' : 'Nights'} Selected</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            {/* Check-in */}
            <div className="min-w-0 md:col-span-3">
              <label
                htmlFor="hero-checkin"
                className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0B132B]/70"
              >
                <Calendar className="h-3.5 w-3.5 text-[#C6A45C]" />
                Check-in
              </label>
              <input
                id="hero-checkin"
                type="date"
                value={criteria.checkIn}
                min={todayIso}
                onChange={(e) => handleCheckInChange(e.target.value)}
                className="h-12 w-full min-w-0 border border-[#E6E0D4] bg-white px-3.5 text-sm font-medium tabular-nums text-[#0B132B] transition-colors focus:border-[#0B132B] focus:outline-none"
              />
            </div>

            {/* Check-out */}
            <div className="min-w-0 md:col-span-3">
              <label
                htmlFor="hero-checkout"
                className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0B132B]/70"
              >
                <Calendar className="h-3.5 w-3.5 text-[#C6A45C]" />
                Check-out
              </label>
              <input
                id="hero-checkout"
                type="date"
                value={criteria.checkOut}
                min={criteria.checkIn}
                onChange={(e) => handleCheckOutChange(e.target.value)}
                className="h-12 w-full min-w-0 border border-[#E6E0D4] bg-white px-3.5 text-sm font-medium tabular-nums text-[#0B132B] transition-colors focus:border-[#0B132B] focus:outline-none"
              />
            </div>

            {/* Guests & Rooms Selector */}
            <div className="relative md:col-span-3" ref={guestMenuRef}>
              <span className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0B132B]/70">
                <Users className="h-3.5 w-3.5 text-[#C6A45C]" />
                Guests &amp; Rooms
              </span>
              <button
                type="button"
                onClick={() => setGuestMenuOpen((o) => !o)}
                aria-expanded={guestMenuOpen}
                className="flex h-12 w-full items-center justify-between border border-[#E6E0D4] bg-white px-3.5 text-left text-sm font-medium tabular-nums text-[#0B132B] transition-colors hover:border-[#0B132B]/50 focus:border-[#0B132B] focus:outline-none cursor-pointer"
              >
                <span className="truncate">
                  {totalGuests} {totalGuests === 1 ? 'Guest' : 'Guests'} · {criteria.rooms}{' '}
                  {criteria.rooms === 1 ? 'Room' : 'Rooms'}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#0B132B]/60 transition-transform duration-150 ${
                    guestMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {guestMenuOpen && (
                <div className="absolute left-0 right-0 top-full z-30 mt-2 border border-[#E6E0D4] bg-white p-4 shadow-[0_18px_40px_rgba(11,19,43,0.12)]">
                  {[
                    { key: 'adults' as const, label: 'Adults', sub: 'Ages 13+' },
                    { key: 'children' as const, label: 'Children', sub: 'Ages 0–12' },
                    { key: 'rooms' as const, label: 'Suites / Rooms', sub: 'Up to 4 per booking' },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between border-b border-[#E6E0D4]/60 py-3 last:border-b-0 last:pb-0 first:pt-0"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#0B132B]">{item.label}</p>
                        <p className="text-xs text-[#0B132B]/55">{item.sub}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => adjustGuest(item.key, -1)}
                          aria-label={`Decrease ${item.label}`}
                          className="flex h-9 w-9 items-center justify-center border border-[#E6E0D4] text-[#0B132B] transition-colors hover:border-[#0B132B] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold tabular-nums text-[#0B132B]">
                          {criteria[item.key]}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustGuest(item.key, 1)}
                          aria-label={`Increase ${item.label}`}
                          className="flex h-9 w-9 items-center justify-center border border-[#E6E0D4] text-[#0B132B] transition-colors hover:border-[#0B132B] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => setGuestMenuOpen(false)}
                    className="mt-4 w-full bg-[#0B132B] py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>

            {/* Check Availability CTA */}
            <div className="md:col-span-3">
              <button
                type="button"
                onClick={onCheckAvailability}
                className="flex h-12 w-full items-center justify-center gap-2 bg-[#0B132B] px-6 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] transition-colors duration-150 hover:bg-[#17244A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A45C] whitespace-nowrap cursor-pointer"
              >
                <span>Check Availability</span>
                <ArrowRight className="h-4 w-4 text-[#C6A45C]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
