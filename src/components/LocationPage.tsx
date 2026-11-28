import React, { useState } from 'react';
import { MapPin, Plane, Ship, Clock, Phone, Mail, Check, ArrowRight } from 'lucide-react';
import { HERO_IMAGE, COOLTECH_CAMPUS_IMAGE } from '../data/hotelData';
import { UdaipurMapSection } from './UdaipurMapSection';

interface LocationPageProps {
  onNotify: (message: string) => void;
  onOpenReserve: () => void;
}

export const LocationPage: React.FC<LocationPageProps> = ({ onNotify, onOpenReserve }) => {
  const [transferName, setTransferName] = useState('');
  const [transferEmail, setTransferEmail] = useState('');
  const [arrivalMode, setArrivalMode] = useState('Maharana Pratap Airport (UDR) Chauffeur');
  const [arrivalDate, setArrivalDate] = useState('2026-12-12');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleConciergeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(transferEmail.trim())) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    onNotify('Concierge arrival inquiry dispatched to the Udaipur desk.');
  };

  return (
    <div className="bg-[#FAF8F4] text-[#0B132B]">
      {/* Page Header */}
      <section className="border-b border-[#E6E0D4] bg-[#0B132B] text-[#FAF8F4]">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-12 lg:items-center lg:px-10 lg:py-20">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C6A45C]">
              Page 07 · Location &amp; Arrival
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.75rem)] font-medium leading-[1.06] text-balance">
              Lake Pichola &amp; Arrival Coordinates
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#FAF8F4]/80">
              Positioned along the western sandstone ghat of Lake Pichola, twenty-five minutes from Udaipur Airport and seamlessly linked with Cooltech Rise executive travel in Bengaluru and Pune.
            </p>
            <div className="mt-6 flex flex-wrap gap-6 border-t border-[#FAF8F4]/15 pt-5 text-xs tabular-nums text-[#FAF8F4]/80">
              <span>24.5764° N, 73.6808° E</span>
              <span aria-hidden="true">·</span>
              <span>Elevation 578m</span>
              <span aria-hidden="true">·</span>
              <span>Private Jetty Access</span>
            </div>
          </div>

          <div className="overflow-hidden border border-[#FAF8F4]/20 lg:col-span-6">
            <img
              src={HERO_IMAGE}
              alt="Lakefront palace arrival jetty at twilight"
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Interactive Google Map & Nearby Attractions */}
      <section className="mx-auto max-w-[1360px] px-6 pt-16 lg:px-10">
        <UdaipurMapSection />
      </section>

      {/* Travel Distances & Corporate Liaison */}
      <section className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-display text-3xl font-medium text-[#0B132B]">
              Arrival Routes &amp; Timings
            </h2>

            <div className="divide-y divide-[#E6E0D4] border border-[#E6E0D4] bg-white">
              <div className="flex items-start gap-4 p-5">
                <Plane className="mt-1 h-5 w-5 shrink-0 text-[#C6A45C]" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-xl font-medium text-[#0B132B]">
                      Maharana Pratap Airport (UDR)
                    </h3>
                    <span className="text-xs tabular-nums text-[#8C6D2E]">· 22 km · 25 Mins</span>
                  </div>
                  <p className="mt-1 text-sm text-[#0B132B]/75">
                    Chauffeur-driven sedans meet all commercial and private aviation arrivals with chilled hibiscus towels and express palace check-in.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5">
                <Ship className="mt-1 h-5 w-5 shrink-0 text-[#C6A45C]" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-xl font-medium text-[#0B132B]">
                      Lake Pichola Private Boat Jetty
                    </h3>
                    <span className="text-xs tabular-nums text-[#8C6D2E]">· 8 Mins Across Water</span>
                  </div>
                  <p className="mt-1 text-sm text-[#0B132B]/75">
                    Guests arriving from City Palace Ghat may cross directly by The Aurelia’s electric mahogany launch.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C6A45C]" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-xl font-medium text-[#0B132B]">
                      Palace Address &amp; Gatehouse
                    </h3>
                  </div>
                  <p className="mt-1 text-sm text-[#0B132B]/75">
                    No. 14 Jagdish Ghat Road, Pichola, Udaipur, Rajasthan 313001, India.
                  </p>
                </div>
              </div>
            </div>

            {/* Cooltech Rise Corporate Liaison Card */}
            <div className="grid grid-cols-1 border border-[#E6E0D4] bg-white sm:grid-cols-12">
              <div className="sm:col-span-5">
                <img
                  src={COOLTECH_CAMPUS_IMAGE}
                  alt="Cooltech Rise Bengaluru headquarters campus"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[180px] w-full object-cover"
                />
              </div>
              <div className="p-6 sm:col-span-7">
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#C6A45C]">
                  Corporate Partner Desk
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-[#0B132B]">
                  Cooltech Rise Executive Retreats
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0B132B]/75">
                  Direct 1h 45m flights connect Bengaluru (BLR) and Pune (PNQ) campuses to Udaipur for leadership summits and Annual Day hospitality.
                </p>
                <div className="mt-4 flex items-center gap-4 text-xs text-[#0B132B]/70 tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-[#C6A45C]" />
                    +91 294 242 8800
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-[#C6A45C]" />
                    concierge@theaureliaudaipur.com
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Concierge & Transfer Request Form */}
          <div className="lg:col-span-5">
            <div className="border border-[#E6E0D4] bg-white p-7">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C6A45C]">
                24-Hour Concierge Desk
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#0B132B]">
                Arrange Arrival Transfer
              </h2>
              <p className="mt-2 text-sm text-[#0B132B]/70">
                Coordinate airport pickup, private boat crossing, or heritage excursions ahead of check-in.
              </p>

              {submitted ? (
                <div className="mt-6 space-y-4 border border-[#C6A45C] bg-[#FAF8F4] p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#0B132B]">
                    <Check className="h-4 w-4 text-[#C6A45C]" />
                    <span>Arrival Request Logged</span>
                  </div>
                  <p className="text-sm text-[#0B132B]/80">
                    Thank you, <strong>{transferName}</strong>. Our Udaipur concierge has reserved{' '}
                    <strong>{arrivalMode}</strong> for{' '}
                    <span className="tabular-nums">{arrivalDate}</span> and sent details to{' '}
                    {transferEmail}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="border border-[#0B132B] px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#0B132B] cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleConciergeSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="loc-name" className="mb-1 block text-xs font-medium text-[#0B132B]">
                      Guest Name *
                    </label>
                    <input
                      id="loc-name"
                      type="text"
                      value={transferName}
                      onChange={(e) => setTransferName(e.target.value)}
                      placeholder="Full name"
                      className="w-full border border-[#E6E0D4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#0B132B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="loc-email" className="mb-1 block text-xs font-medium text-[#0B132B]">
                      Email Address *
                    </label>
                    <input
                      id="loc-email"
                      type="email"
                      value={transferEmail}
                      onChange={(e) => setTransferEmail(e.target.value)}
                      placeholder="guest@domain.com"
                      className="w-full border border-[#E6E0D4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#0B132B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="loc-mode" className="mb-1 block text-xs font-medium text-[#0B132B]">
                      Transfer Preference
                    </label>
                    <select
                      id="loc-mode"
                      value={arrivalMode}
                      onChange={(e) => setArrivalMode(e.target.value)}
                      className="w-full border border-[#E6E0D4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#0B132B]"
                    >
                      <option>Maharana Pratap Airport (UDR) Chauffeur</option>
                      <option>City Palace Private Lake Boat Crossing</option>
                      <option>Udaipur City Railway Station Transfer</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="loc-date" className="mb-1 block text-xs font-medium text-[#0B132B]">
                      Expected Arrival Date
                    </label>
                    <input
                      id="loc-date"
                      type="date"
                      value={arrivalDate}
                      min="2026-11-28"
                      onChange={(e) => setArrivalDate(e.target.value)}
                      className="w-full border border-[#E6E0D4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm tabular-nums text-[#0B132B]"
                    />
                  </div>
                  {error && <p className="text-xs text-red-700">{error}</p>}
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 bg-[#0B132B] px-5 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] transition-colors hover:bg-[#17244A] cursor-pointer"
                  >
                    <span>Confirm Transfer Request</span>
                    <ArrowRight className="h-4 w-4 text-[#C6A45C]" />
                  </button>
                </form>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-[#E6E0D4] pt-4 text-xs text-[#0B132B]/70">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#C6A45C]" />
                  Check-in 14:00 · Check-out 12:00
                </span>
                <button
                  type="button"
                  onClick={onOpenReserve}
                  className="font-semibold text-[#0B132B] underline decoration-[#C6A45C] underline-offset-4 cursor-pointer"
                >
                  Book a Suite
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
