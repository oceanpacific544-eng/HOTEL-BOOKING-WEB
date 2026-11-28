import React, { useEffect, useMemo, useState } from 'react';
import { X, Check, Printer, Calendar, Users, Sparkles, ArrowRight, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { BOOKING_ADDONS, SuiteItem, formatInr } from '../data/hotelData';
import { SearchCriteria } from './HeroSection';
import { SuiteBlueprintVisual } from './ArchitecturalVisuals';

interface ReservationDrawerProps {
  isOpen: boolean;
  suite: SuiteItem | null;
  allSuites: SuiteItem[];
  criteria: SearchCriteria;
  onUpdateCriteria: (next: SearchCriteria) => void;
  onSelectSuite: (suite: SuiteItem) => void;
  onClose: () => void;
  onNotify: (message: string) => void;
  onBookingConfirmed?: (booking: {
    referenceId: string;
    fullName: string;
    email: string;
    phone: string;
    suiteName: string;
    checkIn: string;
    checkOut: string;
    guestsCount: number;
    totalInr: number;
    specialRequests: string;
  }) => void;
}

interface GuestFormState {
  fullName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

interface ConfirmedBooking {
  referenceId: string;
  suite: SuiteItem;
  checkIn: string;
  checkOut: string;
  nights: number;
  rooms: number;
  guestsLabel: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests: string;
  addonNames: string[];
  totalPayable: number;
}

export const ReservationDrawer: React.FC<ReservationDrawerProps> = ({
  isOpen,
  suite,
  allSuites,
  criteria,
  onUpdateCriteria,
  onSelectSuite,
  onClose,
  onNotify,
  onBookingConfirmed,
}) => {
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [guestForm, setGuestForm] = useState<GuestFormState>({
    fullName: '',
    email: '',
    phone: '',
    specialRequests: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof GuestFormState, string>>>({});
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const nights = useMemo(() => {
    const start = new Date(criteria.checkIn);
    const end = new Date(criteria.checkOut);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(1, diff);
  }, [criteria.checkIn, criteria.checkOut]);

  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);
  const activeSuite = suite ?? allSuites[0];

  const pricing = useMemo(() => {
    const baseTariff = activeSuite.nightlyRateInr * nights * criteria.rooms;
    const addonsTotal = BOOKING_ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
      (sum, item) => sum + item.priceInr,
      0
    );
    const subtotal = baseTariff + addonsTotal;
    const gstAmount = Math.round(subtotal * 0.18);
    const totalPayable = subtotal + gstAmount;
    return { baseTariff, addonsTotal, subtotal, gstAmount, totalPayable };
  }, [activeSuite, nights, criteria.rooms, selectedAddons]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDateChange = (field: 'checkIn' | 'checkOut', val: string) => {
    if (!val) return;
    if (field === 'checkIn') {
      const inD = new Date(val);
      const outD = new Date(criteria.checkOut);
      let nextOut = criteria.checkOut;
      if (outD <= inD) {
        const d = new Date(inD);
        d.setDate(d.getDate() + 1);
        nextOut = d.toISOString().split('T')[0];
      }
      onUpdateCriteria({ ...criteria, checkIn: val, checkOut: nextOut });
    } else {
      const inD = new Date(criteria.checkIn);
      const outD = new Date(val);
      if (outD <= inD) {
        const d = new Date(inD);
        d.setDate(d.getDate() + 1);
        onUpdateCriteria({ ...criteria, checkOut: d.toISOString().split('T')[0] });
        return;
      }
      onUpdateCriteria({ ...criteria, checkOut: val });
    }
  };

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof GuestFormState, string>> = {};

    if (!guestForm.fullName.trim() || guestForm.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter the primary guest’s full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(guestForm.email.trim())) {
      nextErrors.email = 'Please provide a valid email address for the confirmation pass.';
    }
    const digitsOnly = guestForm.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile or country-code number.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const refId = `AUR-2026-${randomDigits}`;

    const chosenAddons = BOOKING_ADDONS.filter((a) => selectedAddons.includes(a.id)).map(
      (a) => a.name
    );

    const confirmedPayload = {
      referenceId: refId,
      suite: activeSuite,
      checkIn: criteria.checkIn,
      checkOut: criteria.checkOut,
      nights,
      rooms: criteria.rooms,
      guestsLabel: `${criteria.adults} ${criteria.adults === 1 ? 'Adult' : 'Adults'}${
        criteria.children > 0
          ? `, ${criteria.children} ${criteria.children === 1 ? 'Child' : 'Children'}`
          : ''
      }`,
      guestName: guestForm.fullName.trim(),
      guestEmail: guestForm.email.trim(),
      guestPhone: guestForm.phone.trim(),
      specialRequests: guestForm.specialRequests.trim(),
      addonNames: chosenAddons,
      totalPayable: pricing.totalPayable,
    };

    setConfirmedBooking(confirmedPayload);

    onBookingConfirmed?.({
      referenceId: refId,
      fullName: confirmedPayload.guestName,
      email: confirmedPayload.guestEmail,
      phone: confirmedPayload.guestPhone,
      suiteName: activeSuite.name,
      checkIn: criteria.checkIn,
      checkOut: criteria.checkOut,
      guestsCount: criteria.adults + criteria.children,
      totalInr: pricing.totalPayable,
      specialRequests: confirmedPayload.specialRequests,
    });

    onNotify(`Reservation ${refId} confirmed & logged to Customer Dashboard.`);
  };

  const handleResetBooking = () => {
    setConfirmedBooking(null);
    setSelectedAddons([]);
    setGuestForm({ fullName: '', email: '', phone: '', specialRequests: '' });
    setErrors({});
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#0B132B]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-xl flex-col border-l border-[#E6E0D4] bg-[#FAF8F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E6E0D4] bg-white px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C6A45C]">
              Direct Palace Reservation
            </p>
            <h2
              id="reservation-drawer-title"
              className="mt-0.5 font-display text-2xl font-medium text-[#0B132B]"
            >
              {confirmedBooking ? 'Confirmed Reservation Pass' : 'Complete Your Stay'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation drawer"
            className="flex h-10 w-10 items-center justify-center border border-[#E6E0D4] text-[#0B132B] transition-colors hover:bg-[#0B132B] hover:text-[#FAF8F4] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmedBooking ? (
            /* Confirmed Reservation Pass View */
            <div className="space-y-6">
              <div className="border border-[#C6A45C] bg-[#0B132B] p-6 text-[#FAF8F4]">
                <div className="flex items-center justify-between border-b border-[#FAF8F4]/15 pb-4">
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#C6A45C]">
                      THE AURELIA · UDAIPUR
                    </p>
                    <p className="mt-1 font-display text-2xl font-medium">
                      Reservation Confirmed
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center border border-[#C6A45C] text-[#C6A45C]">
                    <Check className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#FAF8F4]/60">
                      Booking Reference
                    </p>
                    <p className="mt-1 font-semibold tracking-wider tabular-nums text-[#C6A45C]">
                      {confirmedBooking.referenceId}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#FAF8F4]/60">
                      Primary Guest
                    </p>
                    <p className="mt-1 font-medium">{confirmedBooking.guestName}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#FAF8F4]/60">
                      Check-in (14:00)
                    </p>
                    <p className="mt-1 tabular-nums font-medium">{confirmedBooking.checkIn}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#FAF8F4]/60">
                      Check-out (12:00)
                    </p>
                    <p className="mt-1 tabular-nums font-medium">{confirmedBooking.checkOut}</p>
                  </div>
                </div>
              </div>

              <div className="border border-[#E6E0D4] bg-white p-5 space-y-3 text-sm">
                <div className="flex justify-between border-b border-[#E6E0D4] pb-3">
                  <span className="text-[#0B132B]/70">Residence</span>
                  <span className="font-semibold text-[#0B132B]">
                    {confirmedBooking.suite.name} × {confirmedBooking.rooms}
                  </span>
                </div>
                <div className="flex justify-between border-b border-[#E6E0D4] pb-3">
                  <span className="text-[#0B132B]/70">Duration &amp; Party</span>
                  <span className="tabular-nums font-medium text-[#0B132B]">
                    {confirmedBooking.nights} Nights · {confirmedBooking.guestsLabel}
                  </span>
                </div>
                <div className="flex justify-between border-b border-[#E6E0D4] pb-3">
                  <span className="text-[#0B132B]/70">Contact</span>
                  <span className="text-right text-[#0B132B]">
                    {confirmedBooking.guestEmail}
                    <br />
                    <span className="tabular-nums text-xs text-[#0B132B]/65">
                      {confirmedBooking.guestPhone}
                    </span>
                  </span>
                </div>
                {confirmedBooking.addonNames.length > 0 && (
                  <div className="flex justify-between border-b border-[#E6E0D4] pb-3">
                    <span className="text-[#0B132B]/70">Selected Experiences</span>
                    <span className="text-right font-medium text-[#0B132B]">
                      {confirmedBooking.addonNames.join(', ')}
                    </span>
                  </div>
                )}
                {confirmedBooking.specialRequests && (
                  <div className="border-b border-[#E6E0D4] pb-3">
                    <p className="text-xs uppercase tracking-wider text-[#0B132B]/60">
                      Special Requests
                    </p>
                    <p className="mt-1 text-[#0B132B]/85">{confirmedBooking.specialRequests}</p>
                  </div>
                )}
                <div className="flex items-baseline justify-between pt-1">
                  <span className="font-semibold text-[#0B132B]">Total Payable (Incl. GST)</span>
                  <span className="text-xl font-semibold tabular-nums text-[#0B132B]">
                    {formatInr(confirmedBooking.totalPayable)}
                  </span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#0B132B]/65">
                A copy of your itinerary and palace arrival directions has been prepared for{' '}
                <span className="font-medium text-[#0B132B]">{confirmedBooking.guestEmail}</span>.
                No advance card charge has been made; settlement is completed upon arrival.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#0B132B] px-5 py-3 text-xs font-semibold tracking-wider uppercase text-[#0B132B] transition-colors hover:bg-[#0B132B] hover:text-[#FAF8F4] cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  Print Pass
                </button>
                <button
                  type="button"
                  onClick={handleResetBooking}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#0B132B] px-5 py-3 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] transition-colors hover:bg-[#17244A] cursor-pointer"
                >
                  Book Another Stay
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E0D4] pt-4 text-xs text-[#0B132B]/70 no-print">
                <span>Need airport pickup or itinerary changes?</span>
                <div className="flex items-center gap-3">
                  <a
                    href="tel:+912942428800"
                    className="inline-flex items-center gap-1 font-semibold text-[#0B132B] hover:text-[#8C6D2E]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C6A45C]" />
                    +91 294 242 8800
                  </a>
                  <a
                    href="https://wa.me/912942428800?text=Hello%20The%20Aurelia%20Concierge%2C%20I%20would%20like%20assistance%20with%20my%20confirmed%20stay."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0B132B] hover:text-[#8C6D2E]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#C6A45C]" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ) : (
            /* Reservation Form & Live Breakdown */
            <form onSubmit={validateAndSubmit} noValidate className="space-y-6">
              {/* Selected Suite Card */}
              <div className="border border-[#E6E0D4] bg-white p-4">
                <div className="flex gap-4">
                  <div className="h-20 w-24 shrink-0 overflow-hidden border border-[#E6E0D4] bg-[#0B132B]">
                    {activeSuite.image ? (
                      <img
                        src={activeSuite.image}
                        alt={activeSuite.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <SuiteBlueprintVisual title="Blueprint" subtitle="940 sq. ft." />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold tracking-wider uppercase text-[#C6A45C]">
                      {activeSuite.category} · {activeSuite.wing}
                    </p>
                    <div className="mt-1">
                      <label htmlFor="drawer-suite-select" className="sr-only">
                        Change selected suite
                      </label>
                      <select
                        id="drawer-suite-select"
                        value={activeSuite.id}
                        onChange={(e) => {
                          const found = allSuites.find((s) => s.id === e.target.value);
                          if (found) onSelectSuite(found);
                        }}
                        className="w-full border border-[#E6E0D4] bg-[#FAF8F4] px-2.5 py-1.5 font-display text-lg font-medium text-[#0B132B] focus:border-[#0B132B] focus:outline-none cursor-pointer"
                      >
                        {allSuites.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} ({formatInr(s.nightlyRateInr)}/night)
                          </option>
                        ))}
                      </select>
                    </div>
                    <p className="mt-1.5 text-xs tabular-nums text-[#0B132B]/65">
                      {activeSuite.sizeSqFt.toLocaleString('en-IN')} sq. ft. · Up to{' '}
                      {activeSuite.maxOccupancy} guests
                    </p>
                  </div>
                </div>

                {/* Editable Stay Dates & Rooms */}
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E6E0D4] pt-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="drawer-checkin"
                      className="mb-1 flex items-center gap-1 text-[10px] font-semibold tracking-wider uppercase text-[#0B132B]/65"
                    >
                      <Calendar className="h-3 w-3 text-[#C6A45C]" />
                      Check-in
                    </label>
                    <input
                      id="drawer-checkin"
                      type="date"
                      value={criteria.checkIn}
                      min={todayIso}
                      onChange={(e) => handleDateChange('checkIn', e.target.value)}
                      className="w-full min-w-0 border border-[#E6E0D4] bg-[#FAF8F4] px-2.5 py-2 text-xs font-medium tabular-nums text-[#0B132B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="drawer-checkout"
                      className="mb-1 flex items-center gap-1 text-[10px] font-semibold tracking-wider uppercase text-[#0B132B]/65"
                    >
                      <Calendar className="h-3 w-3 text-[#C6A45C]" />
                      Check-out
                    </label>
                    <input
                      id="drawer-checkout"
                      type="date"
                      value={criteria.checkOut}
                      min={criteria.checkIn}
                      onChange={(e) => handleDateChange('checkOut', e.target.value)}
                      className="w-full min-w-0 border border-[#E6E0D4] bg-[#FAF8F4] px-2.5 py-2 text-xs font-medium tabular-nums text-[#0B132B]"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label
                      htmlFor="drawer-rooms"
                      className="mb-1 flex items-center gap-1 text-[10px] font-semibold tracking-wider uppercase text-[#0B132B]/65"
                    >
                      <Users className="h-3 w-3 text-[#C6A45C]" />
                      Rooms
                    </label>
                    <select
                      id="drawer-rooms"
                      value={criteria.rooms}
                      onChange={(e) =>
                        onUpdateCriteria({ ...criteria, rooms: Number(e.target.value) })
                      }
                      className="w-full border border-[#E6E0D4] bg-[#FAF8F4] px-2.5 py-2 text-xs font-medium tabular-nums text-[#0B132B]"
                    >
                      {[1, 2, 3, 4].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Room' : 'Rooms'} · {nights}N
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Optional Add-ons */}
              <div>
                <h3 className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#0B132B]/75">
                  <Sparkles className="h-3.5 w-3.5 text-[#C6A45C]" />
                  Tailor Your Arrival &amp; Stay
                </h3>
                <div className="mt-3 space-y-2.5">
                  {BOOKING_ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex cursor-pointer items-start justify-between gap-3 border p-3.5 transition-colors ${
                          checked
                            ? 'border-[#0B132B] bg-white'
                            : 'border-[#E6E0D4] bg-white/70 hover:border-[#C6A45C]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                            className="mt-1 h-4 w-4 accent-[#0B132B] cursor-pointer"
                          />
                          <div>
                            <p className="text-sm font-medium text-[#0B132B]">{addon.name}</p>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#0B132B]/65">
                              {addon.description}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 text-sm font-semibold tabular-nums text-[#0B132B]">
                          +{formatInr(addon.priceInr)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Live Price Breakdown */}
              <div className="border border-[#E6E0D4] bg-white p-5">
                <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0B132B]/75">
                  Tariff Breakdown (INR)
                </h3>
                <div className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between text-[#0B132B]/80">
                    <span>
                      Base Tariff ({formatInr(activeSuite.nightlyRateInr)} × {nights}N ×{' '}
                      {criteria.rooms} {criteria.rooms === 1 ? 'Rm' : 'Rms'})
                    </span>
                    <span className="tabular-nums font-medium text-[#0B132B]">
                      {formatInr(pricing.baseTariff)}
                    </span>
                  </div>

                  {pricing.addonsTotal > 0 && (
                    <div className="flex justify-between text-[#0B132B]/80">
                      <span>Curated Add-ons</span>
                      <span className="tabular-nums font-medium text-[#0B132B]">
                        {formatInr(pricing.addonsTotal)}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between text-[#0B132B]/80">
                    <span>Complimentary Member Perks (Breakfast &amp; Late Check-out)</span>
                    <span className="font-medium text-[#8C6D2E]">Included</span>
                  </div>

                  <div className="flex justify-between text-[#0B132B]/80">
                    <span>18% GST &amp; Luxury Hospitality Taxes</span>
                    <span className="tabular-nums font-medium text-[#0B132B]">
                      {formatInr(pricing.gstAmount)}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between border-t border-[#E6E0D4] pt-3">
                    <span className="font-semibold text-[#0B132B]">Total Payable</span>
                    <span className="text-2xl font-semibold tabular-nums text-[#0B132B]">
                      {formatInr(pricing.totalPayable)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Guest Details Form */}
              <div className="space-y-4 border border-[#E6E0D4] bg-white p-5">
                <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0B132B]/75">
                  Primary Guest Details
                </h3>

                <div>
                  <label htmlFor="guest-name" className="mb-1 block text-xs font-medium text-[#0B132B]">
                    Full Name <span className="text-[#8C6D2E]">*</span>
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    value={guestForm.fullName}
                    onChange={(e) => {
                      setGuestForm((f) => ({ ...f, fullName: e.target.value }));
                      if (errors.fullName) setErrors((er) => ({ ...er, fullName: undefined }));
                    }}
                    placeholder="e.g. Aaravendra Pratap Singh"
                    className="w-full border border-[#E6E0D4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#0B132B] placeholder:text-[#0B132B]/40 focus:border-[#0B132B] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="guest-email" className="mb-1 block text-xs font-medium text-[#0B132B]">
                      Email Address <span className="text-[#8C6D2E]">*</span>
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      value={guestForm.email}
                      onChange={(e) => {
                        setGuestForm((f) => ({ ...f, email: e.target.value }));
                        if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
                      }}
                      placeholder="guest@domain.com"
                      className="w-full border border-[#E6E0D4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#0B132B] placeholder:text-[#0B132B]/40 focus:border-[#0B132B] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="guest-phone" className="mb-1 block text-xs font-medium text-[#0B132B]">
                      Phone Number <span className="text-[#8C6D2E]">*</span>
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      value={guestForm.phone}
                      onChange={(e) => {
                        setGuestForm((f) => ({ ...f, phone: e.target.value }));
                        if (errors.phone) setErrors((er) => ({ ...er, phone: undefined }));
                      }}
                      placeholder="+91 98200 11223"
                      className="w-full border border-[#E6E0D4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm tabular-nums text-[#0B132B] placeholder:text-[#0B132B]/40 focus:border-[#0B132B] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="guest-requests" className="mb-1 block text-xs font-medium text-[#0B132B]">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="guest-requests"
                    rows={2}
                    value={guestForm.specialRequests}
                    onChange={(e) =>
                      setGuestForm((f) => ({ ...f, specialRequests: e.target.value }))
                    }
                    placeholder="Dietary preferences, late arrival, pillow selection..."
                    className="w-full border border-[#E6E0D4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#0B132B] placeholder:text-[#0B132B]/40 focus:border-[#0B132B] focus:outline-none"
                  />
                </div>
              </div>

              {/* Clear Stay Policies */}
              <div className="flex items-start gap-2.5 border border-[#E6E0D4] bg-[#F3EFE6]/70 px-4 py-3 text-xs text-[#0B132B]/80">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A45C]" />
                <p className="leading-relaxed">
                  <span className="font-semibold text-[#0B132B]">Flexible Guarantee:</span> Free
                  cancellation up to 48 hours prior · Check-in 14:00, Check-out 12:00 · Pay at
                  Hotel upon arrival.
                </p>
              </div>

              <button
                type="submit"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#0B132B] px-6 py-4 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] transition-colors hover:bg-[#17244A] cursor-pointer"
              >
                <span>Confirm Reservation · {formatInr(pricing.totalPayable)}</span>
                <ArrowRight className="h-4 w-4 text-[#C6A45C]" />
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#0B132B]/65">
                <span>Instant booking desk:</span>
                <div className="flex items-center gap-4">
                  <a
                    href="tel:+912942428800"
                    className="inline-flex items-center gap-1 font-semibold text-[#0B132B] hover:text-[#8C6D2E]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C6A45C]" />
                    Call +91 294 242 8800
                  </a>
                  <a
                    href="https://wa.me/912942428800?text=Hello%20The%20Aurelia%20Concierge%2C%20I%20have%20a%20question%20before%20confirming%20my%20booking."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0B132B] hover:text-[#8C6D2E]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#C6A45C]" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
