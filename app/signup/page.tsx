"use client"
import React, { useState, useEffect, FormEvent } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type OnboardingStep = 'role' | 'company-setup' | 'work-location' | 'choose-routes' | 'employee-invite';
type UserRole = 'company' | 'employee' | null;

interface CompanyFormData {
  fullName: string;
  jobTitle: string;
  workEmail: string;
  companyName: string;
  password: string;
}

interface OfficeData {
  officeName: string;
  officeAddress: string;
  workStarts: string;
  workEnds: string;
  employeeCount: string;
}

interface BusRoute {
  id: string;
  origin: string;
  stops: string;
  meta: string;
}

export default function SignUpPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [step, setStep] = useState<OnboardingStep>('role');
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Company setup form state
  const [formData, setFormData] = useState<CompanyFormData>({
    fullName: '',
    jobTitle: '',
    workEmail: '',
    companyName: '',
    password: '',
  });

  // Step 2: Office & work schedule state
  const [officeData, setOfficeData] = useState<OfficeData>({
    officeName: '',
    officeAddress: '',
    workStarts: '8:00 AM',
    workEnds: '5:00 PM',
    employeeCount: '51–200',
  });

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>('');
  const [selectedRoutes, setSelectedRoutes] = useState<string[]>(['ajah', 'ikeja']);
  const [inviteEmail, setInviteEmail] = useState<string>('');
  const [inviteNotFoundEmail, setInviteNotFoundEmail] = useState<string | null>(null);
  const routes: BusRoute[] = [
    {
      id: 'ajah',
      origin: 'Ajah',
      stops: 'Ajah Roundabout · Abraham Adesanya · Chevron Drive · Lekki Phase 1 Gate',
      meta: 'Toyota Coaster · 30 seats · leaves Ajah Roundabout at 6:30 AM',
    },
    {
      id: 'ikeja',
      origin: 'Ikeja',
      stops: 'Ikeja Along · Ikeja City Mall · Maryland · Anthony',
      meta: 'Toyota Hiace · 14 seats · leaves Ikeja Along at 6:00 AM',
    },
    {
      id: 'surulere',
      origin: 'Surulere',
      stops: 'Ojuelegba · Adeniran Ogunsanya · Costain · Obalende',
      meta: 'Toyota Coaster · 30 seats · leaves Ojuelegba at 6:45 AM',
    },
    {
      id: 'yaba',
      origin: 'Yaba',
      stops: 'Sabo Yaba · Ebute Metta · Oyingbo · Obalende',
      meta: 'Toyota Hiace · 14 seats · leaves Sabo Yaba at 6:50 AM',
    },
    {
      id: 'gbagada',
      origin: 'Gbagada',
      stops: 'Gbagada Phase 2 · Anthony · Ilupeju · Obalende',
      meta: 'Toyota Coaster · 30 seats · leaves Gbagada Phase 2 at 6:20 AM',
    },
  ];

  // Trigger the slide-up animation on mount
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const handleSelectCompany = (): void => {
    setSelectedRole('company');
    setFormError('');
    setStep('company-setup');
  };

  const handleSelectEmployee = (): void => {
    setSelectedRole('employee');
    setFormError('');
    setInviteNotFoundEmail(null);
    setStep('employee-invite');
  };

  const handleFindInvite = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const trimmed = inviteEmail.trim();
    if (!trimmed) {
      setFormError('Enter your work email.');
      setInviteNotFoundEmail(null);
      return;
    }
    setFormError('');
    setInviteNotFoundEmail(trimmed);
  };

  const handleBackToRoles = (): void => {
    setFormError('');
    setInviteNotFoundEmail(null);
    setStep('role');
  };

  const handleInputChange = (field: keyof CompanyFormData, value: string): void => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formError) setFormError('');
  };

  const handleOfficeChange = (field: keyof OfficeData, value: string): void => {
    setOfficeData((prev) => ({ ...prev, [field]: value }));
    if (formError) setFormError('');
  };

  const handleContinue = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!formData.fullName.trim()) {
      setFormError('Enter your full name.');
      return;
    }
    if (!formData.jobTitle.trim()) {
      setFormError('Enter your job title.');
      return;
    }
    if (!formData.workEmail.trim()) {
      setFormError('Enter your work email.');
      return;
    }
    if (!formData.companyName.trim()) {
      setFormError('Enter your company name.');
      return;
    }
    if (formData.password.length < 8) {
      setFormError('Password must be at least 8 characters.');
      return;
    }
    setFormError('');
    setStep('work-location');
  };

  const handleOfficeContinue = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!officeData.officeName.trim()) {
      setFormError('Enter your office name.');
      return;
    }
    if (!officeData.officeAddress.trim()) {
      setFormError('Enter your office address.');
      return;
    }
    setFormError('');
    setStep('choose-routes');
  };

  const toggleRoute = (id: string): void => {
    setSelectedRoutes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (formError) setFormError('');
  };

  const handleCreateAccount = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (selectedRoutes.length === 0) {
      setFormError('Select at least one route.');
      return;
    }
    setFormError('');
  };
