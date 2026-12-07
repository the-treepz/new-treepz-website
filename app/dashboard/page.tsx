"use client";
import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  ArrowRight,
  LogOut,
  Search,
  Calendar,
  Mail,
  Phone,
  Copy,
  Check,
  Send,
  X,
  Eye,
  EyeOff,
  AlertCircle,
  Inbox,
  ArrowUpRight,
  Bus,
} from 'lucide-react';
import { useRequest } from '@/lib/useRequest';
import Loading from '../book-a-demo/Loading';
import Logo from './../../assets/site/logo-white.png';
import { DemoReply, PaginationProps } from '@/lib/types';
// ==========================================
// TYPES & INTERFACES
// ==========================================
type Segment = 'CITIES' | 'PARKS' | 'CAMPUSES' | 'SCHOOLS' | 'COMPANIES';
type CategoryFilter = 'ALL' | Segment;
type RequestStatus = 'NEW' | 'REPLIED';
type StatusFilter = 'ALL' | RequestStatus;
type ToastType = 'success' | 'neutral';
type EmailTemplateType = 'confirm' | 'reschedule';

interface EmailReply {
  sentAt: string;
  subject: string;
  body: string;
}

interface DemoRequest {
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
  onLogin: (data: {email: string;fullName: string}) => void;
}

interface DetailDrawerProps {
  request: DemoRequest | null;
  isOpen: boolean;
  focusReply: boolean;
  onClose: () => void;
  onSendReply: (id: string, subject: string, body: string) => void;
  onNotify: (message: string, type?: ToastType) => void;
}


const CATEGORIES: CategoryFilter[] = ['ALL', 'CITIES', 'PARKS', 'CAMPUSES', 'SCHOOLS', 'COMPANIES'];

