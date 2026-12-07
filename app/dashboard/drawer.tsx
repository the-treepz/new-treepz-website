"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Calendar, Check, Copy, Mail, Phone, Send, X } from "lucide-react";
import { DemoRequest, EmailTemplateType, StatusBadge, ToastType } from "./page";
import { useRequest } from "@/lib/useRequest";
import { DemoReply, PaginationProps } from "@/lib/types";
import Loading from "../book-a-demo/Loading";

interface DetailDrawerProps {
  request: DemoRequest | null;
  isOpen: boolean;
  focusReply: boolean;
  onClose: () => void;
  onSendReply: (id: string, subject: string, body: string) => void;
  onNotify: (message: string, type?: ToastType) => void;
}

const EMPTY_PAGINATION: PaginationProps = {
  page: 1,
  total: 0,
  itemPerPage: 0,
  next: false,
  nextPage: 2,
  previous: false,
};

function DetailDrawer({
  request,
  isOpen,
  focusReply,
  onClose,
  onSendReply,
  onNotify,
}: DetailDrawerProps) {
  const [subject, setSubject] = useState<string>("");
  const [body, setBody] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingLogs, setLoadingLogs] = useState<boolean>(false);
  const [showReplyLogs, setShowReplyLogs] = useState<boolean>(false);
  const [replies, setReplies] = useState<DemoReply[]>([]);
  const [pagination, setPagination] = useState<PaginationProps>(EMPTY_PAGINATION);

  const bodyTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const fetchReplyList = useCallback(
    async (page: number = 1) => {
      if (!request) return;
      setLoadingLogs(true);
      try {
        const res = await useRequest.call({
          path: `admin-get-reply/${encodeURIComponent(request.id)}?page=${page}`,
          method: "GET",
          requestType: "json",
          payload: {},
          toast: "all",
        });

        if (res?.data) {
          setReplies(Array.isArray(res.data.list) ? res.data.list : []);
          setPagination(res.data.pagination || EMPTY_PAGINATION);
        } else {
          setReplies([]);
          setPagination(EMPTY_PAGINATION);

          const msg = String(res?.message || "");
          if (msg.includes("expired") || msg.includes("Invalid token")) {
            localStorage.clear();
            window.location.href = "/login";
          }
        }
      } catch {
        setReplies([]);
        setPagination(EMPTY_PAGINATION);
      } finally {
        setLoadingLogs(false);
      }
    },
    [request]
  );

  useEffect(() => {
    if (showReplyLogs) {
      fetchReplyList(1);
    }
  }, [showReplyLogs]);

  if (!request) return null;

  const applyEmailTemplate = (type: EmailTemplateType): void => {
    const firstName = request.fullName.split(" ")[0] || request.fullName;
    if (type === "confirm") {
      setSubject(`Confirmed: ${request.operatorName} Demo (${request.demoSlot})`);
      setBody(
        `Hi ${firstName},\n\nYour live demo for ${request.operatorName} is confirmed for ${request.demoSlot}.\n\nWe will walk through advance seat booking, cashless fare collection, and digital trip manifests tailored to your ${request.coaches}-coach operation.\n\nBest,\nTransitOps Team`
      );
    } else if (type === "reschedule") {
      setSubject(`Scheduling your ${request.operatorName} Demo`);
      setBody(
        `Hi ${firstName},\n\nThank you for reaching out regarding ${request.operatorName}. Could we propose two alternative windows for your walkthrough?\n\n• Tomorrow at 11:00 AM WAT\n• Friday at 3:00 PM WAT\n\nPlease reply with whichever works best for your schedule.\n\nBest,\nTransitOps Team`
      );
    }
  };

  const handleCopyEmail = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(request.email);
    } catch {
      const tempInput = document.createElement("input");
      tempInput.value = request.email;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
    }
    setCopied(true);
    onNotify(`Copied ${request.email} to clipboard`, "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReplySubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const trimmedSubject = subject.trim();
    const trimmedBody = body.trim();
    if (!trimmedSubject || !trimmedBody || loading) return;

    setLoading(true);
    try {
      const res = await useRequest.call({
        path: "admin-reply",
        method: "POST",
        payload: {
          requestId: request.id,
          subject: trimmedSubject,
          body: trimmedBody,
        },
        requestType: "json",
        toast: "all",
      });

      if (res?.status) {
        onSendReply(request.id, trimmedSubject, trimmedBody);
        setShowReplyLogs(true);
        setSubject('');
        setBody('');
      } else {
        const msg = String(res?.message || "");
        if (msg.includes("expired") || msg.includes("Invalid token")) {
          localStorage.clear();
          window.location.href = "/login";
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/75 backdrop-blur-sm transition-opacity duration-200 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer Panel */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-xl bg-[#141311] border-l border-white/10 shadow-2xl transform transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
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

          {/* Tabs: Decision Maker Details & Reply Logs */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <button
                onClick={() => setShowReplyLogs(false)}
                type="button"
                className={`px-2.5 py-1.5 rounded-lg border border-white/10 text-[11px] font-mono flex items-center gap-1.5 cursor-pointer transition-colors ${
                  showReplyLogs
                    ? "bg-[#211F1B] text-[#D1CFC9]"
                    : "bg-[#FFC542] text-[#0D0C0A] font-semibold"
                }`}
              >
                DECISION MAKER DETAILS
              </button>
              <button
                onClick={() => setShowReplyLogs(true)}
                type="button"
                className={`px-2.5 py-1.5 rounded-lg border border-white/10 text-[11px] font-mono flex items-center gap-1.5 cursor-pointer transition-colors ${
                  !showReplyLogs
                    ? "bg-[#211F1B] text-[#D1CFC9]"
                    : "bg-[#FFC542] text-[#0D0C0A] font-semibold"
                }`}
              >
                REPLY LOGS
              </button>
            </div>

            {!showReplyLogs ? (
              <div className="p-4 rounded-2xl bg-[#1A1815] border border-white/5 space-y-3">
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
                    <span>{copied ? "Copied" : "Copy email"}</span>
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
                        onClick={() => applyEmailTemplate("confirm")}
                        className="px-2.5 py-1 rounded-lg bg-[#211F1B] hover:bg-[#2E2B26] text-[11px] text-[#D1CFC9] border border-white/10 transition-colors cursor-pointer"
                      >
                        Confirm Slot
                      </button>
                      <button
                        type="button"
                        onClick={() => applyEmailTemplate("reschedule")}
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
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setSubject(e.target.value)
                        }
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
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                          setBody(e.target.value)
                        }
                        placeholder="Write your response to the operator..."
                        className="w-full bg-[#1A1815] border border-white/10 focus:border-[#FFC542] rounded-xl p-3.5 text-sm text-white placeholder-[#68645E] outline-none transition-colors resize-none leading-relaxed"
                      />
                    </div>

                    <div className="flex items-center justify-end pt-1">
                      <button
                        type="submit"
                        disabled={loading}
                        className="bg-[#FFC542] hover:bg-[#FFD05B] disabled:opacity-60 text-[#0D0C0A] font-semibold text-sm py-2.5 px-6 rounded-full shadow-[0_0_24px_-4px_rgba(255,197,66,0.35)] transition-all flex items-center gap-2 cursor-pointer"
                      >
                        {loading && <Loading />}
                        <span className="flex items-center gap-1.5">
                          <span>Send Reply</span>
                          <Send className="w-3.5 h-3.5 stroke-[2.2]" />
                        </span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-[#1A1815] border border-white/5 space-y-3">
                {loadingLogs ? (
                  <div className="py-8 flex justify-center">
                    <Loading />
                  </div>
                ) : replies.length > 0 ? (
                  <div className="max-h-[600px] overflow-scroll">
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
                ) : (
                  <p className="text-xs text-[#9E9B93] text-center py-6">
                    No replies have been sent for this request yet.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

export default DetailDrawer;