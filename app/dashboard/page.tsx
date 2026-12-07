"use client";
import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  ArrowRight,
  LogOut,
  Search,
  Check,
  Eye,
  EyeOff,
  AlertCircle,
  Inbox,
} from 'lucide-react';
import { useRequest } from '@/lib/useRequest';
import Loading from '../book-a-demo/Loading';
import Logo from './../../assets/site/logo-white.png';
import { PaginationProps } from '@/lib/types';
import DetailDrawer from './drawer';

// ==========================================
// TYPES & INTERFACES
// ==========================================
export type Segment = 'CITIES' | 'PARKS' | 'CAMPUSES' | 'SCHOOLS' | 'COMPANIES';
export type CategoryFilter = 'ALL' | Segment;
export type RequestStatus = 'NEW' | 'REPLIED';
export type StatusFilter = 'ALL' | RequestStatus;
export type ToastType = 'success' | 'neutral';
export type EmailTemplateType = 'confirm' | 'reschedule';

export interface EmailReply {
  sentAt: string;
  subject: string;
  body: string;
}

export interface DemoRequest {
  id: string;
  segment: Segment;
  operatorName: string;
  coaches: number;
  citiesServed: string;
  weeklyDepartures: number;
  fullName: string;
  role: string;
  phone: string;
  email: string;
  demoSlot: string;
  submittedAt: string;
  status: RequestStatus;
  notes?: string;
  replies: EmailReply[];
}

interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

interface StatusBadgeProps {
  status: RequestStatus;
}

interface AdminLoginProps {
  onLogin: (data: { email: string; fullName: string }) => void;
}

const CATEGORIES: CategoryFilter[] = ['ALL', 'CITIES', 'PARKS', 'CAMPUSES', 'SCHOOLS', 'COMPANIES'];

const EMPTY_PAGINATION: PaginationProps = {
  page: 1,
  total: 0,
  itemPerPage: 0,
  next: false,
  nextPage: 2,
  previous: false,
};

// ==========================================
// REUSABLE STATUS BADGE COMPONENT
// ==========================================
export function StatusBadge({ status }: StatusBadgeProps) {
  if (status === 'NEW') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#FFC542]/15 text-[#FFC542] border border-[#FFC542]/30">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FFC542]" />
        NEW
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
      <Check className="w-3 h-3 stroke-[2.5]" />
      REPLIED
    </span>
  );
}

