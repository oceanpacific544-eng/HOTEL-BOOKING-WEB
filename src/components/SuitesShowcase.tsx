import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Maximize2, Users, Eye } from 'lucide-react';
import { RoomCategory, SuiteItem, formatInr } from '../data/hotelData';
import { SuiteBlueprintVisual } from './ArchitecturalVisuals';

type FilterTab = 'All' | RoomCategory;
type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface SuitesShowcaseProps {
  suites: SuiteItem[];
  totalGuests: number;
  roomsRequested: number;
  availabilityChecked: boolean;
  nights: number;
  onSelectSuiteDetails: (suite: SuiteItem) => void;
  onReserveSuite: (suite: SuiteItem) => void;
  onResetGuestFilter: () => void;
}

export const SuitesShowcase: React.FC<SuitesShowcaseProps> = ({
  suites,
  totalGuests,
  roomsRequested,
  availabilityChecked,
  nights,
  onSelectSuiteDetails,
  onReserveSuite,
  onResetGuestFilter,
}) => {
  const [activeCategory, setActiveCategory] = useState<FilterTab>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // Calculate effective guests per room so multi-room bookings match smaller rooms appropriately
  const guestsPerRoom = Math.ceil(totalGuests / Math.max(1, roomsRequested));

  const filteredSuites = useMemo(() => {
    const byCategory =
      activeCategory === 'All'
        ? suites
        : suites.filter((item) => item.category === activeCategory);

    const byCapacity = availabilityChecked
      ? byCategory.filter((item) => item.maxOccupancy >= guestsPerRoom)
      : byCategory;

    const sorted = [...byCapacity].sort((a, b) => {
      if (sortBy === 'price-asc') return a.nightlyRateInr - b.nightlyRateInr;
      if (sortBy === 'price-desc') return b.nightlyRateInr - a.nightlyRateInr;
      return a.featuredRank - b.featuredRank;
    });

    return sorted;
  }, [suites, activeCategory, availabilityChecked, guestsPerRoom, sortBy]);

  const filterTabs: { id: FilterTab; label: string }[] = [
    { id: 'All', label: 'All Suites' },
    { id: 'Rooms', label: 'Rooms' },
    { id: 'Suites', label: 'Suites' },
    { id: 'Villas', label: 'Villas' },
  ];

  return (
    <section id="suites" className="mx-auto max-w-[1360px] px-6 py-20 lg:px-10 lg:py-28">
      {/* Editorial Section Header */}
      <div className="flex flex-col gap-6 border-b border-[#E6E0D4] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C6A45C]">
            Accommodations
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.5vw,3.15rem)] font-medium leading-[1.08] text-[#0B132B] text-balance">
            Suites &amp; Private Villas
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#0B132B]/70">
            Every residence is finished in hand-dressed sandstone, lime plaster, and solid Burma teak, with complimentary breakfast and direct-stay privileges.
          </p>
        </div>

        {/* Category Filter Tabs & Sort Control */}
        <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
          <div
            role="tablist"
            aria-label="Filter accommodations by category"
            className="inline-flex items-center border border-[#E6E0D4] bg-[#F3EFE6]/70 p-1"
          >
            {filterTabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0B132B] text-[#FAF8F4]'
                      : 'text-[#0B132B]/70 hover:text-[#0B132B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative inline-flex items-center border border-[#E6E0D4] bg-white px-3 py-2">
            <ArrowUpDown className="mr-2 h-3.5 w-3.5 text-[#C6A45C]" />
            <label htmlFor="suite-sort" className="sr-only">
              Sort suites
            </label>
            <select
              id="suite-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-transparent pr-2 text-xs font-semibold tracking-wider uppercase text-[#0B132B] focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Clear Stay Policies Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-[#E6E0D4] bg-white px-5 py-3 text-xs text-[#0B132B]/75">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-semibold text-[#0B132B]">Transparent Booking Terms:</span>
          <span>Free cancellation up to 48 hours before check-in</span>
          <span aria-hidden="true">·</span>
          <span>Check-in 14:00 / Check-out 12:00</span>
          <span aria-hidden="true">·</span>
          <span>Reserve now, pay at hotel check-in</span>
        </div>
        <span className="font-medium tabular-nums text-[#8C6D2E]">
          Showing rates for {nights} {nights === 1 ? 'night' : 'nights'} · {roomsRequested}{' '}
          {roomsRequested === 1 ? 'room' : 'rooms'}
        </span>
      </div>

      {/* Availability Filter Summary */}
      {availabilityChecked && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-[#C6A45C]/60 bg-[#F3EFE6]/60 px-5 py-3 text-sm text-[#0B132B]">
          <span>
            Showing <strong className="font-semibold tabular-nums">{filteredSuites.length}</strong>{' '}
            {filteredSuites.length === 1 ? 'residence' : 'residences'} suited for{' '}
            <span className="tabular-nums font-medium">
              {totalGuests} {totalGuests === 1 ? 'guest' : 'guests'}
            </span>{' '}
            across <span className="tabular-nums font-medium">{roomsRequested}</span>{' '}
            {roomsRequested === 1 ? 'room' : 'rooms'} ({nights} {nights === 1 ? 'night' : 'nights'}).
          </span>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              onResetGuestFilter();
            }}
            className="text-xs font-semibold tracking-wider uppercase text-[#0B132B] underline decoration-[#C6A45C] underline-offset-4 hover:text-[#C6A45C] cursor-pointer"
          >
            Reset Availability Filter
          </button>
        </div>
      )}

      {/* Suites Grid */}
      {filteredSuites.length === 0 ? (
        <div className="mt-12 border border-[#E6E0D4] bg-white p-12 text-center">
          <p className="font-display text-2xl font-medium text-[#0B132B]">
            No single suite matches {guestsPerRoom} guests per room in this category.
          </p>
          <p className="mt-2 text-sm text-[#0B132B]/70">
            Consider increasing the number of rooms in the availability bar or viewing all residences.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              onResetGuestFilter();
            }}
            className="mt-6 bg-[#0B132B] px-6 py-3 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] cursor-pointer"
          >
            View All Suites
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filteredSuites.map((suite) => {
            const showPhoto = Boolean(suite.image) && !brokenImages[suite.id];
            const estimatedTotalInclGst = Math.round(
              suite.nightlyRateInr * nights * roomsRequested * 1.18
            );

            return (
              <article
                key={suite.id}
                className="group flex flex-col border border-[#E6E0D4] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6A45C]/70 hover:shadow-[0_14px_34px_rgba(11,19,43,0.06)]"
              >
                {/* Aspect 4:3 Visual Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E6E0D4] bg-[#0B132B]">
                  {showPhoto ? (
                    <img
                      src={suite.image}
                      alt={suite.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [suite.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <SuiteBlueprintVisual
                      title={`${suite.name} · ${suite.sizeSqFt.toLocaleString('en-IN')} sq. ft.`}
                      subtitle={suite.wing}
                    />
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  {/* Unboxed quiet metadata line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#0B132B]/60">
                    <span className="font-medium uppercase tracking-wider text-[#C6A45C]">
                      {suite.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{suite.wing}</span>
                    {availabilityChecked && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#0B132B]/75">
                          {suite.availableUnits} available
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-medium text-[#0B132B]">
                    {suite.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#0B132B]/72">
                    {suite.shortDescription}
                  </p>

                  {/* Key Specs */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#E6E0D4] py-3 text-xs text-[#0B132B]/75">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Maximize2 className="h-3.5 w-3.5 text-[#C6A45C]" />
                      {suite.sizeSqFt.toLocaleString('en-IN')} sq. ft.
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Users className="h-3.5 w-3.5 text-[#C6A45C]" />
                      Up to {suite.maxOccupancy} Guests
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Eye className="h-3.5 w-3.5 text-[#C6A45C]" />
                      {suite.bedConfig}
                    </span>
                  </div>

                  {/* Inclusions as clean inline text */}
                  <p className="mt-3.5 text-xs leading-relaxed text-[#0B132B]/65">
                    {suite.inclusions.join(' · ')}
                  </p>

                  {/* Pricing & Actions Footer */}
                  <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#0B132B]/55">
                        Nightly Tariff
                      </p>
                      <p className="mt-0.5 text-xl font-semibold tabular-nums text-[#0B132B]">
                        {formatInr(suite.nightlyRateInr)}
                        <span className="text-xs font-normal text-[#0B132B]/60"> / night</span>
                      </p>
                      <p className="mt-0.5 text-[11px] tabular-nums text-[#8C6D2E]">
                        {nights}N Est. incl. GST: {formatInr(estimatedTotalInclGst)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectSuiteDetails(suite)}
                        className="border border-[#E6E0D4] px-3.5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#0B132B] transition-colors hover:border-[#0B132B] whitespace-nowrap cursor-pointer"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onReserveSuite(suite)}
                        className="bg-[#0B132B] px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] transition-colors hover:bg-[#17244A] whitespace-nowrap cursor-pointer"
                      >
                        Reserve
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
