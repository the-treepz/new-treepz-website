import { handleInput, handleInvalid } from "@/lib/utils";
import { dateKey } from "./demo-date";
import Loading from "./Loading";

const times = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30"];
const weekdays = [
  { label: "MON", value: 1 },
  { label: "TUE", value: 2 },
  { label: "WED", value: 3 },
  { label: "THU", value: 4 },
  { label: "FRI", value: 5 },
  { label: "SAT", value: 6 },
  { label: "SUN", value: 0 },
];

export type CalendarMode = "single" | "recurring" | "range";
export type MeetingMode = "Online" | "On site";

type Props = {
  calendarMode: CalendarMode;
  monthLabel: string;
  visibleMonth: Date;
  isCurrentMonth: boolean;
  selectedDates: string[];
  rangeStart: string | null;
  selectedWeekdays: number[];
  selectedTime: string | null;
  meetingMode: MeetingMode | null;
  notes: string;
  notesPlaceholder: string;
  error: string;
  googleCalendarUrl: string;
  onCalendarModeChange: (mode: CalendarMode) => void;
  onDaySelect: (date: Date) => void;
  onWeekdaySelect: (weekday: number) => void;
  onEveryDayToggle: () => void;
  onMonthChange: (offset: number) => void;
  onClearDates: () => void;
  onTimeSelect: (time: string) => void;
  onMeetingModeSelect: (mode: MeetingMode) => void;
  onNotesChange: (notes: string) => void;
  onBack: () => void;
  loading: boolean;
};

