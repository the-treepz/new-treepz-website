import { type DemoProduct } from "./demo-data";
import { formatDemoDate } from "./demo-date";
import { type DemoFormValues } from "./DemoDetailsStep";
import { type MeetingMode } from "./DemoScheduleStep";

export default function DemoConfirmation({
  product,
  values,
  selectedDates,
  selectedTime,
  meetingMode,
  emailUrl,
  onReset,
}: {
  product: DemoProduct;
  values: DemoFormValues;
  selectedDates: string[];
  selectedTime: string;
  meetingMode: MeetingMode | null;
  emailUrl: string;
  onReset: () => void;
}) {
  const summary = [
    { label: "Product", value: product.name },
    { label: product.fields[0].label, value: values[product.fields[0].key] || "—" },
    {
      label: "When",
      value: `${selectedDates.map(formatDemoDate).join(", ")}, ${selectedTime} WAT`,
    },
    { label: "How", value: meetingMode || "To be agreed" },
    { label: "Confirmation to", value: values.email || "—" },
  ];

  return (
    <div className="flex flex-col gap-[18px]">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ffc044] text-2xl font-bold text-[#0a0a0a] shadow-[0_0_40px_rgba(255,192,68,0.5)]">
        ✓
      </span>
      <span className="font-[var(--sans)] text-[30px] font-semibold leading-[1.05] tracking-[-0.03em]">
        Request received.
      </span>
      <p className="m-0 text-[15px] leading-[1.55] text-[#b8b8b4]">
        We&apos;ll confirm your {product.name} demo by email within one working day.
      </p>
      <div className="flex flex-col border-t border-white/[0.08]">
        {summary.map((item) => (
          <div
            key={item.label}
            className="flex justify-between gap-4 border-b border-white/[0.08] py-3 text-sm"
          >
            <span className="text-[#8a8a86]">{item.label}</span>
            <span className="text-right">{item.value}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2.5">
        <a
          href={emailUrl}
          className="rounded-full bg-[#ffc044] px-[22px] py-3.5 text-[15px] font-semibold text-[#0a0a0a] transition-colors hover:bg-[#ffcf6b]"
        >
          Email the details too
        </a>
        <button
          type="button"
          onClick={onReset}
          className="cursor-pointer rounded-full border border-white/20 bg-transparent px-[22px] py-3.5 text-[15px] font-medium text-white"
        >
          Book another
        </button>
      </div>
    </div>
  );
}
