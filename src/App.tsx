import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import { SUITES_DATA, SuiteItem } from './data/hotelData';
import {
  CustomerRecord,
  INITIAL_CUSTOMERS,
  PageId,
  SITE_PAGES_MANIFEST,
} from './data/customerData';
import { Navbar } from './components/Navbar';
import { HeroSection, SearchCriteria } from './components/HeroSection';
import { SuitesShowcase } from './components/SuitesShowcase';
import { SuiteDetailsModal } from './components/SuiteDetailsModal';
import { ReservationDrawer } from './components/ReservationDrawer';
import { ExperiencesAndGallery } from './components/ExperiencesAndGallery';
import { TestimonialsAndFooter } from './components/TestimonialsAndFooter';
import { CooltechRisePage } from './components/CooltechRisePage';
import { CustomerDashboard } from './components/CustomerDashboard';
import { LocationPage } from './components/LocationPage';
import { WebsiteStatusPage } from './components/WebsiteStatusPage';
import { UdaipurMapSection } from './components/UdaipurMapSection';

interface ToastState {
  id: number;
  message: string;
}

const STORAGE_KEY = 'aurelia_customer_ledger_v1';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [criteria, setCriteria] = useState<SearchCriteria>({
    checkIn: '2026-12-12',
    checkOut: '2026-12-15',
    adults: 2,
    children: 0,
    rooms: 1,
  });

  const [customers, setCustomers] = useState<CustomerRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_CUSTOMERS;
  });

  const [availabilityChecked, setAvailabilityChecked] = useState(false);
  const [detailsSuite, setDetailsSuite] = useState<SuiteItem | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedSuite, setSelectedSuite] = useState<SuiteItem>(SUITES_DATA[0]);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
    } catch {
      // Ignore storage quota errors
    }
  }, [customers]);

  const nights = useMemo(() => {
    const start = new Date(criteria.checkIn);
    const end = new Date(criteria.checkOut);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(1, diff);
  }, [criteria.checkIn, criteria.checkOut]);

  const showToast = useCallback((message: string) => {
    setToast({ id: Date.now(), message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleNavigatePage = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCheckAvailability = () => {
    setAvailabilityChecked(true);
    const totalGuests = criteria.adults + criteria.children;
    if (activePage !== 'home' && activePage !== 'suites') {
      setActivePage('suites');
    } else {
      const suitesSection = document.getElementById('suites');
      if (suitesSection) {
        suitesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    showToast(
      `Availability updated for ${nights} ${nights === 1 ? 'night' : 'nights'} · ${totalGuests} ${
        totalGuests === 1 ? 'guest' : 'guests'
      }.`
    );
  };

  const handleReserveSuite = (suite: SuiteItem) => {
    setSelectedSuite(suite);
    setDrawerOpen(true);
  };

  const handleOpenGeneralReserve = () => {
    setDrawerOpen(true);
  };

  const handleAddCustomer = (
    payload: Omit<CustomerRecord, 'id' | 'bookingRef' | 'updatedAt'>
  ) => {
    const refDigits = Math.floor(1000 + Math.random() * 9000);
    const newRecord: CustomerRecord = {
      ...payload,
      id: `cust-${Date.now()}`,
      bookingRef: `AUR-2026-${refDigits}`,
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setCustomers((prev) => [newRecord, ...prev]);
  };

  const handleUpdateCustomer = (id: string, updates: Partial<CustomerRecord>) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, ...updates, updatedAt: new Date().toISOString().split('T')[0] }
          : c
      )
    );
  };

  const handleDeleteCustomer = (id: string) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
  };

  const handleSyncBookingToDashboard = (booking: {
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
  }) => {
    const newRecord: CustomerRecord = {
      id: `cust-${Date.now()}`,
      bookingRef: booking.referenceId,
      fullName: booking.fullName,
      email: booking.email,
      phone: booking.phone,
      city: 'Direct Booking',
      suiteName: booking.suiteName,
      checkIn: booking.checkIn,
      checkOut: booking.checkOut,
      guestsCount: booking.guestsCount,
      totalInr: booking.totalInr,
      status: 'Confirmed',
      tier: 'Direct Guest',
      specialRequests: booking.specialRequests,
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setCustomers((prev) => [newRecord, ...prev]);
  };

  const totalGuests = criteria.adults + criteria.children;

  return (
    <div className="min-h-screen bg-[#FAF8F4] pb-16 text-[#0B132B] md:pb-0">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm no-print">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
        onOpenReserve={handleOpenGeneralReserve}
      />

      {/* Compact 8-Page Index Strip on dedicated sub-pages */}
      {activePage !== 'home' && (
        <div className="border-b border-[#E6E0D4] bg-[#F3EFE6]/80">
          <div className="mx-auto flex max-w-[1360px] items-center gap-2 overflow-x-auto px-6 py-2.5 lg:px-10">
            {SITE_PAGES_MANIFEST.map((page) => {
              const current = activePage === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => handleNavigatePage(page.id)}
                  className={`px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    current
                      ? 'bg-[#0B132B] text-[#FAF8F4]'
                      : 'text-[#0B132B]/70 hover:bg-white hover:text-[#0B132B]'
                  }`}
                >
                  <span className={`mr-1.5 tabular-nums ${current ? 'text-[#C6A45C]' : 'text-[#8C6D2E]'}`}>
                    {page.numberLabel}
                  </span>
                  {page.title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <main>
        {activePage === 'home' && (
          <>
            <HeroSection
              criteria={criteria}
              nights={nights}
              onUpdateCriteria={setCriteria}
              onCheckAvailability={handleCheckAvailability}
            />

            <SuitesShowcase
              suites={SUITES_DATA}
              totalGuests={totalGuests}
              roomsRequested={criteria.rooms}
              availabilityChecked={availabilityChecked}
              nights={nights}
              onSelectSuiteDetails={(suite) => setDetailsSuite(suite)}
              onReserveSuite={handleReserveSuite}
              onResetGuestFilter={() => {
                setAvailabilityChecked(false);
                showToast('Showing all palace rooms, suites, and private villas.');
              }}
            />

            <ExperiencesAndGallery onReserveExperience={handleOpenGeneralReserve} />

            <UdaipurMapSection compact />

            <TestimonialsAndFooter
              onNotify={showToast}
              onOpenReserve={handleOpenGeneralReserve}
              onNavigatePage={handleNavigatePage}
              showTestimonials
            />
          </>
        )}

        {activePage === 'suites' && (
          <>
            <SuitesShowcase
              suites={SUITES_DATA}
              totalGuests={totalGuests}
              roomsRequested={criteria.rooms}
              availabilityChecked={availabilityChecked}
              nights={nights}
              onSelectSuiteDetails={(suite) => setDetailsSuite(suite)}
              onReserveSuite={handleReserveSuite}
              onResetGuestFilter={() => {
                setAvailabilityChecked(false);
                showToast('Showing all palace rooms, suites, and private villas.');
              }}
            />
            <TestimonialsAndFooter
              onNotify={showToast}
              onOpenReserve={handleOpenGeneralReserve}
              onNavigatePage={handleNavigatePage}
              showTestimonials={false}
            />
          </>
        )}

        {activePage === 'experiences' && (
          <>
            <ExperiencesAndGallery
              onReserveExperience={handleOpenGeneralReserve}
              showExperiences
              showGallery={false}
            />
            <TestimonialsAndFooter
              onNotify={showToast}
              onOpenReserve={handleOpenGeneralReserve}
              onNavigatePage={handleNavigatePage}
              showTestimonials
            />
          </>
        )}

        {activePage === 'gallery' && (
          <>
            <ExperiencesAndGallery
              onReserveExperience={handleOpenGeneralReserve}
              showExperiences={false}
              showGallery
            />
            <TestimonialsAndFooter
              onNotify={showToast}
              onOpenReserve={handleOpenGeneralReserve}
              onNavigatePage={handleNavigatePage}
              showTestimonials={false}
            />
          </>
        )}

        {activePage === 'company' && (
          <>
            <CooltechRisePage
              onBackToHotel={() => handleNavigatePage('home')}
              onNotify={showToast}
            />
            <TestimonialsAndFooter
              onNotify={showToast}
              onOpenReserve={handleOpenGeneralReserve}
              onNavigatePage={handleNavigatePage}
              showTestimonials={false}
            />
          </>
        )}

        {activePage === 'dashboard' && (
          <CustomerDashboard
            customers={customers}
            onAddCustomer={handleAddCustomer}
            onUpdateCustomer={handleUpdateCustomer}
            onDeleteCustomer={handleDeleteCustomer}
            onNavigatePage={handleNavigatePage}
            onNotify={showToast}
          />
        )}

        {activePage === 'location' && (
          <>
            <LocationPage
              onNotify={showToast}
              onOpenReserve={handleOpenGeneralReserve}
            />
            <TestimonialsAndFooter
              onNotify={showToast}
              onOpenReserve={handleOpenGeneralReserve}
              onNavigatePage={handleNavigatePage}
              showTestimonials={false}
            />
          </>
        )}

        {activePage === 'status' && (
          <>
            <WebsiteStatusPage
              totalCustomers={customers.length}
              onNavigatePage={handleNavigatePage}
            />
            <TestimonialsAndFooter
              onNotify={showToast}
              onOpenReserve={handleOpenGeneralReserve}
              onNavigatePage={handleNavigatePage}
              showTestimonials={false}
            />
          </>
        )}
      </main>

      <SuiteDetailsModal
        suite={detailsSuite}
        onClose={() => setDetailsSuite(null)}
        onReserve={handleReserveSuite}
      />

      <ReservationDrawer
        isOpen={drawerOpen}
        suite={selectedSuite}
        allSuites={SUITES_DATA}
        criteria={criteria}
        onUpdateCriteria={setCriteria}
        onSelectSuite={setSelectedSuite}
        onClose={() => setDrawerOpen(false)}
        onNotify={showToast}
        onBookingConfirmed={handleSyncBookingToDashboard}
      />

      {/* Editorial Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-20 right-4 z-50 flex max-w-sm items-center gap-3 border border-[#C6A45C]/60 bg-[#0B132B] px-4 py-3.5 text-sm text-[#FAF8F4] shadow-xl md:bottom-6 md:right-6"
        >
          <Check className="h-4 w-4 shrink-0 text-[#C6A45C]" />
          <span className="flex-1 leading-snug">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-[#FAF8F4]/60 hover:text-[#FAF8F4] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Thumb-Friendly Mobile Sticky Reserve Bar */}
      {!drawerOpen && !detailsSuite && (
        <div className="no-print fixed inset-x-0 bottom-0 z-30 flex h-14 items-center justify-between border-t border-[#E6E0D4] bg-[#FAF8F4]/95 px-4 backdrop-blur-md md:hidden">
          <div>
            <p className="text-[10px] font-semibold tracking-wider uppercase text-[#8C6D2E]">
              Direct Palace Rate
            </p>
            <p className="text-sm font-semibold tabular-nums text-[#0B132B]">
              From ₹24,500 <span className="text-xs font-normal text-[#0B132B]/65">/ night</span>
            </p>
          </div>
          <button
            type="button"
            onClick={handleOpenGeneralReserve}
            className="min-h-[40px] bg-[#0B132B] px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] transition-colors hover:bg-[#17244A] cursor-pointer"
          >
            Reserve Now
          </button>
        </div>
      )}
    </div>
  );
}