export default function DemoScheduleStep({
  calendarMode,
  monthLabel,
  visibleMonth,
  isCurrentMonth,
  selectedDates,
  rangeStart,
  selectedWeekdays,
  selectedTime,
  meetingMode,
  notes,
  notesPlaceholder,
  error,
  googleCalendarUrl,
  onCalendarModeChange,
  onDaySelect,
  onWeekdaySelect,
  onEveryDayToggle,
  onMonthChange,
  onClearDates,
  onTimeSelect,
  onMeetingModeSelect,
  onNotesChange,
  onBack,
  loading,
}: Props) {
  const todayKey = dateKey(new Date());
  const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();
  const firstDayOffset = (new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1).getDay() + 6) % 7;
  const calendarCells = [
    ...Array.from({ length: firstDayOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => {
      return new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), index + 1);
    }),
  ];

  return (
    <div className="flex flex-col gap-3.5">
     <div className="relative"> 
      <span className="font-[var(--mono)] text-[11px] tracking-[0.14em] text-[#8a8a86]">PICK YOUR DAYS</span>
     {selectedWeekdays.length === 0 ||selectedDates.length === 0 && <input 
        type="text"
        placeholder="Enter a date"
        value={rangeStart ?? ""}
        onChange={(event) => {
          let value = event.target.value;
        }}
        onBlur={()=>{
        }}
        onInvalid={(e) => handleInvalid(e, "Date is required.")}
        onInput={(e) => handleInput(e)}
      className="absolute bottom-0 left-0 opacity-0 w-[1px] h-[1px]"
      required={true}
      />}
      </div>
        
      <div className="flex gap-1 rounded-[14px] border border-white/10 bg-black/35 p-1">
        {(
          [
            ["single", "Single day"],
            ["recurring", "Recurring"],
            ["range", "Date range"],
          ] as const
        ).map(([mode, label]) => (
          <button
            key={mode}
            type="button"
            aria-pressed={calendarMode === mode}
            onClick={() => onCalendarModeChange(mode)}
            className={`h-[38px] flex-1 cursor-pointer rounded-[10px] border-0 px-1 text-[11px] font-medium transition-colors sm:text-[13px] ${
              calendarMode === mode
                ? "bg-[#ffc044] text-[#0a0a0a]"
                : "bg-transparent text-[#d8d8d4] hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      
      
      {calendarMode === "recurring" && (
        <div className="flex flex-col gap-2">
          <span className="text-[13px] text-[#b8b8b4]">
            Repeat every — we&apos;ll select each one for the rest of {monthLabel}
          </span>
          <div className="grid grid-cols-7 gap-1.5">
            {weekdays.map((weekday) => (
              <button
                key={weekday.value}
                type="button"
                aria-pressed={selectedWeekdays.includes(weekday.value)}
                onClick={() => onWeekdaySelect(weekday.value)}
                className={`h-9 cursor-pointer rounded-[10px] border px-0.5 font-[var(--mono)] text-[10px] tracking-[0.05em] transition-colors sm:text-[11px] ${
                  selectedWeekdays.includes(weekday.value)
                    ? "border-[#ffc044] bg-[#ffc044] text-[#0a0a0a]"
                    : "border-white/10 bg-black/35 text-white hover:border-[#ffc044]/60"
                }`}
              >
                {weekday.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onEveryDayToggle}
            className="h-[34px] self-start cursor-pointer rounded-full border border-white/15 bg-black/35 px-3.5 text-[13px] text-white hover:border-[#ffc044]/60"
          >
            {selectedWeekdays.length === 7 ? "Clear every day" : "Every day"}
          </button>
        </div>
      )}

      {calendarMode === "range" && (
        <span className="text-[13px] text-[#b8b8b4]">
          {rangeStart ? "Now pick the last day." : "Pick the first day, then the last day."}
        </span>
      )}

      <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/30 p-3">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onMonthChange(-1)}
            disabled={isCurrentMonth}
            aria-label="Previous month"
            className="h-[34px] w-[34px] rounded-[10px] border border-white/10 bg-transparent text-base text-white disabled:cursor-not-allowed disabled:opacity-30"
          >
            ‹
          </button>
          <span className="font-[var(--sans)] text-base font-semibold">{monthLabel}</span>
          <button
            type="button"
            onClick={() => onMonthChange(1)}
            aria-label="Next month"
            className="h-[34px] w-[34px] rounded-[10px] border border-white/10 bg-transparent text-base text-white"
          >
            ›
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((day) => (
            <span
              key={day}
              className="py-1 text-center font-[var(--mono)] text-[9px] tracking-[0.08em] text-[#6e6e6a] sm:text-[10px]"
            >
              {day}
            </span>
          ))}
          {calendarCells.map((date, index) => {
            if (!date) return <span key={`empty-${index}`} />;
            const key = dateKey(date);
            const isSelected = selectedDates.includes(key);
            const isToday = key === todayKey;
            const isPast = key < todayKey;
            return (
              <button
                key={key}
                type="button"
                disabled={isPast}
                aria-pressed={isSelected}
                aria-label={date.toLocaleDateString("en-GB", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
                onClick={() => onDaySelect(date)}
                className={`h-9 rounded-[10px] border text-sm transition-colors sm:h-10 ${
                  isSelected
                    ? "border-[#ffc044] bg-[#ffc044] font-semibold text-[#0a0a0a]"
                    : isToday
                      ? "border-[#ffc044]/60 bg-white/[0.03] text-white"
                      : "border-transparent bg-white/[0.03] text-white hover:border-white/20"
                } ${isPast ? "cursor-default opacity-25" : "cursor-pointer"}`}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
        <div className="flex items-center justify-between gap-2 text-[13px] text-[#b8b8b4]">
          <span>
            {selectedDates.length
              ? `${selectedDates.length} day${selectedDates.length === 1 ? "" : "s"} selected`
              : "No days selected yet"}
          </span>
          {selectedDates.length > 0 && (
            <button
              type="button"
              onClick={onClearDates}
              className="cursor-pointer border-0 bg-transparent py-1 text-[#ffc044]"
            >
              Clear
            </button>
          )}
        </div>
      </div>
      <div className="relative">
       {!selectedTime && <input 
        type="text"
        placeholder="Enter a time"
        value={rangeStart ?? ""}
        onChange={(event) => {
          let value = event.target.value;
        }}
        onBlur={()=>{
        }}
        onInvalid={(e) => handleInvalid(e, "Time is required.")}
        onInput={(e) => handleInput(e)}
      className="absolute bottom-0 left-0 opacity-0 w-[1px] h-[1px]"
      required={true}
      />}
      <span className="mt-1 font-[var(--mono)] text-[11px] tracking-[0.14em] text-[#8a8a86]">PICK A TIME (WAT)</span>

      </div>
      <div className="grid grid-cols-3 gap-2">
        {times.map((time) => (
          <button
            key={time}
            type="button"
            aria-pressed={selectedTime === time}
            onClick={() => onTimeSelect(time)}
            className={`h-11 cursor-pointer rounded-xl border text-sm font-medium transition-colors ${
              selectedTime === time
                ? "border-[#ffc044] bg-[#ffc044] text-[#0a0a0a]"
                : "border-white/10 bg-black/35 text-white hover:border-[#ffc044]/60"
            }`}
          >
            {time}
          </button>
        ))}
      </div>
  <div className="relative">
      <span className="mt-1 font-[var(--mono)] text-[11px] tracking-[0.14em] text-[#8a8a86]">
        HOW WOULD YOU LIKE TO MEET (OPTIONAL)
      </span>
      
      </div>
      <div className="grid grid-cols-2 gap-2">
        {(["Online", "On site"] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            aria-pressed={meetingMode === mode}
            onClick={() => onMeetingModeSelect(mode)}
            className={`flex h-12 cursor-pointer flex-col items-center justify-center rounded-xl border text-sm font-medium transition-colors ${
              meetingMode === mode
                ? "border-[#ffc044] bg-[#ffc044] text-[#0a0a0a]"
                : "border-white/10 bg-black/35 text-white hover:border-[#ffc044]/60"
            }`}
          >
            <span>{mode}</span>
            <span className="text-[11px] opacity-70">{mode === "Online" ? "Video call" : "Lagos"}</span>
          </button>
        ))}
      </div>
      {meetingMode === "Online" && (
        <a
          href={googleCalendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-2 rounded-xl border border-[#ffc044]/40 bg-[#ffc044]/[0.08] px-3.5 py-3 text-[13px] text-white hover:border-[#ffc044]"
        >
          <span>
            {selectedDates.length
              ? "Add this demo to your Google Calendar"
              : "Open Google Calendar (pick your days first to pre-fill it)"}
          </span>
          <span className="font-semibold text-[#ffc044]">Open ↗</span>
        </a>
      )}
      {meetingMode === "On site" && (
        <a
          href="tel:+2347070008234"
          className="flex items-center justify-between gap-2 rounded-xl border border-[#ffc044]/40 bg-[#ffc044]/[0.08] px-3.5 py-3 text-[13px] text-white hover:border-[#ffc044]"
        >
          <span>Call us to agree a meeting point</span>
          <span className="whitespace-nowrap font-semibold text-[#ffc044]">+234 707 000 8234</span>
        </a>
      )}
      <label className="flex flex-col gap-1.5">
        <span className="text-[13px] text-[#d8d8d4]">Anything we should know? (optional)</span>
        <textarea
          value={notes}
          onChange={(event) => onNotesChange(event.target.value)}
          rows={3}
          placeholder={notesPlaceholder}
          className="resize-y rounded-xl border border-white/10 bg-black/35 px-3.5 py-3 text-[15px] text-white outline-none placeholder:text-[#6e6e6a] focus:border-[#ffc044]"
        />
      </label>
      {error && (
        <p role="alert" className="m-0 text-[13px] text-[#ffc044]">
          {error}
        </p>
      )}
      <div className="mt-1.5 flex gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className="h-[54px] cursor-pointer rounded-full border border-white/20 bg-transparent px-[22px] text-base font-medium text-white"
        >
          ← Back
        </button>
        <button
          type="submit"
          disabled={loading}
          className="h-[54px] flex items-center justify-center gap-2 flex-1 cursor-pointer rounded-full border-0 bg-[#ffc044] px-3 text-sm font-semibold text-[#0a0a0a] shadow-[0_0_30px_rgba(255,192,68,0.35)] transition-colors hover:bg-[#ffcf6b] sm:text-base"
        >
          {loading && <Loading modal={false} />}
          <span>{loading ? "Submitting..." : " Schedule demo"}</span>
        </button>
      </div>
    </div>
  );
}