// ==========================================
// ADMIN LOGIN VIEW COMPONENT
// ==========================================
function AdminLogin({ onLogin }: AdminLoginProps) {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setError('');
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    setLoading(true);

    try {
      const res = await useRequest.call({
        path: 'admin-login',
        method: 'POST',
        requestType: 'json',
        payload: {
          email: trimmedEmail,
          password: trimmedPassword,
        },
        toast: 'all',
      });

      if (res?.data?.accessToken) {
        localStorage.setItem('adminAccessToken', res.data.accessToken);
        localStorage.setItem('userData', JSON.stringify(res.data));
        onLogin(res.data);
      } else {
        setError(res?.data?.message || res?.message || 'Unable to sign in. Check your credentials.');
      }
    } catch {
      setError('Network error while signing in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Ambient Warm Amber Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-[#FFC542]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md bg-[#141311]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-7 sm:p-9 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.75)] relative z-10">
        <div className="flex items-center justify-between mb-6">
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#FFC542] font-semibold">
            ADMIN ACCESS
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#211F1B] border border-white/5 text-[11px] font-mono text-[#9E9B93]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            SECURE PORTAL
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
          Admin Console
        </h1>
        <p className="text-sm text-[#9E9B93] mb-7 leading-relaxed">
          Sign in to review incoming fleet demo requests, inspect operator metrics, and respond to leads.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-medium text-[#D1CFC9] mb-2">
              Admin email
            </label>
            <input
              type="email"
              id="admin-email"
              required
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              placeholder="admin@company.com"
              className="w-full bg-[#1A1815] border border-white/10 focus:border-[#FFC542] rounded-xl px-4 py-3 text-sm text-white placeholder-[#68645E] outline-none transition-colors"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="admin-password" className="block text-xs font-medium text-[#D1CFC9]">
                Password
              </label>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="admin-password"
                required
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-[#1A1815] border border-white/10 focus:border-[#FFC542] rounded-xl px-4 py-3 text-sm text-white placeholder-[#68645E] outline-none transition-colors pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9E9B93] hover:text-white p-1 cursor-pointer"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#FFC542] gap-2 flex items-center justify-center hover:bg-[#FFD05B] disabled:opacity-60 text-[#0D0C0A] font-semibold text-sm py-3.5 px-6 rounded-full shadow-[0_0_24px_-4px_rgba(255,197,66,0.35)] transition-all duration-200 cursor-pointer mt-2"
          >
            {loading && <Loading />}
            <span>Access Dashboard</span>
            <ArrowRight className="w-4 h-4 stroke-[2.2]" />
          </button>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function DashboardPage() {
  const [adminUser, setAdminUser] = useState<{ email: string; fullName: string } | null>(null);
  const [requests, setRequests] = useState<DemoRequest[]>([]);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [loading, setLoading] = useState<boolean>(false);

  // Drawer state
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [focusReplyOnOpen, setFocusReplyOnOpen] = useState<boolean>(false);

  // Pagination state
  const [pagination, setPagination] = useState<PaginationProps>(EMPTY_PAGINATION);

  // Toast notification state
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback((message: string, type: ToastType = 'success'): void => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const handleLogout = useCallback((): void => {
    setIsDrawerOpen(false);
    setAdminUser(null);
    setRequests([]);
    addToast('Signed out of admin session', 'neutral');
    localStorage.clear();
  }, [addToast]);

  const fetchDemoList = useCallback(
    async (segment: string): Promise<void> => {
      setLoading(true);
      try {
        const res = await useRequest.call({
          path: `get-demo-list?segment=${encodeURIComponent(segment)}`,
          method: 'GET',
          requestType: 'json',
          payload: {},
          toast: 'all',
        });

        if (res?.data) {
          const list = Array.isArray(res.data.list) ? res.data.list : [];
          setRequests(list);
          setPagination(res.data.pagination || EMPTY_PAGINATION);
        } else {
          setRequests([]);
          setPagination(EMPTY_PAGINATION);
          const msg = String(res?.message || '');
          if (msg.includes('expired') || msg.includes('Invalid token')) {
            handleLogout();
          }
        }
      } catch {
        setRequests([]);
        setPagination(EMPTY_PAGINATION);
      } finally {
        setLoading(false);
      }
    },
    [handleLogout]
  );

  // Restore saved session once on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('userData');
      if (savedUser) {
        setAdminUser(JSON.parse(savedUser));
      }
    } catch {
      localStorage.removeItem('userData');
    }
  }, []);

  // Fetch initial list once authenticated
  useEffect(() => {
    if (adminUser) {
      fetchDemoList('all');
    }
  }, [adminUser, fetchDemoList]);

  // Filtered list
  const filteredRequests = useMemo<DemoRequest[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    return requests.filter((req) => {
      const matchesStatus = statusFilter === 'ALL' || req.status === statusFilter;
      const matchesSearch =
        !q ||
        req.operatorName?.toLowerCase().includes(q) ||
        req.fullName?.toLowerCase().includes(q) ||
        req.citiesServed?.toLowerCase().includes(q) ||
        req.email?.toLowerCase().includes(q) ||
        req.id?.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [requests, statusFilter, searchQuery]);

  // Stats
  const stats = useMemo<{ total: number; pending: number; replied: number }>(() => {
    const total = requests.length;
    const pending = requests.filter((r) => r.status === 'NEW').length;
    const replied = requests.filter((r) => r.status === 'REPLIED').length;
    return { total, pending, replied };
  }, [requests]);

  const selectedRequest = useMemo<DemoRequest | null>(
    () => requests.find((r) => r.id === selectedRequestId) || null,
    [requests, selectedRequestId]
  );

  const handleLogin = (data: { email: string; fullName: string }): void => {
    setAdminUser(data);
    addToast('Welcome back to the Admin Console', 'success');
  };

  const handleOpenDrawer = (id: string, shouldFocusReply = false): void => {
    setSelectedRequestId(id);
    setFocusReplyOnOpen(shouldFocusReply);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = (): void => {
    setIsDrawerOpen(false);
  };

  const handleSendReply = (id: string, subject: string, body: string): void => {
    const target = requests.find((r) => r.id === id);
    setRequests((prev) =>
      prev.map((req) => {
        if (req.id !== id) return req;
        return {
          ...req,
          status: 'REPLIED',
          replies: [
            {
              sentAt: 'Just now',
              subject,
              body,
            },
            ...(req.replies || []),
          ],
        };
      })
    );
    if (target) {
      addToast(`Email reply sent to ${target.email}`, 'success');
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col text-[#F5F4F0] antialiased selection:bg-[#FFC542] selection:text-[#0D0C0A]"
      style={{
        backgroundColor: '#0D0C0A',
        backgroundImage:
          'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
      }}
    >
      {/* Toast Stack */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl border shadow-[0_20px_40px_-15px_rgba(0,0,0,0.75)] text-xs font-medium transition-all ${
              toast.type === 'success'
                ? 'border-[#FFC542]/40 bg-[#141311] text-white'
                : 'border-white/15 bg-[#141311] text-[#D1CFC9]'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                toast.type === 'success' ? 'bg-[#FFC542]' : 'bg-emerald-400'
              }`}
            />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>

      {/* View Switcher: Login vs Dashboard */}
      {!adminUser ? (
        <AdminLogin onLogin={handleLogin} />
      ) : (
        <div className="flex-1 flex flex-col">
          {/* Top Navigation Bar */}
          <header className="sticky top-0 z-30 bg-[#0D0C0A]/85 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img src={Logo.src} alt="Treepz" className="h-6" />
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141311] border border-white/10 text-xs text-[#9E9B93]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="font-mono text-[11px]">{adminUser.fullName}</span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3.5 py-2 rounded-xl bg-[#141311] hover:bg-[#211F1B] border border-white/10 text-xs font-medium text-[#D1CFC9] hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5 text-[#9E9B93]" />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          </header>

          {/* Main Workspace */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
            {/* Heading & KPI Metrics */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#FFC542] font-semibold mb-1.5">
                  Admin Dashboard
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Demo Requests
                </h1>
                <p className="text-sm text-[#9E9B93] mt-1">
                  Manage inbound fleet onboarding requests and reply directly to decision makers.
                </p>
              </div>

              {/* KPI Pills */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full lg:w-auto">
                <div className="bg-[#141311]/90 border border-white/10 rounded-2xl px-4 py-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#9E9B93]">
                    Total Leads
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                    {pagination.total || stats.total}
                  </div>
                </div>
                <div className="bg-[#141311]/90 border border-[#FFC542]/25 rounded-2xl px-4 py-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#FFC542]">
                    Pending Reply
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-[#FFC542] mt-0.5">
                    {stats.pending}
                  </div>
                </div>
                <div className="bg-[#141311]/90 border border-white/10 rounded-2xl px-4 py-3">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                    Replied
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                    {stats.replied}
                  </div>
                </div>
              </div>
            </div>

            {/* Category Pill Filter Strip & Search */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <div className="inline-flex items-center p-1.5 rounded-full bg-[#141311] border border-white/10 overflow-x-auto max-w-full">
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      type="button"
                      key={category}
                      onClick={() => {
                        setActiveCategory(category);
                        fetchDemoList(category.toLowerCase());
                      }}
                      className={`px-4 py-1.5 rounded-full font-mono text-[11px] tracking-[0.14em] uppercase transition-all whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-[#FFC542] text-[#0D0C0A] font-semibold'
                          : 'text-[#9E9B93] hover:text-white font-medium'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-4 h-4 text-[#68645E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                    placeholder="Search operator, city, contact..."
                    className="w-full bg-[#141311] border border-white/10 focus:border-[#FFC542] rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder-[#68645E] outline-none transition-colors"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                    setStatusFilter(e.target.value as StatusFilter)
                  }
                  className="bg-[#141311] border border-white/10 focus:border-[#FFC542] rounded-xl px-3 py-2 text-xs sm:text-sm text-[#D1CFC9] outline-none cursor-pointer"
                >
                  <option value="ALL">All Status</option>
                  <option value="NEW">New</option>
                  <option value="REPLIED">Replied</option>
                </select>
              </div>
            </div>

            {/* Demo Requests Table / Mobile Cards */}
            <div className="bg-[#141311]/90 border border-white/10 rounded-3xl overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,0,0,0.75)]">
              {loading && requests.length === 0 ? (
                <div className="py-16 px-6 flex items-center justify-center">
                  <Loading />
                </div>
              ) : filteredRequests.length === 0 ? (
                <div className="py-16 px-6 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-[#211F1B] border border-white/10 flex items-center justify-center mx-auto mb-3 text-[#9E9B93]">
                    <Inbox className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-semibold text-white">No demo requests found</h3>
                  <p className="text-xs text-[#9E9B93] mt-1 max-w-xs mx-auto">
                    Try adjusting your segment pill or search query to see matching operator requests.
                  </p>
                </div>
              ) : (
                <>
                  {/* Desktop Table */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9E9B93] bg-[#0D0C0A]/50">
                          <th className="py-4 px-6">#</th>
                          <th className="py-4 px-6">Operator &amp; Segment</th>
                          <th className="py-4 px-4">Fleet &amp; Routes</th>
                          <th className="py-4 px-4">Contact Person</th>
                          <th className="py-4 px-4">Requested Slot</th>
                          <th className="py-4 px-4">Status</th>
                          <th className="py-4 px-6 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-sm">
                        {filteredRequests.map((req, index) => (
                          <tr
                            key={req.id || index}
                            onClick={() => handleOpenDrawer(req.id, false)}
                            className="hover:bg-white/[0.025] transition-colors group cursor-pointer"
                          >
                            <td className="py-4 px-6">
                              <span className="font-mono text-[11px] text-[#68645E]">
                                {index + 1}
                              </span>
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-mono text-[10px] tracking-[0.14em] uppercase px-2 py-0.5 rounded-md bg-[#211F1B] text-[#FFC542] border border-white/10 font-semibold">
                                  {req.segment}
                                </span>
                              </div>
                              <div className="font-semibold text-white group-hover:text-[#FFC542] transition-colors">
                                {req.operatorName}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="text-xs font-medium text-[#D1CFC9]">
                                {req.coaches} coaches &middot; {req.weeklyDepartures}/wk
                              </div>
                              <div className="text-xs text-[#9E9B93] truncate max-w-[200px] mt-0.5">
                                {req.citiesServed}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="text-sm font-medium text-white">{req.fullName}</div>
                              <div className="text-xs text-[#9E9B93]">
                                {req.role} &middot; {req.email}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="text-xs font-medium text-[#D1CFC9]">
                                {req.demoSlot}
                              </div>
                              <div className="text-[11px] font-mono text-[#68645E] mt-0.5">
                                {req.submittedAt}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <StatusBadge status={req.status} />
                            </td>
                            <td
                              className="py-4 px-6 text-right"
                              onClick={(e: React.MouseEvent<HTMLTableCellElement>) =>
                                e.stopPropagation()
                              }
                            >
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleOpenDrawer(req.id, false)}
                                  className="px-3 py-1.5 rounded-xl bg-[#211F1B] hover:bg-[#2E2B26] border border-white/10 text-xs font-medium text-[#D1CFC9] hover:text-white transition-colors cursor-pointer"
                                >
                                  Details
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleOpenDrawer(req.id, true)}
                                  className="px-3.5 py-1.5 rounded-xl bg-[#FFC542] hover:bg-[#FFD05B] text-[#0D0C0A] font-semibold text-xs transition-colors cursor-pointer"
                                >
                                  Reply
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card List */}
                  <div className="md:hidden divide-y divide-white/10">
                    {filteredRequests.map((req, index) => (
                      <div
                        key={req.id || index}
                        onClick={() => handleOpenDrawer(req.id, false)}
                        className="p-4 sm:p-5 hover:bg-white/[0.02] transition-colors space-y-3 cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-mono text-[10px] tracking-[0.14em] uppercase px-2 py-0.5 rounded-md bg-[#211F1B] text-[#FFC542] border border-white/10 font-semibold">
                                {req.segment}
                              </span>
                              <span className="font-mono text-[11px] text-[#68645E]">
                                {req.id}
                              </span>
                            </div>
                            <h3 className="font-semibold text-base text-white">
                              {req.operatorName}
                            </h3>
                          </div>
                          <StatusBadge status={req.status} />
                        </div>

                        <div className="text-xs text-[#9E9B93] space-y-1">
                          <div>
                            <span className="text-[#D1CFC9] font-medium">{req.fullName}</span> (
                            {req.role})
                          </div>
                          <div>
                            {req.coaches} coaches &middot; {req.citiesServed}
                          </div>
                          <div className="font-mono text-[11px] text-[#FFC542]/90 pt-0.5">
                            {req.demoSlot}
                          </div>
                        </div>

                        <div
                          className="flex items-center gap-2 pt-1"
                          onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => handleOpenDrawer(req.id, false)}
                            className="flex-1 py-2 px-3 rounded-xl bg-[#211F1B] border border-white/10 text-xs font-medium text-white text-center cursor-pointer"
                          >
                            View Details
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenDrawer(req.id, true)}
                            className="flex-1 py-2 px-3 rounded-xl bg-[#FFC542] text-[#0D0C0A] font-semibold text-xs text-center cursor-pointer"
                          >
                            Reply Email
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </main>

          {/* Slide-over Detail & Email Reply Drawer */}
          <DetailDrawer
            request={selectedRequest}
            isOpen={isDrawerOpen}
            focusReply={focusReplyOnOpen}
            onClose={handleCloseDrawer}
            onSendReply={handleSendReply}
            onNotify={(message, type) => addToast(message, type)}
          />
        </div>
      )}
    </div>
  );
}