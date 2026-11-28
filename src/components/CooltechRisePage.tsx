import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Building2,
  Calendar,
  Check,
  FileBadge2,
  MapPin,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { COOLTECH_PROFILE, DivisionType } from '../data/companyData';
import { COOLTECH_CAMPUS_IMAGE } from '../data/hotelData';

interface CooltechRisePageProps {
  onBackToHotel: () => void;
  onNotify: (message: string) => void;
}

type PatentFilter = 'All' | DivisionType;
type EventFilter = 'All' | 'Annual Flagship' | 'Arts & Heritage' | 'Community';

export const CooltechRisePage: React.FC<CooltechRisePageProps> = ({
  onBackToHotel,
  onNotify,
}) => {
  const [patentFilter, setPatentFilter] = useState<PatentFilter>('All');
  const [eventFilter, setEventFilter] = useState<EventFilter>('All');
  const [rsvpEventIds, setRsvpEventIds] = useState<Record<string, boolean>>({});
  const [annualDayConfirmed, setAnnualDayConfirmed] = useState(false);

  const filteredPatents = useMemo(() => {
    if (patentFilter === 'All') return COOLTECH_PROFILE.patents;
    return COOLTECH_PROFILE.patents.filter((p) => p.division === patentFilter);
  }, [patentFilter]);

  const filteredEvents = useMemo(() => {
    if (eventFilter === 'All') return COOLTECH_PROFILE.culturalEvents;
    return COOLTECH_PROFILE.culturalEvents.filter((ev) => ev.category === eventFilter);
  }, [eventFilter]);

  const toggleEventRsvp = (id: string, title: string) => {
    setRsvpEventIds((prev) => {
      const nextState = !prev[id];
      onNotify(
        nextState
          ? `Registered interest for ${title}.`
          : `Removed RSVP for ${title}.`
      );
      return { ...prev, [id]: nextState };
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#0B132B]">
      {/* Editorial Breadcrumb / Return Strip */}
      <div className="border-b border-[#E6E0D4] bg-[#F3EFE6]/70">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-6 py-3.5 lg:px-10">
          <button
            type="button"
            onClick={onBackToHotel}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#0B132B] transition-colors hover:text-[#8C6D2E] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#C6A45C]" />
            <span>Back to The Aurelia</span>
          </button>
          <p className="text-xs text-[#0B132B]/65">
            Page 05 · Corporate Dossier · {COOLTECH_PROFILE.name} · Established {COOLTECH_PROFILE.founded}
          </p>
        </div>
      </div>

      {/* Company Hero & Overall Score */}
      <section className="border-b border-[#E6E0D4] bg-[#0B132B] text-[#FAF8F4]">
        <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="mb-10 overflow-hidden border border-[#FAF8F4]/15">
            <img
              src={COOLTECH_CAMPUS_IMAGE}
              alt="Cooltech Rise Bengaluru headquarters campus and research courtyard"
              referrerPolicy="no-referrer"
              className="aspect-[21/7] w-full object-cover"
            />
          </div>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C6A45C]">
                Corporate Profile &amp; Engineering Ledger
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.5rem,4.5vw,4.25rem)] font-medium leading-[1.05] text-[#FAF8F4] text-balance">
                {COOLTECH_PROFILE.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FAF8F4]/80 sm:text-lg">
                {COOLTECH_PROFILE.tagline}
              </p>

              {/* Location & Campus Summary */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#FAF8F4]/15 pt-6 sm:grid-cols-2">
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#C6A45C]">
                    <MapPin className="h-3.5 w-3.5" />
                    Primary Location
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#FAF8F4]">
                    {COOLTECH_PROFILE.headquarters.city}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#FAF8F4]/70">
                    {COOLTECH_PROFILE.headquarters.address}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#C6A45C]">
                    <Building2 className="h-3.5 w-3.5" />
                    Secondary R&amp;D Campus
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#FAF8F4]">
                    Pune Engineering Annex
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#FAF8F4]/70">
                    {COOLTECH_PROFILE.headquarters.secondaryCampus} ·{' '}
                    <span className="tabular-nums">{COOLTECH_PROFILE.headquarters.coordinates}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Overall Score Card */}
            <div className="border border-[#C6A45C]/45 bg-[#121D3D] p-7 lg:col-span-5">
              <div className="flex items-start justify-between gap-4 border-b border-[#FAF8F4]/15 pb-5">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C6A45C]">
                    Overall Score
                  </p>
                  <p className="mt-1 text-xs text-[#FAF8F4]/65">
                    {COOLTECH_PROFILE.overallScore.auditCycle} ·{' '}
                    {COOLTECH_PROFILE.overallScore.ratingLabel}
                  </p>
                </div>
                <TrendingUp className="h-5 w-5 text-[#C6A45C]" />
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-6xl font-medium tabular-nums text-[#FAF8F4]">
                  {COOLTECH_PROFILE.overallScore.composite.toFixed(1)}
                </span>
                <span className="text-lg tabular-nums text-[#FAF8F4]/55">
                  / {COOLTECH_PROFILE.overallScore.outOf}
                </span>
              </div>

              <div className="mt-6 space-y-3.5">
                {COOLTECH_PROFILE.overallScore.pillars.map((item) => (
                  <div key={item.pillar} className="border-t border-[#FAF8F4]/10 pt-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#FAF8F4]/90">{item.pillar}</span>
                      <span className="font-semibold tabular-nums text-[#C6A45C]">
                        {item.score.toFixed(1)} / {item.maxScore}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#FAF8F4]/60">{item.benchmarkNote}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Types / Divisions */}
      <section className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="flex flex-col gap-3 border-b border-[#E6E0D4] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C6A45C]">
              Practice Architecture
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-medium text-[#0B132B] sm:text-4xl">
              Company Types &amp; Core Divisions
            </h2>
          </div>
          <p className="text-sm text-[#0B132B]/70 tabular-nums">
            480 Engineers · 245 Active Industrial Deployments
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {COOLTECH_PROFILE.divisions.map((div) => (
            <article
              key={div.id}
              className="flex flex-col justify-between border border-[#E6E0D4] bg-white p-6 transition-colors hover:border-[#C6A45C]"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold tracking-wider uppercase text-[#C6A45C]">
                    {div.indexLabel}. Practice
                  </span>
                  <span className="tabular-nums text-[#0B132B]/60">
                    {div.headcount} Specialists
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#0B132B]">
                  {div.type}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0B132B]/75">
                  {div.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E6E0D4] pt-3.5 text-xs">
                <p className="text-[#0B132B]/55">Flagship System</p>
                <div className="mt-1 flex items-center justify-between font-medium text-[#0B132B]">
                  <span>{div.flagshipOffering}</span>
                  <span className="tabular-nums text-[#8C6D2E]">
                    {div.activeDeployments} Sites
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Annual Day Feature Banner */}
      <section className="border-y border-[#E6E0D4] bg-[#F3EFE6]/70 py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 border border-[#E6E0D4] bg-white p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#C6A45C]">
                <Calendar className="h-3.5 w-3.5" />
                Annual Day Celebration
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#0B132B] sm:text-4xl">
                {COOLTECH_PROFILE.annualDay.edition}
              </h2>
              <p className="mt-2 text-sm font-medium text-[#0B132B]/75">
                Theme: “{COOLTECH_PROFILE.annualDay.theme}”
              </p>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#0B132B]/80">
                <span className="tabular-nums font-semibold text-[#0B132B]">
                  {COOLTECH_PROFILE.annualDay.date}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{COOLTECH_PROFILE.annualDay.time}</span>
                <span aria-hidden="true">·</span>
                <span>{COOLTECH_PROFILE.annualDay.venue}</span>
              </div>
            </div>

            <div className="border-t border-[#E6E0D4] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0B132B]/65">
                Programme Schedule
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#0B132B]/80">
                {COOLTECH_PROFILE.annualDay.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A45C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  const next = !annualDayConfirmed;
                  setAnnualDayConfirmed(next);
                  onNotify(
                    next
                      ? 'Annual Day pass reserved for 18 December 2026.'
                      : 'Annual Day pass reservation withdrawn.'
                  );
                }}
                className={`mt-6 w-full px-5 py-3 text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
                  annualDayConfirmed
                    ? 'border border-[#0B132B] bg-[#FAF8F4] text-[#0B132B]'
                    : 'bg-[#0B132B] text-[#FAF8F4] hover:bg-[#17244A]'
                }`}
              >
                {annualDayConfirmed ? 'Annual Day Pass Reserved ✓' : 'Confirm Annual Day Attendance'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Patents & Rewards Two-Section Grid */}
      <section className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Patents Ledger (7 cols) */}
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-4 border-b border-[#E6E0D4] pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-medium tracking-[0.2em] uppercase text-[#C6A45C]">
                  <FileBadge2 className="h-3.5 w-3.5" />
                  Intellectual Property
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-medium text-[#0B132B]">
                  Registered Patents
                </h2>
              </div>

              <div className="flex flex-wrap gap-1 border border-[#E6E0D4] bg-[#F3EFE6]/70 p-1">
                {(['All', 'Thermal Systems', 'Edge Telemetry', 'Precision Automation'] as PatentFilter[]).map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setPatentFilter(tab)}
                      className={`px-2.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap ${
                        patentFilter === tab
                          ? 'bg-[#0B132B] text-[#FAF8F4]'
                          : 'text-[#0B132B]/70 hover:text-[#0B132B]'
                      }`}
                    >
                      {tab === 'All' ? 'All' : tab.split(' ')[0]}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {filteredPatents.map((patent) => (
                <article
                  key={patent.id}
                  className="border border-[#E6E0D4] bg-white p-5 transition-colors hover:border-[#C6A45C]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#0B132B]/65">
                    <span className="font-semibold tabular-nums tracking-wider text-[#0B132B]">
                      {patent.patentNumber}
                    </span>
                    <span>
                      {patent.division} · {patent.jurisdiction} ·{' '}
                      <strong className="font-semibold text-[#8C6D2E]">{patent.status}</strong> (
                      <span className="tabular-nums">{patent.filingYear}</span>)
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-medium text-[#0B132B]">
                    {patent.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0B132B]/75">
                    {patent.abstract}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Rewards & Honors (5 cols) */}
          <div className="lg:col-span-5">
            <div className="border-b border-[#E6E0D4] pb-6">
              <p className="flex items-center gap-1.5 text-xs font-medium tracking-[0.2em] uppercase text-[#C6A45C]">
                <Award className="h-3.5 w-3.5" />
                Recognition
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#0B132B]">
                Rewards &amp; Distinctions
              </h2>
            </div>

            <div className="mt-6 divide-y divide-[#E6E0D4] border border-[#E6E0D4] bg-white">
              {COOLTECH_PROFILE.rewards.map((reward) => (
                <div key={reward.id} className="p-5">
                  <div className="flex items-center justify-between text-xs text-[#0B132B]/60">
                    <span className="font-semibold uppercase tracking-wider text-[#C6A45C]">
                      {reward.category}
                    </span>
                    <span className="tabular-nums font-medium text-[#0B132B]">{reward.year}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-medium text-[#0B132B]">
                    {reward.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#0B132B]/70">
                    {reward.issuingBody} · Recipient: {reward.recipientUnit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Events Calendar */}
      <section className="border-t border-[#E6E0D4] bg-[#F3EFE6]/55 py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          <div className="flex flex-col gap-4 border-b border-[#E6E0D4] pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-medium tracking-[0.2em] uppercase text-[#C6A45C]">
                <Sparkles className="h-3.5 w-3.5" />
                Campus Life
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#0B132B] sm:text-4xl">
                Cultural Events &amp; Gatherings
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1 border border-[#E6E0D4] bg-white p-1">
              {(['All', 'Annual Flagship', 'Arts & Heritage', 'Community'] as EventFilter[]).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setEventFilter(tab)}
                    className={`px-3 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap ${
                      eventFilter === tab
                        ? 'bg-[#0B132B] text-[#FAF8F4]'
                        : 'text-[#0B132B]/70 hover:text-[#0B132B]'
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredEvents.map((ev) => {
              const isJoined = Boolean(rsvpEventIds[ev.id]);
              return (
                <article
                  key={ev.id}
                  className="flex flex-col justify-between border border-[#E6E0D4] bg-white p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#0B132B]/65">
                      <span className="font-semibold uppercase tracking-wider text-[#C6A45C]">
                        {ev.category}
                      </span>
                      <span className="tabular-nums font-medium text-[#0B132B]">{ev.dateLabel}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-medium text-[#0B132B]">
                      {ev.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#0B132B]/75">
                      {ev.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E0D4] pt-4 text-xs">
                    <span className="text-[#0B132B]/65">
                      {ev.venue} · {ev.attendance}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleEventRsvp(ev.id, ev.title)}
                      className={`px-4 py-2 font-semibold tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap ${
                        isJoined
                          ? 'border border-[#0B132B] bg-[#FAF8F4] text-[#0B132B]'
                          : 'bg-[#0B132B] text-[#FAF8F4] hover:bg-[#17244A]'
                      }`}
                    >
                      {isJoined ? 'Registered ✓' : 'RSVP Interest'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
