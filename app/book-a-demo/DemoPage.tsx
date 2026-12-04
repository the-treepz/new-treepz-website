"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useMemo, useRef, useState } from "react";
import DemoConfirmation from "./DemoConfirmation";
import DemoDetailsStep, { contactFields, type DemoFormValues } from "./DemoDetailsStep";
import DemoScheduleStep, { type CalendarMode, type MeetingMode } from "./DemoScheduleStep";
import { dateKey, formatDemoDate, fromDateKey } from "./demo-date";
import { demoProducts } from "./demo-data";
import { useRequest } from "@/lib/useRequest";
import toast from "react-hot-toast";

const contactKeys = contactFields.map((field) => field.key);
const weekdays = [1, 2, 3, 4, 5, 6, 0];
const weekdayCodes = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
const times = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30"];

export default function DemoPage({ initialProduct }: { initialProduct?: string }) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [slug, setSlug] = useState(
    demoProducts.some((product) => product.slug === initialProduct) ? initialProduct! : "school",
  );
  const [step, setStep] = useState<1 | 2>(1);
  const [values, setValues] = useState<DemoFormValues>({});
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [calendarMode, setCalendarMode] = useState<CalendarMode>("single");
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [rangeStart, setRangeStart] = useState<string | null>(null);
  const [selectedWeekdays, setSelectedWeekdays] = useState<number[]>([]);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [meetingMode, setMeetingMode] = useState<MeetingMode | null>(null);
  const [error, setError] = useState("");
  const [requestReady, setRequestReady] = useState(false);
  const [emailUrl, setEmailUrl] = useState("");
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const product = demoProducts.find((item) => item.slug === slug) ?? demoProducts[2];
  const monthLabel = visibleMonth.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const isCurrentMonth =
    visibleMonth.getFullYear() === new Date().getFullYear() &&
    visibleMonth.getMonth() === new Date().getMonth();

  function chooseProduct(nextSlug: string) {
    if (nextSlug === slug) return;
    setSlug(nextSlug);
    setValues((current) =>
      Object.fromEntries(Object.entries(current).filter(([key]) => contactKeys.includes(key))),
    );
    setStep(1);
    setNotes("");
    setCalendarMode("single");
    setSelectedDates([]);
    setRangeStart(null);
    setSelectedWeekdays([]);
    setSelectedTime(null);
    setMeetingMode(null);
    setError("");
    setRequestReady(false);
    router.replace(`/book-a-demo?product=${nextSlug}`, { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateValue(key: string, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setError("");
  }

  function goToScheduling() {
    if (!formRef.current?.reportValidity()) return;
    setStep(2);
    setError("");
  }

  function chooseCalendarMode(mode: CalendarMode) {
    setCalendarMode(mode);
    setSelectedDates([]);
    setRangeStart(null);
    setSelectedWeekdays([]);
    setError("");
  }

  function chooseDay(date: Date) {
    const key = dateKey(date);
    if (key < dateKey(new Date())) return;

    if (calendarMode === "single") {
      setSelectedDates([key]);
    } else if (calendarMode === "range") {
      if (!rangeStart) {
        setRangeStart(key);
        setSelectedDates([key]);
      } else {
        const first = fromDateKey(rangeStart);
        const start = first <= date ? first : date;
        const end = first <= date ? date : first;
        const selected: string[] = [];
        for (const cursor = new Date(start); cursor <= end; cursor.setDate(cursor.getDate() + 1)) {
          selected.push(dateKey(cursor));
        }
        setSelectedDates(selected);
        setRangeStart(null);
      }
    } else {
      setSelectedDates((current) =>
        current.includes(key) ? current.filter((value) => value !== key) : [...current, key].sort(),
      );
    }

    setError("");
  }

  function getWeekdaysForMonth(month: Date, selected: number[]) {
    const today = dateKey(new Date());
    const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const dates: string[] = [];
    for (let day = 1; day <= days; day += 1) {
      const date = new Date(month.getFullYear(), month.getMonth(), day);
      if (dateKey(date) >= today && selected.includes(date.getDay())) dates.push(dateKey(date));
    }
    return dates;
  }

  function selectWeekday(weekday: number) {
    const next = selectedWeekdays.includes(weekday)
      ? selectedWeekdays.filter((day) => day !== weekday)
      : [...selectedWeekdays, weekday];
    setSelectedWeekdays(next);
    setSelectedDates(getWeekdaysForMonth(visibleMonth, next));
    setError("");
  }

  function toggleEveryDay() {
    const next = selectedWeekdays.length === 7 ? [] : weekdays;
    setSelectedWeekdays(next);
    setSelectedDates(next.length ? getWeekdaysForMonth(visibleMonth, next) : []);
    setError("");
  }

  function changeMonth(monthOffset: number) {
    const nextMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + monthOffset, 1);
    setVisibleMonth(nextMonth);
    if (calendarMode === "recurring" && selectedWeekdays.length) {
      setSelectedDates(getWeekdaysForMonth(nextMonth, selectedWeekdays));
    }
  }

  function clearDates() {
    setSelectedDates([]);
    setRangeStart(null);
    setSelectedWeekdays([]);
  }

  function makeRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 1) {
      goToScheduling();
      return;
    }

    if (!selectedDates.length || !selectedTime) {
      setError("Choose at least one day and a time for your demo.");
      return;
    }
    setLoading(true);
useRequest({
  path: "submit-demo-request",
  method: "POST",
  requestType:"json",
  payload: {
    full_name:values.full_name,
    role:values.role,
    operation_name:values.org.trim(),
    number_of_riders:values.staff,
    number_of_vehicle:values.buses,
    pickup_areas:values.sites,
    phone:values.phone,
    work_email:values.work_email,
    time:selectedTime,
    dates:selectedDates.join(","),
    segment:product.group,
    meta:Object.assign(values,{calendarMode,rangeStart,selectedWeekdays,meetingMode}),
  },
  toast:"none"
}).then((res) => {
    setLoading(false);
    setRequestReady(res.status);
    setError("");
    if(res.status) {
      toast.success(res.message);
    } else {
      toast.error(res.message);
    }
})
  }

  function resetRequest() {
    setRequestReady(false);
    setStep(1);
    setSelectedDates([]);
    setRangeStart(null);
    setSelectedWeekdays([]);
    setSelectedTime(null);
    setMeetingMode(null);
    setNotes("");
    setError("");
  }

  const googleCalendarUrl = useMemo(() => {
    if (!selectedDates.length || !selectedTime) return "https://calendar.google.com/calendar/r";
    const [hour, minute] = selectedTime.split(":").map(Number);
    const start = fromDateKey(selectedDates[0]);
    start.setHours(hour, minute, 0, 0);
    const end = new Date(start.getTime() + 30 * 60 * 1000);
    const formatCalendarDate = (date: Date) =>
      `${dateKey(date).replaceAll("-", "")}T${String(date.getHours()).padStart(2, "0")}${String(
        date.getMinutes(),
      ).padStart(2, "0")}00`;
    const query = new URLSearchParams({
      action: "TEMPLATE",
      text: `Treepz demo: ${product.name}`,
      dates: `${formatCalendarDate(start)}/${formatCalendarDate(end)}`,
      ctz: "Africa/Lagos",
      details: `30-minute demo of ${product.name} with the Treepz team.`,
      add: "marketing@treepz.com",
    });

    if (selectedDates.length > 1) {
      const lastDate = `${selectedDates[selectedDates.length - 1].replaceAll("-", "")}T235959`;
      if (calendarMode === "range") {
        query.set("recur", `RRULE:FREQ=DAILY;UNTIL=${lastDate}`);
      } else if (calendarMode === "recurring" && selectedWeekdays.length) {
        const recurrenceDays = selectedWeekdays.map((weekday) => weekdayCodes[weekday]).join(",");
        query.set("recur", `RRULE:FREQ=WEEKLY;BYDAY=${recurrenceDays};UNTIL=${lastDate}`);
      } else {
        query.set(
          "recur",
          `RDATE;VALUE=DATE:${selectedDates
            .slice(1)
            .map((date) => date.replaceAll("-", ""))
            .join(",")}`,
        );
      }
    }

    return `https://calendar.google.com/calendar/render?${query.toString()}`;
  }, [calendarMode, product.name, selectedDates, selectedTime, selectedWeekdays]);

  return (
    <main className="bg-[#0a0a0a] text-white">
      <section className="relative flex min-h-screen items-end overflow-hidden" data-theme="dark">
        <img
          key={product.slug}
          src={`/assets/products/${product.slug}.jpg`}
          alt={product.alt}
          className="absolute inset-0 h-full w-full object-cover object-[center_45%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.92)_0%,rgba(10,10,10,0.6)_45%,rgba(10,10,10,0.35)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.5)_0%,transparent_30%,transparent_60%,#0a0a0a_100%)]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(191,217,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(191,217,255,0.05)_1px,transparent_1px)] bg-[size:96px_96px] [mask-image:linear-gradient(90deg,#000_0%,transparent_60%)]"
        />

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] items-end gap-[clamp(32px,5vw,72px)] px-[clamp(20px,5vw,72px)] pb-[72px] pt-[128px]">
          <div className="flex flex-col gap-7">
            <div className="flex flex-wrap gap-1.5 self-start rounded-[18px] border border-white/10 bg-white/5 p-1.5 backdrop-blur-2xl">
              {demoProducts.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  aria-pressed={slug === item.slug}
                  onClick={() => chooseProduct(item.slug)}
                  className={`cursor-pointer rounded-xl border-0 px-3 py-2.5 font-[var(--mono)] text-[11px] tracking-[0.14em] transition-colors duration-500 ${
                    slug === item.slug ? "bg-[#ffc044] text-[#0a0a0a]" : "bg-transparent text-[#d8d8d4] hover:text-white"
                  }`}
                >
                  {item.group}
                </button>
              ))}
            </div>

            <div key={product.slug} className="flex flex-col gap-[22px]">
              <span className="font-[var(--mono)] text-xs tracking-[0.18em] text-[#ffc044]">
                {product.n} · BOOK A DEMO · {product.group}
              </span>
              <h1 className="m-0 max-w-3xl font-[var(--sans)] text-[clamp(44px,6vw,92px)] font-semibold leading-[0.96] tracking-[-0.045em] [text-wrap:balance]">
                {product.name}
              </h1>
              <p className="m-0 max-w-[540px] text-[clamp(17px,1.4vw,19px)] leading-[1.55] text-white/90 [text-wrap:pretty]">
                {product.pitch}
              </p>
              <ul className="mt-1.5 flex list-none flex-col gap-2.5 p-0">
                {product.points.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-[15px]">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ffc044] text-[11px] font-bold text-[#0a0a0a]">
                      ✓
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <span className="font-[var(--mono)] text-[11px] tracking-[0.14em] text-[#8a8a86]">
                30 MIN · VIDEO OR ON SITE IN LAGOS · NO COMMITMENT
              </span>
            </div>
          </div>

          <div className="relative rounded-[28px] border border-white/[0.12] bg-[rgba(14,14,14,0.62)] p-[clamp(22px,2.6vw,32px)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_40px_80px_rgba(0,0,0,0.45)] backdrop-blur-[24px] backdrop-saturate-[140%]">
            {requestReady ? (
              <DemoConfirmation
                product={product}
                values={values}
                selectedDates={selectedDates}
                selectedTime={selectedTime ?? ""}
                meetingMode={meetingMode}
                emailUrl={emailUrl}
                onReset={resetRequest}
              />
            ) : (
            <form 
            ref={formRef}
             onSubmit={makeRequest} className="flex flex-col gap-[18px]">
              <div className="flex items-center justify-between">
                <span className="font-[var(--sans)] text-[22px] font-semibold tracking-[-0.02em]">Book your demo</span>
                <span className="font-[var(--mono)] text-[11px] tracking-[0.14em] text-[#bfd9ff]">
                  STEP {step} / 2
                </span>
              </div>
              <div className="h-0.5 overflow-hidden rounded-sm bg-white/10">
                <div
                  className="h-full bg-[#ffc044] shadow-[0_0_12px_#ffc044] transition-[width] duration-700"
                  style={{ width: step === 1 ? "50%" : "100%" }}
                />
              </div>

              {step === 1 ? (
                <DemoDetailsStep
                  fields={product.fields}
                  values={values}
                  error={error}
                  onChange={updateValue}
                  onNext={goToScheduling}
                />
              ) : (
                <DemoScheduleStep
                  calendarMode={calendarMode}
                  monthLabel={monthLabel}
                  visibleMonth={visibleMonth}
                  isCurrentMonth={isCurrentMonth}
                  selectedDates={selectedDates}
                  rangeStart={rangeStart}
                  selectedWeekdays={selectedWeekdays}
                  selectedTime={selectedTime}
                  meetingMode={meetingMode}
                  notes={notes}
                  notesPlaceholder={product.notesPlaceholder}
                  error={error}
                  googleCalendarUrl={googleCalendarUrl}
                  onCalendarModeChange={chooseCalendarMode}
                  onDaySelect={chooseDay}
                  onWeekdaySelect={selectWeekday}
                  onEveryDayToggle={toggleEveryDay}
                  onMonthChange={changeMonth}
                  onClearDates={clearDates}
                  onTimeSelect={(time) => {
                    setSelectedTime(time);
                    setError("");
                  }}
                  onMeetingModeSelect={(mode) => setMeetingMode(meetingMode === mode ? null : mode)}
                  onNotesChange={setNotes}
                  onBack={() => {
                    setStep(1);
                    setError("");
                  }}
                  loading={loading}
                />
              )}
            </form>
            )}
          </div>
        </div>
      </section>

      <section
        className="px-[clamp(20px,5vw,72px)] py-[clamp(72px,10vw,140px)]"
        data-theme="dark"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-10">
          <div className="flex items-center gap-3.5 font-[var(--mono)]">
            <span className="text-xs tracking-[0.18em] text-[#ffc044]">IN 30 MINUTES</span>
            <span className="h-px flex-1 bg-[#2a2a2a]" />
          </div>
          <h2
            key={product.slug}
            className="m-0 max-w-[900px] font-[var(--sans)] text-[clamp(36px,4.6vw,68px)] font-semibold leading-none tracking-[-0.04em]"
          >
            {product.demoTitle}
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-4">
            {product.steps.map((item, index) => (
              <article
                key={item.title}
                className="flex flex-col gap-3.5 rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-[border-color,transform] duration-700 hover:-translate-y-1.5 hover:border-[#ffc044]/60"
              >
                <span className="font-[var(--mono)] text-[11px] tracking-[0.16em] text-[#bfd9ff]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="m-0 font-[var(--sans)] text-2xl font-semibold tracking-[-0.02em]">{item.title}</h3>
                <p className="m-0 text-[15px] leading-[1.55] text-[#b8b8b4]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="px-[clamp(20px,5vw,72px)] pb-[clamp(72px,10vw,140px)]"
        data-theme="dark"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center gap-3.5 font-[var(--mono)]">
            <span className="text-xs tracking-[0.18em] text-[#8a8a86]">OTHER PRODUCTS</span>
            <span className="h-px flex-1 bg-[#2a2a2a]" />
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,240px),1fr))] gap-3">
            {demoProducts
              .filter((item) => item.slug !== product.slug)
              .map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => chooseProduct(item.slug)}
                  className="group relative h-[180px] cursor-pointer overflow-hidden rounded-[20px] border border-[#1e1e1e] bg-[#111111] p-0 text-left transition-colors hover:border-[rgba(255,192,68,0.6)]"
                >
                  <img
                    src={`/assets/products/${item.slug}.jpg`}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-[0.55]"
                  />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0)_30%,rgba(10,10,10,0.9)_100%)]" />
                  <span className="absolute bottom-[14px] left-4 right-4 flex flex-col gap-1">
                    <span className="font-[var(--mono)] text-[10px] tracking-[0.16em] text-[#ffc044]">
                      {item.group}
                    </span>
                    <span className="font-[var(--sans)] text-lg font-semibold tracking-[-0.01em] text-white">{item.name}</span>
                  </span>
                </button>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
