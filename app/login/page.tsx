"use client";
import React, { useState, useEffect, FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type NotificationTone = 'success' | 'error' | 'info';

interface NotificationState {
  message: string;
  tone: NotificationTone;
}

export default function LoginPage(): React.ReactElement {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [notification, setNotification] = useState<NotificationState | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Trigger staggered slide-up animations on mount
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 40);
    return () => clearTimeout(timer);
  }, []);

  // Helper to show a clean, non-blocking toast notification
  const showToast = (message: string, tone: NotificationTone = 'info'): void => {
    setNotification({ message, tone });
    setTimeout(() => {
      setNotification((prev) => (prev?.message === message ? null : prev));
    }, 3500);
  };

  // Handle form submission
  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      showToast('Please enter both your work email and password.', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      showToast(`Coming soon`, 'success');
    }, 700);
  };

  return (
    <div className="min-h-screen fixed top-0 left-0 right-0 w-full flex flex-col lg:flex-row bg-[#FAFAF7] font-sans text-[#141414] antialiased overflow-y-auto">
      {/* Custom Keyframes for Smooth Slide-Up & Subtle Zoom Animations */}
      <style>{`
        @keyframes slideUpFade {
          0% {
            opacity: 0;
            transform: translateY(28px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes toastSlideIn {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-slide-up {
          animation: slideUpFade 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-slide-up-delay-1 {
          opacity: 0;
          animation: slideUpFade 0.65s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards;
        }
        .animate-slide-up-delay-2 {
          opacity: 0;
          animation: slideUpFade 0.65s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards;
        }
        .animate-slide-up-delay-3 {
          opacity: 0;
          animation: slideUpFade 0.65s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards;
        }
        .animate-slide-up-delay-4 {
          opacity: 0;
          animation: slideUpFade 0.65s cubic-bezier(0.16, 1, 0.3, 1) 0.38s forwards;
        }
        .animate-toast {
          animation: toastSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Floating Toast Notification */}
      {notification && (
        <div
          role="status"
          className={`animate-toast fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium transition-all duration-300 ${
            notification.tone === 'success'
              ? 'bg-[#141414] text-white border-[#2a2a2a]'
              : notification.tone === 'error'
              ? 'bg-red-50 text-red-800 border-red-200'
              : 'bg-white text-[#141414] border-[#E5E5DF]'
          }`}
        >
          {notification.tone === 'success' && (
            <CheckCircle2 className="w-4 h-4 text-[#FFC843] shrink-0" />
          )}
          <span>{notification.message}</span>
          <button
            type="button"
            onClick={() => setNotification(null)}
            className="ml-1 opacity-70 hover:opacity-100 transition-opacity"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ================= LEFT HERO PANEL ================= */}
      <div className="relative w-full lg:w-[44%] xl:w-[45%] min-h-[380px] lg:min-h-screen flex flex-col justify-between p-8 sm:p-10 lg:p-12 overflow-hidden bg-[#16181A]">
        {/* Background Commuter Bus Photography with subtle mount scale */}
        <img
          src="/assets/products/staff.jpg"
          alt="Corporate staff boarding a modern commuter bus outside an office building"
          className={`absolute inset-0 w-full h-full object-cover object-center opacity-65 transition-transform duration-1000 ease-out ${
            isLoaded ? 'scale-[1.02]' : 'scale-[1.08]'
          }`}
        />

        {/* Dark atmospheric gradient overlays for crisp white text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E10] via-[#0D0E10]/55 to-[#0D0E10]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0E10]/40 to-transparent" />

        {/* Top Branding */}
        <div className={`relative z-10 ${isLoaded ? 'animate-slide-up' : 'opacity-0'}`}>
          <a href="#home" onClick={(e) => e.preventDefault()}>
            <img
              src="/assets/site/logo-white.png"
              alt="Treepz"
              className="h-[26px] w-auto"
            />
          </a>
        </div>

        {/* Bottom Hero Copy */}
        <div className={`relative z-10 mt-16 lg:mt-0 max-w-md ${isLoaded ? 'animate-slide-up-delay-1' : 'opacity-0'}`}>
          <p className="text-[#E6B94E] text-[11px] font-semibold uppercase tracking-[0.14em] mb-3.5">
            Staff Bus Solution
          </p>
          <h1 className="text-white text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.08] mb-5">
            Every seat booked.
            <br />
            Every trip on record.
          </h1>
          <p className="text-white/75 text-sm sm:text-[15px] leading-relaxed font-normal max-w-[340px]">
            Log in to book your seat, or to manage your company&apos;s staff transport.
          </p>
        </div>
      </div>

      {/* ================= RIGHT AUTH PANEL ================= */}
      <div className="relative flex-1 flex flex-col bg-[#FAFAF7] min-h-screen lg:min-h-0">
        {/* Top Utility Navigation */}
        <header className="w-full flex items-center justify-between px-6 sm:px-10 py-6">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex cursor-pointer items-center gap-2 text-xs sm:text-[13px] font-medium text-[#5F6368] hover:text-[#111827] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to treepz.com</span>
          </button>

          <p className="text-[13px] text-[#6E6E6A]">
            New here?{' '}
            <a
              href="/signup"
              onClick={(e) => e.preventDefault()}
              className="font-semibold cursor-pointer text-[#141414] underline underline-offset-4 decoration-[#141414]/60 hover:decoration-[#141414] transition-colors"
            >
              Sign up
            </a>
          </p>
        </header>

        {/* Centered Login Form Container */}
        <main className="flex-1 flex flex-col items-center justify-center px-6 sm:px-10 pb-14 pt-2">
          <div className="w-full max-w-[400px]">
            {/* Heading */}
            <div className={`mb-7 ${isLoaded ? 'animate-slide-up' : 'opacity-0'}`}>
              <h2 className="text-[30px] font-bold tracking-[-0.025em] text-[#141414] leading-tight mb-1.5">
                Log in
              </h2>
              <p className="text-[14px] text-[#6E6E6A]">
                Treepz Staff Bus, for companies and their employees.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Work Email Field */}
              <div className={isLoaded ? 'animate-slide-up-delay-1' : 'opacity-0'}>
                <label
                  htmlFor="work-email"
                  className="block text-[12px] font-semibold text-[#2A2A27] mb-1.5"
                >
                  Work email
                </label>
                <input
                  id="work-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full h-[46px] px-4 rounded-xl bg-white border border-[#E5E5DF] text-[14px] text-[#141414] placeholder:text-[#9A9A95] focus:outline-none focus:border-[#FFC843] focus:ring-4 focus:ring-[#FFC843]/15 transition-all"
                />
              </div>

              {/* Password Field */}
              <div className={isLoaded ? 'animate-slide-up-delay-2' : 'opacity-0'}>
                <label
                  htmlFor="password"
                  className="block text-[12px] font-semibold text-[#2A2A27] mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Your password"
                    className="w-full h-[46px] pl-4 pr-16 rounded-xl bg-white border border-[#E5E5DF] text-[14px] text-[#141414] placeholder:text-[#9A9A95] focus:outline-none focus:border-[#FFC843] focus:ring-4 focus:ring-[#FFC843]/15 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[12px] font-semibold text-[#5E5E59] hover:text-[#141414] transition-colors select-none"
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {/* Primary Submit Button */}
              <div className={`pt-2 ${isLoaded ? 'animate-slide-up-delay-3' : 'opacity-0'}`}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-[48px] rounded-full bg-[#FFC843] hover:bg-[#F5BD33] active:scale-[0.99] text-[#141414] text-[14px] font-semibold transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)] disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Logging in...' : 'Log in'}
                </button>
              </div>
            </form>

            {/* Invite Link */}
            <p
              className={`text-center text-[13px] text-[#6E6E6A] mt-5 ${
                isLoaded ? 'animate-slide-up-delay-4' : 'opacity-0'
              }`}
            >
              Got an invite from your HR team?{' '}
              <Link
                href="/signup"
                onClick={(e) => e.preventDefault()}
                className="font-semibold text-[#141414] underline underline-offset-4 decoration-[#141414]/60 hover:decoration-[#141414] transition-colors"
              >
                Join your company
              </Link>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}