// ==========================================
// REUSABLE STATUS BADGE COMPONENT
// ==========================================
function StatusBadge({ status }: StatusBadgeProps) {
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
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    setLoading(true);
    useRequest.call({
      path: 'admin-login',
      method: 'POST',
      requestType:"json",
      payload: {
        email: trimmedEmail,
        password: trimmedPassword,
      },
      toast:"all"
    }).then((res) => {
      setLoading(false);
      if (res?.data?.accessToken) {
        localStorage.setItem('adminAccessToken', res?.data?.accessToken);
        localStorage.setItem('userData', JSON.stringify(res?.data));
        onLogin(res.data);
      } else {
        setError(res?.data?.message);
      } 
    });
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Ambient Warm Amber Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-[#FFC542]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md bg-[#141311]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-7 sm:p-9 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.75)] relative z-10">
        {/* Header Tag */}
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

        {/* Login Form */}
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
              {/* <button
                type="button"
                onClick={handleAutoFill}
                className="text-[11px] font-mono text-[#FFC542] hover:underline cursor-pointer"
              >
                Auto-fill demo
              </button> */}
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

          {/* Error Banner */}
          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#FFC542] gap-2 flex items-center justify-center hover:bg-[#FFD05B] text-[#0D0C0A] font-semibold text-sm py-3.5 px-6 rounded-full shadow-[0_0_24px_-4px_rgba(255,197,66,0.35)] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer mt-2"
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
// SLIDE-OVER DETAIL & EMAIL REPLY DRAWER
// ==========================================
function DetailDrawer({
  request,
  isOpen,
  focusReply,
  onClose,
  onNotify,
}: DetailDrawerProps) {
  const [subject, setSubject] = useState<string>('');
  const [body, setBody] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const bodyTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [showReplyLogs, setShowReplyLogs] = useState<boolean>(false);
  // Sync email composer fields whenever the active request changes
  useEffect(() => {
    if (request) {
      const firstName = request.fullName.split(' ')[0];
      setSubject(`Re: Your ${request.operatorName} Demo Request (${request.demoSlot})`);
      setBody(
        `Hi ${firstName},\n\nThanks for requesting a TransitOps walkthrough for ${request.operatorName} (${request.coaches} coaches across ${request.citiesServed}).\n\nWe'd love to confirm your demo slot for ${request.demoSlot}. Let us know if any additional team members will be joining.\n\nBest regards,\nTransitOps Onboarding Team`
      );
      setCopied(false);

      if (focusReply) {
        const timer = setTimeout(() => {
          bodyTextareaRef.current?.focus();
        }, 280);
        return () => clearTimeout(timer);
      }
    }
  }, [request, focusReply]);

  if (!request) return null;

  const applyEmailTemplate = (type: EmailTemplateType): void => {
    const firstName = request.fullName.split(' ')[0];
    if (type === 'confirm') {
      setSubject(`Confirmed: ${request.operatorName} Demo (${request.demoSlot})`);
      setBody(
        `Hi ${firstName},\n\nYour live demo for ${request.operatorName} is confirmed for ${request.demoSlot}.\n\nWe will walk through advance seat booking, cashless fare collection, and digital trip manifests tailored to your ${request.coaches}-coach operation.\n\nBest,\nTransitOps Team`
      );
    } else if (type === 'reschedule') {
      setSubject(`Scheduling your ${request.operatorName} Demo`);
      setBody(
        `Hi ${firstName},\n\nThank you for reaching out regarding ${request.operatorName}. Could we propose two alternative windows for your walkthrough?\n\n• Tomorrow at 11:00 AM WAT\n• Friday at 3:00 PM WAT\n\nPlease reply with whichever works best for your schedule.\n\nBest,\nTransitOps Team`
      );
    }
  };

  const handleCopyEmail = (): void => {
    const tempInput = document.createElement('input');
    tempInput.value = request.email;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    setCopied(true);
    onNotify(`Copied ${request.email} to clipboard`, 'neutral');
    setTimeout(() => setCopied(false), 2000);
  };
const [loading, setLoading] = useState<boolean>(false);
  const handleReplySubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) return;
    setLoading(true);
    useRequest.call({
      path: 'admin-reply',
      method: 'POST',
      payload: {
        requestId: request.id,
        subject: subject.trim(),
        body: body.trim(),
      },
      requestType:"json",
      toast:"all"
    }).then((res) => {
      setLoading(false);
      if(res.status)
      {
      setShowReplyLogs(true);
      }else{
        if(String(res?.message).includes("expired") || String(res?.message).includes("Invalid token"))
        {
          localStorage.clear();
          window.location.href = '/login';
        }
      }
    });
  };
const [replies, setReplies] = useState<DemoReply[]>([]);
const [pagination, setPagination] = useState<PaginationProps>({
    page: 1,
    total: 0,
    itemPerPage: 0,
    next: false,
    nextPage: 2,
    previous: false
  });

const GetReplyList = (page: number = 1)=>{
  useRequest.call({
      path: `admin-get-reply?page=${page}`,
      method: 'GET',
      requestType:"json",
      payload: {},
      toast:"all"
    }).then((res) => {
      setLoading(false);
      alert(JSON.stringify(res.data));
      if (res?.data) {
        if(res.data.list?.length > 0)
        {
        setReplies(res.data.list);
        }else{
        setReplies([]);
        setPagination({
          page: 1,
          total: 0,
          itemPerPage: 0,
          next: false,
          nextPage: 2,
          previous: false
        });
        }

        if(res.data?.pagination)
        {
          setPagination(res.data.pagination);
        }

       }else{
        setReplies([]);
        setPagination({
          page: 1,
          total: 0,
          itemPerPage: 0,
          next: false,
          nextPage: 2,
          previous: false
        });

        if(String(res?.message).includes("expired") || String(res?.message).includes("Invalid token"))
        {
          window.location.href = '/login';
          localStorage.clear();
        }

       }
    });
}
useEffect(() => {
  if (showReplyLogs) {
    GetReplyList(1);
  }
}, [showReplyLogs]);
  
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/75 backdrop-blur-sm transition-opacity duration-200 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Drawer Panel */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-xl bg-[#141311] border-l border-white/10 shadow-2xl transform transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Top Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-[#0D0C0A]/60">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase px-2.5 py-0.5 rounded-full bg-[#FFC542] text-[#0D0C0A] font-bold">
                {request.segment}
              </span>
              <span className="font-mono text-xs text-[#9E9B93]">#{request.id}</span>
            </div>
            <h2 className="text-xl font-bold text-white mt-1.5">{request.operatorName}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-[#211F1B] hover:bg-[#2E2B26] text-[#9E9B93] hover:text-white transition-colors cursor-pointer"
            aria-label="Close detail drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Status & Preferred Time Banner */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#1A1815] border border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FFC542]/15 border border-[#FFC542]/30 flex items-center justify-center text-[#FFC542]">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#9E9B93]">
                  Preferred Demo Slot
                </div>
                <div className="text-sm font-semibold text-white">{request.demoSlot}</div>
              </div>
            </div>
            <StatusBadge status={request.status} />
          </div>

          {/* About The Operation */}
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#9E9B93] mb-3">
              ABOUT THE OPERATION
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#1A1815] border border-white/5">
                <div className="text-xs text-[#9E9B93]">Coaches</div>
                <div className="text-lg font-bold text-white mt-0.5">{request.coaches}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#1A1815] border border-white/5">
                <div className="text-xs text-[#9E9B93]">Weekly Trips</div>
                <div className="text-lg font-bold text-white mt-0.5">{request.weeklyDepartures}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#1A1815] border border-white/5">
                <div className="text-xs text-[#9E9B93]">Submitted</div>
                <div className="text-xs font-mono font-medium text-[#D1CFC9] mt-1.5">
                  {request.submittedAt}
                </div>
              </div>
            </div>
            <div className="mt-3 p-3.5 rounded-2xl bg-[#1A1815] border border-white/5 space-y-2">
              <div>
                <div className="text-xs text-[#9E9B93] mb-0.5">Cities / Corridors Served</div>
                <div className="text-sm font-medium text-white">{request.citiesServed}</div>
              </div>
              {request.notes && (
                <div className="pt-2 border-t border-white/5">
                  <div className="text-xs text-[#9E9B93] mb-0.5">Operation Notes</div>
                  <p className="text-xs text-[#D1CFC9] leading-relaxed">{request.notes}</p>
                </div>
              )}
            </div>
          </div>

          {/* Decision Maker Details */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <button
              onClick={() => setShowReplyLogs(false)}
              type="button"
              className={`cursor-pointer px-2.5 py-1.5 rounded-lg ${showReplyLogs ? 'bg-[#211F1B] text-[#D1CFC9]' : 'bg-[#e59305] text-black'} border border-white/10  text-[11px] font-mono  flex items-center gap-1.5 cursor-pointer transition-colors`}
              >
                DECISION MAKER DETAILS
              </button>
               <button
               onClick={() => setShowReplyLogs(true)}
               type="button"
               className={`cursor-pointer px-2.5 py-1.5 rounded-lg ${!showReplyLogs ? 'bg-[#211F1B] text-[#D1CFC9]' : 'bg-[#e59305] text-black'}  border border-white/10 text-[11px] font-mono  flex items-center gap-1.5 cursor-pointer transition-colors`}
               >
                Reply Logs
              </button>
            </div>
            {!showReplyLogs ?<div className="p-4 rounded-2xl bg-[#1A1815] border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-white">{request.fullName}</div>
                  <div className="text-xs text-[#9E9B93]">{request.role}</div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1.5 rounded-lg bg-[#211F1B] hover:bg-[#2E2B26] border border-white/10 text-[11px] font-mono text-[#D1CFC9] flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#FFC542]" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy email'}</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-white/5 text-xs">
                <div className="flex items-center gap-2 text-[#D1CFC9]">
                  <Mail className="w-4 h-4 text-[#9E9B93] shrink-0" />
                  <span className="truncate">{request.email}</span>
                </div>
                <div className="flex items-center gap-2 text-[#D1CFC9]">
                  <Phone className="w-4 h-4 text-[#9E9B93] shrink-0" />
                  <span>{request.phone}</span>
                </div>
              </div>
          {/* Email Reply Composer */}
          <div className="pt-3 border-t border-white/10">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#FFC542] font-semibold">
                REPLY VIA EMAIL
              </h3>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => applyEmailTemplate('confirm')}
                  className="px-2.5 py-1 rounded-lg bg-[#211F1B] hover:bg-[#2E2B26] text-[11px] text-[#D1CFC9] border border-white/10 transition-colors cursor-pointer"
                >
                  Confirm Slot
                </button>
                <button
                  type="button"
                  onClick={() => applyEmailTemplate('reschedule')}
                  className="px-2.5 py-1 rounded-lg bg-[#211F1B] hover:bg-[#2E2B26] text-[11px] text-[#D1CFC9] border border-white/10 transition-colors cursor-pointer"
                >
                  Propose Times
                </button>
              </div>
            </div>

            <form onSubmit={handleReplySubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs text-[#9E9B93] mb-1">To</label>
                <input
                  type="email"
                  readOnly
                  value={request.email}
                  className="w-full bg-[#0D0C0A]/70 border border-white/10 rounded-xl px-3.5 py-2 text-xs font-mono text-[#9E9B93] outline-none"
                />
              </div>
              <div>
                <label htmlFor="reply-subject" className="block text-xs text-[#9E9B93] mb-1">
                  Subject
                </label>
                <input
                  id="reply-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSubject(e.target.value)}
                  className="w-full bg-[#1A1815] border border-white/10 focus:border-[#FFC542] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="reply-body" className="block text-xs text-[#9E9B93] mb-1">
                  Message
                </label>
                <textarea
                  ref={bodyTextareaRef}
                  id="reply-body"
                  rows={5}
                  required
                  value={body}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setBody(e.target.value)}
                  placeholder="Write your response to the operator..."
                  className="w-full bg-[#1A1815] border border-white/10 focus:border-[#FFC542] rounded-xl p-3.5 text-sm text-white placeholder-[#68645E] outline-none transition-colors resize-none leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <div
                   className="inline-flex items-center gap-1 text-xs text-[#9E9B93] hover:text-[#FFC542] underline underline-offset-4 transition-colors"
                >
                 
                </div>
                <button
                  type="submit"
                  className="bg-[#FFC542] flex items-center gap-2 hover:bg-[#FFD05B] text-[#0D0C0A] font-semibold text-sm py-2.5 px-6 rounded-full shadow-[0_0_24px_-4px_rgba(255,197,66,0.35)] transition-all flex items-center gap-2 cursor-pointer"
                >
                  {loading && <Loading />}
                  <span className="flex items-center gap-1">
                  <span>Send Reply</span>
                  <Send className="w-3.5 h-3.5 stroke-[2.2]" />
                  </span>
                </button>
              </div>
            </form>
          </div>
          </div>:<div className="p-4 rounded-2xl bg-[#1A1815] border border-white/5 space-y-3">
          {/* Sent Reply Log */}
          {replies.length > 0 && (
            <div>
              <h3 className="font-mono text-[11px] tracking-[0.18em] uppercase text-emerald-400 mb-3">
                SENT REPLY LOG ({replies.length})
              </h3>
              <div className="space-y-3">
                {replies.map((rep, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-emerald-500/[0.06] border border-emerald-500/20 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-emerald-400">
                      <span>SENT BY ADMIN</span>
                      <span>{rep.senderEmail}</span>
                    </div>
                    <div className="text-xs font-semibold text-white">{rep.subject}</div>
                    <p className="text-xs text-[#D1CFC9] whitespace-pre-line leading-relaxed pt-1">
                      {rep.message}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
          </div>}
          </div>
        </div>
      </aside>
    </>
  );
}

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function DashboardPage() {
  const [adminUser, setAdminUser] = useState<{email: string;fullName: string} | null>(null);
  const [requests, setRequests] = useState<DemoRequest[]>([]);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');

  // Drawer state
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [focusReplyOnOpen, setFocusReplyOnOpen] = useState<boolean>(false);

  // Toast notification state
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = (message: string, type: ToastType = 'success'): void => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  // Filtered list
  const filteredRequests = useMemo<DemoRequest[]>(() => {
    return requests?.filter((req) => {
      const matchesStatus = statusFilter === 'ALL' || req.status === statusFilter;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        req.operatorName.toLowerCase().includes(q) ||
        req.fullName.toLowerCase().includes(q) ||
        req.citiesServed.toLowerCase().includes(q) ||
        req.email.toLowerCase().includes(q) ||
        req.id.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [requests, statusFilter, searchQuery]);

  // Stats
  const stats = useMemo<{ total: number; pending: number; replied: number }>(() => {
    const total = requests?.length || 0;
    const pending = requests?.filter((r) => r.status === 'NEW').length || 0;
    const replied = requests?.filter((r) => r.status === 'REPLIED').length || 0;
    return { total, pending, replied };
  }, [requests]);

  const selectedRequest = useMemo<DemoRequest | null>(
    () => requests.find((r) => r.id === selectedRequestId) || null,
    [requests, selectedRequestId]
  );

  // Handlers
  const handleLogin = (data: {email: string;fullName: string}): void => {
    setAdminUser(data);
    addToast('Welcome back to the Admin Console', 'success');
  };

  const handleLogout = (): void => {
    setIsDrawerOpen(false);
    setAdminUser(null);
    addToast('Signed out of admin session', 'neutral');
    localStorage.clear();
  };

  const handleOpenDrawer = (id: string, shouldFocusReply = false): void => {
    setSelectedRequestId(id);
    setFocusReplyOnOpen(shouldFocusReply);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = (): void => {
    setIsDrawerOpen(false);
  };

const [loading, setLoading] = useState<boolean>(false);
  const handleSendReply = (id: string, subject: string, body: string): void => {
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
            ...req.replies,
          ],
        };
      })
    );
    const target = requests.find((r) => r.id === id);
    if (target) {
      addToast(`Email reply sent to ${target.email}`, 'success');
    }
  };

const [pagination, setPagination] = useState<PaginationProps>({
    page: 1,
    total: 0,
    itemPerPage: 0,
    next: false,
    nextPage: 2,
    previous: false
  });
const GetList = (segment: string)=>{
  useRequest.call({
      path: `get-demo-list?segment=${segment}`,
      method: 'GET',
      requestType:"json",
      payload: {},
      toast:"all"
    }).then((res) => {
      setLoading(false);
      if (res?.data) {
        if(res.data.list?.length > 0)
        {
        setRequests(res.data.list);
        }else{
           setRequests([]);
        setPagination({
          page: 1,
          total: 0,
          itemPerPage: 0,
          next: false,
          nextPage: 2,
          previous: false
        });
        }
        if(res.data?.pagination)
        {
          setPagination(res.data.pagination);
        }
       }else{
        setRequests([]);
        setPagination({
          page: 1,
          total: 0,
          itemPerPage: 0,
          next: false,
          nextPage: 2,
          previous: false
        });
        if(String(res?.message).includes("expired") || String(res?.message).includes("Invalid token"))
        {
          handleLogout();
        }
       }
    });
}


useEffect(()=>{
const user = localStorage.getItem("userData");
if(user){
  setAdminUser(JSON.parse(user));
}
},[])
useEffect(() => {
  if (adminUser) {
    GetList("all");
  }
}, [adminUser]);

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
                  <img src={Logo.src} alt="Treepz" className=" h-6" />
                <div className="flex items-center gap-2">
                 
                </div>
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
                    {stats.total}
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
                        GetList(String(category).toLowerCase());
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
              {filteredRequests.length === 0 ? (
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
                            key={index}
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
                    {filteredRequests.map((req) => (
                      <div
                        key={req.id}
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
            onNotify={addToast}
          />
        </div>
      )}
    </div>
  );
}