const navigate = useRouter()
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#FAF9F5] font-sans text-[#111827] overflow-hidden">
      {/* Custom Keyframes for Smooth Slide-Up Animation */}
      <style>{`
        @keyframes slideUpFade {
          0% {
            opacity: 0;
            transform: translateY(32px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slideUpFade 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-slide-up-delay-1 {
          opacity: 0;
          animation: slideUpFade 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s forwards;
        }
        .animate-slide-up-delay-2 {
          opacity: 0;
          animation: slideUpFade 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.24s forwards;
        }
        .animate-slide-up-delay-3 {
          opacity: 0;
          animation: slideUpFade 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.34s forwards;
        }
      `}</style>

      {/* Left Column: Hero Image & Branding */}
      <div className="relative w-full lg:w-[44%] min-h-[340px] lg:min-h-screen flex flex-col justify-between p-8 lg:p-10 overflow-hidden bg-[#16181A]">
        {/* Background Photo */}
        <img
           src="/assets/products/staff.jpg"
           alt="Corporate staff bus"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45 scale-105 transition-transform duration-1000"
        />

        {/* Subtle Dark Gradient Overlay for Text Readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,18,20,0.45) 0%, rgba(16,18,20,0.35) 45%, rgba(10,12,14,0.92) 100%)',
          }}
        />

        {/* Top Logo */}
        <div className="relative z-10 flex items-center">
         <Link href="/" 
          className="">
            <img src={"/assets/site/logo-white.png"}
            className='h-[26px] w-auto'
             />
          </Link>
        </div>

        {/* Bottom Copy */}
        <div className="relative z-10 mt-12 lg:mt-0 max-w-md">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F5B841] mb-3">
            STAFF BUS SOLUTION
          </p>
          {step === 'employee-invite' ? (
            <div key="hero-employee" className="animate-slide-up">
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-white leading-[1.12] tracking-tight mb-4">
                Your seat to work,
                <br />
                sorted.
              </h2>
              <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed max-w-sm">
                Your company pays for staff transport on Treepz. Join with the
                email your HR team invited.
              </p>
            </div>
          ) : step === 'company-setup' || step === 'work-location' || step === 'choose-routes' ? (
            <div key="hero-company" className="animate-slide-up">
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-white leading-[1.12] tracking-tight mb-4">
                Your staff, on time,
                <br />
                every day.
              </h2>
              <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed max-w-sm">
                Treepz assigns the buses and drivers. You see every booking,
                seat and check-in.
              </p>
            </div>
          ) : (
            <div key="hero-role" className="animate-slide-up">
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-white leading-[1.12] tracking-tight mb-4">
                Staff transport your
                <br />
                people can count on.
              </h2>
              <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed max-w-sm">
                Set up your company in minutes, invite your staff, and Treepz
                runs the buses.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Account Creation Panel */}
      <div className="flex-1 flex flex-col bg-[#FAF9F5]">
        {/* Top Navigation Bar */}
        <header className="w-full flex items-center justify-between px-6 sm:px-10 py-6">
          <button
            onClick={(e) => navigate.back()}
            className="inline-flex cursor-pointer items-center gap-2 text-xs sm:text-[13px] font-medium text-[#5F6368] hover:text-[#111827] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to treepz.com</span>
          </button>

          <p className="text-xs sm:text-[13px] text-[#6B7280]">
            {step === 'employee-invite' ? 'Already joined?' : 'Have an account?'}{' '}
            <Link
              href="/login"
              className="font-semibold cursor-pointer text-[#111827] underline underline-offset-4 hover:text-[#F5B841] transition-colors"
            >
              Log in
            </Link>
          </p>
        </header>

        {/* Centered Form Content */}
        <main className="flex-1 flex items-start sm:items-center justify-center px-6 sm:px-12 pb-16 pt-6 sm:pt-0">
          {step === 'employee-invite' ? (
            <div
              key="employee-invite-view"
              className="w-full max-w-[420px] animate-slide-up"
            >
              <h1 className="text-3xl sm:text-[32px] font-bold text-[#111827] tracking-tight mb-1.5">
                Join your company
              </h1>
              <p className="text-sm sm:text-[14px] text-[#6B7280] leading-relaxed mb-6">
                Enter the work email your invite was sent to.
              </p>

              <form onSubmit={handleFindInvite} className="space-y-4">
                <div>
                  <label className="block text-[12px] font-semibold text-[#111827] mb-1.5">
                    Work email
                  </label>
                  <input
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => {
                      setInviteEmail(e.target.value);
                      if (formError) setFormError('');
                      if (inviteNotFoundEmail) setInviteNotFoundEmail(null);
                    }}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E6E4DD] rounded-lg text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#111827] focus:ring-2 focus:ring-[#F5B841]/30 transition-colors"
                  />
                </div>

                {formError && (
                  <p className="text-[12px] font-medium text-[#C53030]">
                    {formError}
                  </p>
                )}

                {inviteNotFoundEmail && (
                  <div className="p-4 rounded-xl bg-[#FDECEC] border border-[#FAD4D4] text-[12.5px] leading-relaxed text-[#4A2525] animate-slide-up">
                    <p className="font-semibold text-[#111827] mb-0.5">
                      We couldn’t find an invite for {inviteNotFoundEmail}.
                    </p>
                    <p>
                      Staff Bus accounts are set up by your company. Ask your HR
                      team to invite this email, then try again.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-full text-[13px] font-semibold text-[#111827] bg-[#F7C244] hover:bg-[#EEB632] active:scale-[0.99] transition-all shadow-sm"
                >
                  Find my invite
                </button>
              </form>
            </div>
          ) : step === 'choose-routes' ? (
            <div
              key="choose-routes-view"
              className="w-full max-w-[440px] animate-slide-up"
            >
              {/* Step Progress Bar (3 of 3 filled) */}
              <div className="flex items-center gap-2 mb-4">
                <div className="h-[2.5px] flex-1 rounded-full bg-[#111827]" />
                <div className="h-[2.5px] flex-1 rounded-full bg-[#111827]" />
                <div className="h-[2.5px] flex-1 rounded-full bg-[#111827]" />
              </div>

              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#7D828A] mb-2">
                STEP 3 OF 3
              </p>

              <h1 className="text-3xl sm:text-[32px] font-bold text-[#111827] tracking-tight mb-1.5">
                Choose your routes
              </h1>
              <p className="text-sm sm:text-[14px] text-[#6B7280] leading-relaxed mb-5">
                Pick the Treepz routes your staff live along. You can change
                these later in Settings.
              </p>

              <form onSubmit={handleCreateAccount} className="space-y-2.5">
                {routes.map((route) => {
                  const isSelected = selectedRoutes.includes(route.id);
                  const destination =
                    officeData.officeName.trim() || 'your office';
                  return (
                    <button
                      key={route.id}
                      type="button"
                      onClick={() => toggleRoute(route.id)}
                      className={`w-full text-left flex items-center justify-between gap-3.5 px-4 py-3.5 rounded-xl border transition-all duration-150 focus:outline-none ${
                        isSelected
                          ? 'bg-[#FDFCF7] border-[#111827] ring-1 ring-[#111827]/5'
                          : 'bg-white border-[#E6E4DD] hover:border-[#C7C4BA]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-[13.5px] font-bold text-[#111827] truncate">
                          {route.origin} → {destination}
                        </p>
                        <p className="text-[11.5px] text-[#6B7280] leading-snug mt-0.5">
                          {route.stops}
                        </p>
                        <p className="text-[11px] text-[#8B9098] mt-1">
                          {route.meta}
                        </p>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-[5px] shrink-0 flex items-center justify-center border transition-colors ${
                          isSelected
                            ? 'bg-[#111827] border-[#111827] text-[#F7C244]'
                            : 'bg-white border-[#D1CFC7]'
                        }`}
                      >
                        {isSelected && (
                          <svg
                            width="11"
                            height="9"
                            viewBox="0 0 11 9"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M1 4.5L4 7.5L10 1.5"
                              stroke="currentColor"
                              strokeWidth="1.9"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </span>
                    </button>
                  );
                })}

                {/* Validation Error Message */}
                {formError && (
                  <p className="text-[12px] font-medium text-[#C53030] pt-1">
                    {formError}
                  </p>
                )}

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setFormError('');
                      setStep('work-location');
                    }}
                    className="px-5 py-3 rounded-full text-[13px] font-semibold text-[#111827] bg-white border border-[#E6E4DD] hover:border-[#C7C4BA] transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 px-6 rounded-full text-[13px] font-semibold text-[#111827] bg-[#F7C244] hover:bg-[#EEB632] active:scale-[0.99] transition-all shadow-sm"
                  >
                    Create company account
                  </button>
                </div>
              </form>
            </div>
          ) : step === 'work-location' ? (
            <div
              key="work-location-view"
              className="w-full max-w-[420px] animate-slide-up"
            >
              {/* Step Progress Bar (2 of 3 filled) */}
              <div className="flex items-center gap-2 mb-4">
                <div className="h-[2.5px] flex-1 rounded-full bg-[#111827]" />
                <div className="h-[2.5px] flex-1 rounded-full bg-[#111827]" />
                <div className="h-[2.5px] flex-1 rounded-full bg-[#E6E4DD]" />
              </div>

              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#7D828A] mb-2">
                STEP 2 OF 3
              </p>

              <h1 className="text-3xl sm:text-[32px] font-bold text-[#111827] tracking-tight mb-1.5">
                Where do your staff work?
              </h1>
              <p className="text-sm sm:text-[14px] text-[#6B7280] leading-relaxed mb-6">
                Every morning pickup ends here, and every evening drop-off
                starts here. Staff can’t change it.
              </p>

              <form onSubmit={handleOfficeContinue} className="space-y-4">
                {/* Office Name */}
                <div>
                  <label className="block text-[12px] font-semibold text-[#111827] mb-1.5">
                    Office name
                  </label>
                  <input
                    type="text"
                    value={officeData.officeName}
                    onChange={(e) => handleOfficeChange('officeName', e.target.value)}
                    placeholder="e.g. Kora House"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E6E4DD] rounded-lg text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#111827] focus:ring-2 focus:ring-[#F5B841]/30 transition-colors"
                  />
                </div>

                {/* Office Address */}
                <div>
                  <label className="block text-[12px] font-semibold text-[#111827] mb-1.5">
                    Office address
                  </label>
                  <input
                    type="text"
                    value={officeData.officeAddress}
                    onChange={(e) => handleOfficeChange('officeAddress', e.target.value)}
                    placeholder="Street, area, city"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E6E4DD] rounded-lg text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#111827] focus:ring-2 focus:ring-[#F5B841]/30 transition-colors"
                  />
                </div>

                {/* Work Starts & Ends */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#111827] mb-1.5">
                      Work starts
                    </label>
                    <select
                      value={officeData.workStarts}
                      onChange={(e) => handleOfficeChange('workStarts', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E6E4DD] rounded-lg text-[#111827] focus:outline-none focus:border-[#111827] transition-colors"
                    >
                      <option>7:00 AM</option>
                      <option>7:30 AM</option>
                      <option>8:00 AM</option>
                      <option>8:30 AM</option>
                      <option>9:00 AM</option>
                      <option>9:30 AM</option>
                      <option>10:00 AM</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#111827] mb-1.5">
                      Work ends
                    </label>
                    <select
                      value={officeData.workEnds}
                      onChange={(e) => handleOfficeChange('workEnds', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E6E4DD] rounded-lg text-[#111827] focus:outline-none focus:border-[#111827] transition-colors"
                    >
                      <option>4:00 PM</option>
                      <option>4:30 PM</option>
                      <option>5:00 PM</option>
                      <option>5:30 PM</option>
                      <option>6:00 PM</option>
                      <option>6:30 PM</option>
                      <option>7:00 PM</option>
                    </select>
                  </div>
                </div>

                <p className="text-[12px] text-[#7D828A] -mt-1">
                  The evening bus leaves 15 minutes after work ends.
                </p>

                {/* Number of Employees */}
                <div>
                  <label className="block text-[12px] font-semibold text-[#111827] mb-1.5">
                    Number of employees
                  </label>
                  <select
                    value={officeData.employeeCount}
                    onChange={(e) => handleOfficeChange('employeeCount', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E6E4DD] rounded-lg text-[#111827] focus:outline-none focus:border-[#111827] transition-colors"
                  >
                    <option>1–20</option>
                    <option>21–50</option>
                    <option>51–200</option>
                    <option>201–500</option>
                    <option>500+</option>
                  </select>
                </div>

                {/* Validation Error Message */}
                {formError && (
                  <p className="text-[12px] font-medium text-[#C53030] pt-0.5">
                    {formError}
                  </p>
                )}

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFormError('');
                      setStep('company-setup');
                    }}
                    className="px-5 py-3 rounded-full text-[13px] font-semibold text-[#111827] bg-white border border-[#E6E4DD] hover:border-[#C7C4BA] transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 px-6 rounded-full text-[13px] font-semibold text-[#111827] bg-[#F7C244] hover:bg-[#EEB632] active:scale-[0.99] transition-all shadow-sm"
                  >
                    Continue
                  </button>
                </div>
              </form>
            </div>
          ) : step === 'company-setup' ? (
            <div
              key="company-setup-view"
              className="w-full max-w-[420px] animate-slide-up"
            >
              {/* Step Progress Bar (1 of 3 filled) */}
              <div className="flex items-center gap-2 mb-4">
                <div className="h-[2.5px] flex-1 rounded-full bg-[#111827]" />
                <div className="h-[2.5px] flex-1 rounded-full bg-[#E6E4DD]" />
                <div className="h-[2.5px] flex-1 rounded-full bg-[#E6E4DD]" />
              </div>

              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#7D828A] mb-2">
                STEP 1 OF 3
              </p>

              <h1 className="text-3xl sm:text-[32px] font-bold text-[#111827] tracking-tight mb-1.5">
                Set up your company
              </h1>
              <p className="text-sm sm:text-[14px] text-[#6B7280] leading-relaxed mb-6">
                You’ll be the admin for your company’s staff transport.
              </p>

              <form onSubmit={handleContinue} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-[12px] font-semibold text-[#111827] mb-1.5">
                    Your full name
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    placeholder="e.g. Funmi Adeyemi"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E6E4DD] rounded-lg text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#111827] focus:ring-2 focus:ring-[#F5B841]/30 transition-colors"
                  />
                </div>

                {/* Job Title */}
                <div>
                  <label className="block text-[12px] font-semibold text-[#111827] mb-1.5">
                    Job title
                  </label>
                  <input
                    type="text"
                    value={formData.jobTitle}
                    onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                    placeholder="e.g. HR Manager"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E6E4DD] rounded-lg text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#111827] focus:ring-2 focus:ring-[#F5B841]/30 transition-colors"
                  />
                </div>

                {/* Work Email */}
                <div>
                  <label className="block text-[12px] font-semibold text-[#111827] mb-1.5">
                    Work email
                  </label>
                  <input
                    type="email"
                    value={formData.workEmail}
                    onChange={(e) => handleInputChange('workEmail', e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E6E4DD] rounded-lg text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#111827] focus:ring-2 focus:ring-[#F5B841]/30 transition-colors"
                  />
                </div>

                {/* Company Name */}
                <div>
                  <label className="block text-[12px] font-semibold text-[#111827] mb-1.5">
                    Company name
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                    placeholder="e.g. Kora Energy Ltd"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E6E4DD] rounded-lg text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#111827] focus:ring-2 focus:ring-[#F5B841]/30 transition-colors"
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-[12px] font-semibold text-[#111827] mb-1.5">
                    Create a password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      placeholder="At least 8 characters"
                      className="w-full px-3.5 py-2.5 pr-14 text-[14px] bg-white border border-[#E6E4DD] rounded-lg text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#111827] focus:ring-2 focus:ring-[#F5B841]/30 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[12px] font-semibold text-[#5F6368] hover:text-[#111827] transition-colors"
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                {/* Validation Error Message */}
                {formError && (
                  <p className="text-[12px] font-medium text-[#C53030] pt-0.5">
                    {formError}
                  </p>
                )}

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleBackToRoles}
                    className="px-5 py-3 rounded-full text-[13px] font-semibold text-[#111827] bg-white border border-[#E6E4DD] hover:border-[#C7C4BA] transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 px-6 rounded-full text-[13px] font-semibold text-[#111827] bg-[#F7C244] hover:bg-[#EEB632] active:scale-[0.99] transition-all shadow-sm"
                  >
                    Continue
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div key="role-selection-view" className="w-full max-w-[420px]">
              {/* Animated Heading Block */}
              <div className={isLoaded ? 'animate-slide-up' : 'opacity-0'}>
                <h1 className="text-3xl sm:text-[32px] font-bold text-[#111827] tracking-tight mb-2">
                  Create your account
                </h1>
                <p className="text-sm sm:text-[15px] text-[#6B7280] mb-7">
                  How are you joining Treepz Staff Bus?
                </p>
              </div>

              {/* Role Selection Cards */}
              <div className="space-y-3.5">
                {/* Option 1: Company Admin */}
                <button
                  type="button"
                  onClick={handleSelectCompany}
                  className={`${
                    isLoaded ? 'animate-slide-up-delay-1' : 'opacity-0'
                  } group w-full text-left flex items-start gap-4 p-4 sm:p-5 rounded-xl border bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F5B841]/40 ${
                    selectedRole === 'company'
                      ? 'border-[#111827] shadow-md ring-1 ring-[#111827]/10'
                      : 'border-[#E6E4DD] hover:border-[#C7C4BA] hover:shadow-sm'
                  }`}
                >
                  <div className="w-11 h-11 rounded-lg bg-[#F4F3EE] flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition-transform duration-200">
                    <span role="img" aria-label="Office building">
                      🏢
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[15px] font-semibold text-[#111827]">
                        I’m setting up my company
                      </h3>
                      {selectedRole === 'company' && (
                        <CheckCircle2 className="w-4 h-4 text-[#111827] shrink-0" />
                      )}
                    </div>
                    <p className="text-[13px] text-[#6B7280] leading-snug mt-1">
                      For HR and admin teams. Add your office, choose routes,
                      and invite your staff.
                    </p>
                  </div>
                </button>

                {/* Option 2: Employee with Invite */}
                <button
                  type="button"
                  onClick={handleSelectEmployee}
                  className={`${
                    isLoaded ? 'animate-slide-up-delay-2' : 'opacity-0'
                  } group w-full text-left flex items-start gap-4 p-4 sm:p-5 rounded-xl border bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F5B841]/40 ${
                    selectedRole === 'employee'
                      ? 'border-[#111827] shadow-md ring-1 ring-[#111827]/10'
                      : 'border-[#E6E4DD] hover:border-[#C7C4BA] hover:shadow-sm'
                  }`}
                >
                  <div className="w-11 h-11 rounded-lg bg-[#F4F3EE] flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition-transform duration-200">
                    <span role="img" aria-label="Bus">
                      🚌
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[15px] font-semibold text-[#111827]">
                        I’m an employee with an invite
                      </h3>
                      {selectedRole === 'employee' && (
                        <CheckCircle2 className="w-4 h-4 text-[#111827] shrink-0" />
                      )}
                    </div>
                    <p className="text-[13px] text-[#6B7280] leading-snug mt-1">
                      Your HR team invited you. Choose your stops and start
                      booking seats.
                    </p>
                  </div>
                </button>
              </div>

              {/* Footer Helper Note */}
              <p
                className={`${
                  isLoaded ? 'animate-slide-up-delay-3' : 'opacity-0'
                } text-[12px] text-[#7D828A] mt-5`}
              >
                Employees can only join once their company has invited them.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}