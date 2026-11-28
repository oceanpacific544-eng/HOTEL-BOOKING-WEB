import React, { useMemo, useState } from 'react';
import {
  Users,
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  X,
  CheckCircle2,
  Clock,
  LogIn,
  LogOut,
  RefreshCw,
  ArrowUpRight,
} from 'lucide-react';
import {
  CustomerRecord,
  CustomerStatus,
  CustomerTier,
  PageId,
} from '../data/customerData';
import { SUITES_DATA, formatInr } from '../data/hotelData';

interface CustomerDashboardProps {
  customers: CustomerRecord[];
  onAddCustomer: (customer: Omit<CustomerRecord, 'id' | 'bookingRef' | 'updatedAt'>) => void;
  onUpdateCustomer: (id: string, updates: Partial<CustomerRecord>) => void;
  onDeleteCustomer: (id: string) => void;
  onNavigatePage: (page: PageId) => void;
  onNotify: (message: string) => void;
}

type StatusFilter = 'All' | CustomerStatus;

interface CustomerFormState {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  suiteName: string;
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  totalInr: number;
  status: CustomerStatus;
  tier: CustomerTier;
  specialRequests: string;
}

const EMPTY_FORM: CustomerFormState = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  suiteName: SUITES_DATA[0].name,
  checkIn: '2026-12-12',
  checkOut: '2026-12-15',
  guestsCount: 2,
  totalInr: 86730,
  status: 'Confirmed',
  tier: 'Direct Guest',
  specialRequests: '',
};

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  customers,
  onAddCustomer,
  onUpdateCustomer,
  onDeleteCustomer,
  onNavigatePage,
  onNotify,
}) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [tierFilter, setTierFilter] = useState<'All' | CustomerTier>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [editingCustomer, setEditingCustomer] = useState<CustomerRecord | null>(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [viewingCustomer, setViewingCustomer] = useState<CustomerRecord | null>(null);
  const [formState, setFormState] = useState<CustomerFormState>(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CustomerFormState, string>>>({});

  const metrics = useMemo(() => {
    const total = customers.length;
    const activeCount = customers.filter(
      (c) => c.status === 'Confirmed' || c.status === 'Checked-In'
    ).length;
    const totalRevenue = customers.reduce((sum, c) => sum + c.totalInr, 0);
    const corporateAndMembers = customers.filter(
      (c) => c.tier === 'Corporate (Cooltech Rise)' || c.tier === 'Palace Member'
    ).length;
    return { total, activeCount, totalRevenue, corporateAndMembers };
  }, [customers]);

  const filteredCustomers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return customers.filter((c) => {
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
      const matchesTier = tierFilter === 'All' || c.tier === tierFilter;
      const matchesQuery =
        !q ||
        c.fullName.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.bookingRef.toLowerCase().includes(q) ||
        c.suiteName.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q);
      return matchesStatus && matchesTier && matchesQuery;
    });
  }, [customers, statusFilter, tierFilter, searchQuery]);

  const statusCounts = useMemo(() => {
    return {
      All: customers.length,
      Confirmed: customers.filter((c) => c.status === 'Confirmed').length,
      'Checked-In': customers.filter((c) => c.status === 'Checked-In').length,
      Pending: customers.filter((c) => c.status === 'Pending').length,
      'Checked-Out': customers.filter((c) => c.status === 'Checked-Out').length,
    };
  }, [customers]);

  const handleOpenAddModal = () => {
    setEditingCustomer(null);
    setFormState(EMPTY_FORM);
    setFormErrors({});
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (customer: CustomerRecord) => {
    setEditingCustomer(customer);
    setFormState({
      fullName: customer.fullName,
      email: customer.email,
      phone: customer.phone,
      city: customer.city,
      suiteName: customer.suiteName,
      checkIn: customer.checkIn,
      checkOut: customer.checkOut,
      guestsCount: customer.guestsCount,
      totalInr: customer.totalInr,
      status: customer.status,
      tier: customer.tier,
      specialRequests: customer.specialRequests,
    });
    setFormErrors({});
    setIsFormModalOpen(true);
  };

  const handleRefreshLedger = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      onNotify('Customer ledger refreshed.');
    }, 320);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Partial<Record<keyof CustomerFormState, string>> = {};
    if (!formState.fullName.trim() || formState.fullName.trim().length < 2) {
      errs.fullName = 'Customer name is required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      errs.email = 'Enter a valid email address.';
    }
    if (formState.phone.replace(/\D/g, '').length < 10) {
      errs.phone = 'Enter at least 10 phone digits.';
    }
    if (new Date(formState.checkOut) <= new Date(formState.checkIn)) {
      errs.checkOut = 'Check-out must be after check-in.';
    }

    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    if (editingCustomer) {
      onUpdateCustomer(editingCustomer.id, {
        ...formState,
        fullName: formState.fullName.trim(),
        email: formState.email.trim(),
        phone: formState.phone.trim(),
        city: formState.city.trim() || 'India',
        specialRequests: formState.specialRequests.trim(),
      });
      onNotify(`Updated customer record for ${formState.fullName.trim()}.`);
    } else {
      onAddCustomer({
        ...formState,
        fullName: formState.fullName.trim(),
        email: formState.email.trim(),
        phone: formState.phone.trim(),
        city: formState.city.trim() || 'India',
        specialRequests: formState.specialRequests.trim(),
      });
      onNotify(`Added ${formState.fullName.trim()} to the customer ledger.`);
    }

    setIsFormModalOpen(false);
  };

  const renderStatusLabel = (status: CustomerStatus) => {
    switch (status) {
      case 'Confirmed':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            Confirmed
          </span>
        );
      case 'Checked-In':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B]">
            <LogIn className="h-3.5 w-3.5 shrink-0 text-[#C6A45C]" />
            Checked-In
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            Pending
          </span>
        );
      case 'Checked-Out':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B132B]/55">
            <LogOut className="h-3.5 w-3.5 shrink-0" />
            Checked-Out
          </span>
        );
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAF8F4] text-[#0B132B]">
      <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row">
        {/* Sidebar Navigation (260px) */}
        <aside className="w-full shrink-0 border-b border-[#E6E0D4] bg-[#F3EFE6]/60 p-6 lg:w-[260px] lg:border-b-0 lg:border-r">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C6A45C]">
            Operations Console
          </p>
          <h2 className="mt-1 font-display text-2xl font-medium text-[#0B132B]">
            Guest &amp; Customer Ledger
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#0B132B]/65">
            Manage guest details, Cooltech Rise corporate stays, and live reservations.
          </p>

          <nav aria-label="Customer Ledger Views" className="mt-6 space-y-1">
            {(['All', 'Confirmed', 'Checked-In', 'Pending', 'Checked-Out'] as StatusFilter[]).map(
              (status) => {
                const active = statusFilter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`flex w-full items-center justify-between px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0B132B] text-[#FAF8F4]'
                        : 'text-[#0B132B]/75 hover:bg-white hover:text-[#0B132B]'
                    }`}
                  >
                    <span>{status === 'All' ? 'All Customers' : status}</span>
                    <span className="tabular-nums opacity-75">{statusCounts[status]}</span>
                  </button>
                );
              }
            )}
          </nav>

          <div className="mt-8 border-t border-[#E6E0D4] pt-6 space-y-2.5">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0B132B]/55">
              Connected Views
            </p>
            <button
              type="button"
              onClick={() => onNavigatePage('status')}
              className="flex w-full items-center justify-between border border-[#E6E0D4] bg-white px-3 py-2.5 text-xs font-medium text-[#0B132B] transition-colors hover:border-[#0B132B] cursor-pointer"
            >
              <span>Website Status &amp; Audit</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A45C]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('company')}
              className="flex w-full items-center justify-between border border-[#E6E0D4] bg-white px-3 py-2.5 text-xs font-medium text-[#0B132B] transition-colors hover:border-[#0B132B] cursor-pointer"
            >
              <span>Cooltech Rise Dossier</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A45C]" />
            </button>
          </div>
        </aside>

        {/* Main Workspace Canvas */}
        <div className="min-w-0 flex-1 p-6 lg:p-10">
          {/* Top Breadcrumb & Primary Action Header */}
          <div className="flex flex-col gap-4 border-b border-[#E6E0D4] pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs text-[#0B132B]/60">
                Operations <span aria-hidden="true">/</span> Customer Directory{' '}
                <span aria-hidden="true">/</span>{' '}
                <span className="font-medium text-[#0B132B]">
                  {statusFilter === 'All' ? 'All Records' : statusFilter}
                </span>
              </p>
              <h1 className="mt-1 font-display text-3xl font-medium text-[#0B132B]">
                Customer Details Management
              </h1>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleRefreshLedger}
                className="inline-flex h-10 items-center gap-2 border border-[#E6E0D4] bg-white px-3.5 text-xs font-semibold tracking-wider uppercase text-[#0B132B] transition-colors hover:border-[#0B132B] whitespace-nowrap cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
              <button
                type="button"
                onClick={handleOpenAddModal}
                className="inline-flex h-10 items-center gap-2 bg-[#0B132B] px-4 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] transition-colors hover:bg-[#17244A] whitespace-nowrap cursor-pointer"
              >
                <Plus className="h-4 w-4 text-[#C6A45C]" />
                <span>Add Customer</span>
              </button>
            </div>
          </div>

          {/* 4-Column KPI Row */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="border border-[#E6E0D4] bg-white p-5">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-[#0B132B]/55">
                Total Customer Records
              </p>
              <p className="mt-2 font-display text-3xl font-medium tabular-nums text-[#0B132B]">
                {metrics.total}
              </p>
              <p className="mt-1 text-xs text-[#0B132B]/60">Synced with direct reservations</p>
            </div>

            <div className="border border-[#E6E0D4] bg-white p-5">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-[#0B132B]/55">
                Active &amp; Upcoming Stays
              </p>
              <p className="mt-2 font-display text-3xl font-medium tabular-nums text-[#0B132B]">
                {metrics.activeCount}
              </p>
              <p className="mt-1 text-xs text-[#0B132B]/60">Confirmed or Checked-In</p>
            </div>

            <div className="border border-[#E6E0D4] bg-white p-5">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-[#0B132B]/55">
                Managed Folio Value
              </p>
              <p className="mt-2 font-display text-3xl font-medium tabular-nums text-[#0B132B]">
                {formatInr(metrics.totalRevenue)}
              </p>
              <p className="mt-1 text-xs text-[#0B132B]/60">Inclusive of 18% GST</p>
            </div>

            <div className="border border-[#E6E0D4] bg-white p-5">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-[#0B132B]/55">
                Corporate &amp; Member Tier
              </p>
              <p className="mt-2 font-display text-3xl font-medium tabular-nums text-[#0B132B]">
                {metrics.corporateAndMembers}
              </p>
              <p className="mt-1 text-xs text-[#0B132B]/60">Cooltech Rise &amp; Palace Members</p>
            </div>
          </div>

          {/* Search & Tier Filter Toolbar */}
          <div className="mt-6 flex flex-col gap-3 border border-[#E6E0D4] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B132B]/45" />
              <label htmlFor="customer-search" className="sr-only">
                Search customers by name, email, phone, or booking reference
              </label>
              <input
                id="customer-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by customer name, booking ref, email, phone, or city..."
                className="h-10 w-full border border-[#E6E0D4] bg-[#FAF8F4] pl-9 pr-3 text-sm text-[#0B132B] placeholder:text-[#0B132B]/45 focus:border-[#0B132B] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="tier-filter" className="text-xs font-medium text-[#0B132B]/65">
                Guest Tier:
              </label>
              <select
                id="tier-filter"
                value={tierFilter}
                onChange={(e) => setTierFilter(e.target.value as 'All' | CustomerTier)}
                className="h-10 border border-[#E6E0D4] bg-[#FAF8F4] px-3 text-xs font-semibold text-[#0B132B] focus:border-[#0B132B] focus:outline-none cursor-pointer"
              >
                <option value="All">All Tiers</option>
                <option value="Direct Guest">Direct Guest</option>
                <option value="Corporate (Cooltech Rise)">Corporate (Cooltech Rise)</option>
                <option value="Palace Member">Palace Member</option>
              </select>
            </div>
          </div>

          {/* High-Density Customer Data Table */}
          <div className="mt-4 border border-[#E6E0D4] bg-white">
            {isRefreshing ? (
              <div className="divide-y divide-[#E6E0D4] p-4">
                {[1, 2, 3, 4].map((row) => (
                  <div key={row} className="flex items-center justify-between py-3.5 animate-pulse">
                    <div className="h-4 w-48 bg-[#E6E0D4]/70" />
                    <div className="h-4 w-32 bg-[#E6E0D4]/60" />
                    <div className="h-4 w-24 bg-[#E6E0D4]/60" />
                    <div className="h-4 w-20 bg-[#E6E0D4]/70" />
                  </div>
                ))}
              </div>
            ) : filteredCustomers.length === 0 ? (
              <div className="p-12 text-center">
                <Users className="mx-auto h-8 w-8 text-[#C6A45C]" />
                <p className="mt-3 font-display text-2xl font-medium text-[#0B132B]">
                  No matching customer records found
                </p>
                <p className="mt-1 text-sm text-[#0B132B]/65">
                  Adjust your search or status filter, or register a new guest record.
                </p>
                <div className="mt-6 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setStatusFilter('All');
                      setTierFilter('All');
                    }}
                    className="border border-[#E6E0D4] px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#0B132B] cursor-pointer"
                  >
                    Clear Filters
                  </button>
                  <button
                    type="button"
                    onClick={handleOpenAddModal}
                    className="bg-[#0B132B] px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] cursor-pointer"
                  >
                    Add Customer
                  </button>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E6E0D4] bg-[#F3EFE6]/60 text-[11px] font-semibold tracking-wider uppercase text-[#0B132B]/65">
                      <th className="px-4 py-3">Customer &amp; Ref</th>
                      <th className="px-4 py-3">Contact &amp; Origin</th>
                      <th className="px-4 py-3">Suite &amp; Stay</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Folio Total</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6E0D4]">
                    {filteredCustomers.map((customer) => (
                      <tr
                        key={customer.id}
                        className="transition-colors hover:bg-[#FAF8F4]"
                      >
                        <td className="px-4 py-3.5 align-top">
                          <p className="font-semibold text-[#0B132B]">{customer.fullName}</p>
                          <p className="mt-0.5 text-xs tabular-nums text-[#0B132B]/60">
                            {customer.bookingRef} · {customer.tier}
                          </p>
                        </td>

                        <td className="px-4 py-3.5 align-top">
                          <p className="text-xs text-[#0B132B]">{customer.email}</p>
                          <p className="mt-0.5 text-xs tabular-nums text-[#0B132B]/60">
                            {customer.phone} · {customer.city}
                          </p>
                        </td>

                        <td className="px-4 py-3.5 align-top">
                          <p className="font-medium text-[#0B132B]">{customer.suiteName}</p>
                          <p className="mt-0.5 text-xs tabular-nums text-[#0B132B]/60">
                            {customer.checkIn} → {customer.checkOut} ({customer.guestsCount}{' '}
                            {customer.guestsCount === 1 ? 'Guest' : 'Guests'})
                          </p>
                        </td>

                        <td className="px-4 py-3.5 align-top">
                          <div className="space-y-1.5">
                            {renderStatusLabel(customer.status)}
                            <div>
                              <label htmlFor={`status-${customer.id}`} className="sr-only">
                                Update status for {customer.fullName}
                              </label>
                              <select
                                id={`status-${customer.id}`}
                                value={customer.status}
                                onChange={(e) => {
                                  const nextStatus = e.target.value as CustomerStatus;
                                  onUpdateCustomer(customer.id, { status: nextStatus });
                                  onNotify(`${customer.fullName} marked as ${nextStatus}.`);
                                }}
                                className="border border-[#E6E0D4] bg-white px-2 py-1 text-[11px] text-[#0B132B] focus:border-[#0B132B] focus:outline-none cursor-pointer"
                              >
                                <option value="Confirmed">Confirmed</option>
                                <option value="Checked-In">Checked-In</option>
                                <option value="Pending">Pending</option>
                                <option value="Checked-Out">Checked-Out</option>
                              </select>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-3.5 text-right align-top font-semibold tabular-nums text-[#0B132B]">
                          {formatInr(customer.totalInr)}
                        </td>

                        <td className="px-4 py-3.5 text-right align-top">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => setViewingCustomer(customer)}
                              aria-label={`View details for ${customer.fullName}`}
                              className="flex h-8 w-8 items-center justify-center border border-[#E6E0D4] bg-white text-[#0B132B] transition-colors hover:border-[#0B132B] cursor-pointer"
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenEditModal(customer)}
                              aria-label={`Edit ${customer.fullName}`}
                              className="flex h-8 w-8 items-center justify-center border border-[#E6E0D4] bg-white text-[#0B132B] transition-colors hover:border-[#0B132B] cursor-pointer"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteCustomer(customer.id);
                                onNotify(`Removed record for ${customer.fullName}.`);
                              }}
                              aria-label={`Remove ${customer.fullName}`}
                              className="flex h-8 w-8 items-center justify-center border border-[#E6E0D4] bg-white text-red-700 transition-colors hover:border-red-700 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* View Customer Details Modal */}
      {viewingCustomer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Customer record summary"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/70 p-4 backdrop-blur-xs"
          onClick={() => setViewingCustomer(null)}
        >
          <div
            className="w-full max-w-lg border border-[#E6E0D4] bg-[#FAF8F4] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-[#E6E0D4] pb-4">
              <div>
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#C6A45C]">
                  {viewingCustomer.bookingRef} · {viewingCustomer.tier}
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-[#0B132B]">
                  {viewingCustomer.fullName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setViewingCustomer(null)}
                aria-label="Close customer details"
                className="flex h-9 w-9 items-center justify-center border border-[#E6E0D4] bg-white text-[#0B132B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between border-b border-[#E6E0D4]/60 pb-2.5">
                <span className="text-[#0B132B]/65">Email</span>
                <span className="font-medium">{viewingCustomer.email}</span>
              </div>
              <div className="flex justify-between border-b border-[#E6E0D4]/60 pb-2.5">
                <span className="text-[#0B132B]/65">Phone &amp; City</span>
                <span className="tabular-nums font-medium">
                  {viewingCustomer.phone} · {viewingCustomer.city}
                </span>
              </div>
              <div className="flex justify-between border-b border-[#E6E0D4]/60 pb-2.5">
                <span className="text-[#0B132B]/65">Assigned Residence</span>
                <span className="font-medium">{viewingCustomer.suiteName}</span>
              </div>
              <div className="flex justify-between border-b border-[#E6E0D4]/60 pb-2.5">
                <span className="text-[#0B132B]/65">Stay Dates</span>
                <span className="tabular-nums font-medium">
                  {viewingCustomer.checkIn} to {viewingCustomer.checkOut}
                </span>
              </div>
              <div className="flex justify-between border-b border-[#E6E0D4]/60 pb-2.5">
                <span className="text-[#0B132B]/65">Status</span>
                {renderStatusLabel(viewingCustomer.status)}
              </div>
              <div className="flex justify-between border-b border-[#E6E0D4]/60 pb-2.5">
                <span className="text-[#0B132B]/65">Folio Total</span>
                <span className="font-semibold tabular-nums">
                  {formatInr(viewingCustomer.totalInr)}
                </span>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#0B132B]/55">
                  Special Requests &amp; Notes
                </p>
                <p className="mt-1 text-sm text-[#0B132B]/85">
                  {viewingCustomer.specialRequests || 'No special requests recorded.'}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-[#E6E0D4] pt-4">
              <button
                type="button"
                onClick={() => {
                  const target = viewingCustomer;
                  setViewingCustomer(null);
                  handleOpenEditModal(target);
                }}
                className="bg-[#0B132B] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] cursor-pointer"
              >
                Edit Record
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Customer Modal */}
      {isFormModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingCustomer ? 'Edit customer details' : 'Add new customer'}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/70 p-4 backdrop-blur-xs"
          onClick={() => setIsFormModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[#E6E0D4] bg-[#FAF8F4] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E6E0D4] pb-4">
              <div>
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#C6A45C]">
                  Customer Management
                </p>
                <h3 className="mt-0.5 font-display text-2xl font-medium text-[#0B132B]">
                  {editingCustomer ? `Edit ${editingCustomer.fullName}` : 'Register Customer Stay'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsFormModalOpen(false)}
                aria-label="Close form modal"
                className="flex h-9 w-9 items-center justify-center border border-[#E6E0D4] bg-white text-[#0B132B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-name" className="mb-1 block text-xs font-medium text-[#0B132B]">
                    Full Name *
                  </label>
                  <input
                    id="cf-name"
                    type="text"
                    value={formState.fullName}
                    onChange={(e) => setFormState((s) => ({ ...s, fullName: e.target.value }))}
                    className="w-full border border-[#E6E0D4] bg-white px-3 py-2 text-sm text-[#0B132B]"
                  />
                  {formErrors.fullName && (
                    <p className="mt-1 text-xs text-red-700">{formErrors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="cf-city" className="mb-1 block text-xs font-medium text-[#0B132B]">
                    Origin City
                  </label>
                  <input
                    id="cf-city"
                    type="text"
                    value={formState.city}
                    onChange={(e) => setFormState((s) => ({ ...s, city: e.target.value }))}
                    placeholder="e.g. Bengaluru"
                    className="w-full border border-[#E6E0D4] bg-white px-3 py-2 text-sm text-[#0B132B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-email" className="mb-1 block text-xs font-medium text-[#0B132B]">
                    Email Address *
                  </label>
                  <input
                    id="cf-email"
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    className="w-full border border-[#E6E0D4] bg-white px-3 py-2 text-sm text-[#0B132B]"
                  />
                  {formErrors.email && (
                    <p className="mt-1 text-xs text-red-700">{formErrors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="cf-phone" className="mb-1 block text-xs font-medium text-[#0B132B]">
                    Phone Number *
                  </label>
                  <input
                    id="cf-phone"
                    type="tel"
                    value={formState.phone}
                    onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
                    className="w-full border border-[#E6E0D4] bg-white px-3 py-2 text-sm tabular-nums text-[#0B132B]"
                  />
                  {formErrors.phone && (
                    <p className="mt-1 text-xs text-red-700">{formErrors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-suite" className="mb-1 block text-xs font-medium text-[#0B132B]">
                    Suite / Residence
                  </label>
                  <select
                    id="cf-suite"
                    value={formState.suiteName}
                    onChange={(e) => setFormState((s) => ({ ...s, suiteName: e.target.value }))}
                    className="w-full border border-[#E6E0D4] bg-white px-3 py-2 text-sm text-[#0B132B]"
                  >
                    {SUITES_DATA.map((suite) => (
                      <option key={suite.id} value={suite.name}>
                        {suite.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="cf-tier" className="mb-1 block text-xs font-medium text-[#0B132B]">
                    Customer Tier
                  </label>
                  <select
                    id="cf-tier"
                    value={formState.tier}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, tier: e.target.value as CustomerTier }))
                    }
                    className="w-full border border-[#E6E0D4] bg-white px-3 py-2 text-sm text-[#0B132B]"
                  >
                    <option value="Direct Guest">Direct Guest</option>
                    <option value="Corporate (Cooltech Rise)">Corporate (Cooltech Rise)</option>
                    <option value="Palace Member">Palace Member</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="cf-in" className="mb-1 block text-xs font-medium text-[#0B132B]">
                    Check-in
                  </label>
                  <input
                    id="cf-in"
                    type="date"
                    value={formState.checkIn}
                    onChange={(e) => setFormState((s) => ({ ...s, checkIn: e.target.value }))}
                    className="w-full border border-[#E6E0D4] bg-white px-3 py-2 text-sm tabular-nums text-[#0B132B]"
                  />
                </div>
                <div>
                  <label htmlFor="cf-out" className="mb-1 block text-xs font-medium text-[#0B132B]">
                    Check-out
                  </label>
                  <input
                    id="cf-out"
                    type="date"
                    value={formState.checkOut}
                    onChange={(e) => setFormState((s) => ({ ...s, checkOut: e.target.value }))}
                    className="w-full border border-[#E6E0D4] bg-white px-3 py-2 text-sm tabular-nums text-[#0B132B]"
                  />
                  {formErrors.checkOut && (
                    <p className="mt-1 text-xs text-red-700">{formErrors.checkOut}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="cf-status" className="mb-1 block text-xs font-medium text-[#0B132B]">
                    Stay Status
                  </label>
                  <select
                    id="cf-status"
                    value={formState.status}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, status: e.target.value as CustomerStatus }))
                    }
                    className="w-full border border-[#E6E0D4] bg-white px-3 py-2 text-sm text-[#0B132B]"
                  >
                    <option value="Confirmed">Confirmed</option>
                    <option value="Checked-In">Checked-In</option>
                    <option value="Pending">Pending</option>
                    <option value="Checked-Out">Checked-Out</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-guests" className="mb-1 block text-xs font-medium text-[#0B132B]">
                    Guests Count
                  </label>
                  <input
                    id="cf-guests"
                    type="number"
                    min={1}
                    max={10}
                    value={formState.guestsCount}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, guestsCount: Math.max(1, Number(e.target.value)) }))
                    }
                    className="w-full border border-[#E6E0D4] bg-white px-3 py-2 text-sm tabular-nums text-[#0B132B]"
                  />
                </div>
                <div>
                  <label htmlFor="cf-total" className="mb-1 block text-xs font-medium text-[#0B132B]">
                    Folio Total (INR ₹)
                  </label>
                  <input
                    id="cf-total"
                    type="number"
                    min={0}
                    value={formState.totalInr}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, totalInr: Math.max(0, Number(e.target.value)) }))
                    }
                    className="w-full border border-[#E6E0D4] bg-white px-3 py-2 text-sm tabular-nums text-[#0B132B]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cf-notes" className="mb-1 block text-xs font-medium text-[#0B132B]">
                  Special Requests / Notes
                </label>
                <textarea
                  id="cf-notes"
                  rows={2}
                  value={formState.specialRequests}
                  onChange={(e) => setFormState((s) => ({ ...s, specialRequests: e.target.value }))}
                  className="w-full border border-[#E6E0D4] bg-white px-3 py-2 text-sm text-[#0B132B]"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-[#E6E0D4] pt-4">
                <button
                  type="button"
                  onClick={() => setIsFormModalOpen(false)}
                  className="border border-[#E6E0D4] bg-white px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#0B132B] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#0B132B] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FAF8F4] cursor-pointer"
                >
                  {editingCustomer ? 'Save Changes' : 'Create Customer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
