import { type DemoField } from "./demo-data";

export type DemoFormValues = Record<string, string>;

export const contactFields: DemoField[] = [
  { key: "name", label: "Full name", type: "text", placeholder: "e.g. Adaeze Okafor", required: true },
  { key: "role", label: "Your role", type: "text", placeholder: "e.g. Operations lead" },
  { key: "phone", label: "Phone", type: "tel", placeholder: "+234" },
  { key: "email", label: "Work email", type: "email", placeholder: "you@company.com", required: true },
];

export default function DemoDetailsStep({
  fields,
  values,
  error,
  onChange,
  onNext,
}: {
  fields: readonly DemoField[];
  values: DemoFormValues;
  error: string;
  onChange: (key: string, value: string) => void;
  onNext: () => void;
}) {
  return (
    <div className="flex flex-col gap-3.5">
      <FieldGroup title="ABOUT YOUR OPERATION" fields={fields} values={values} onChange={onChange} />
      <FieldGroup title="YOUR DETAILS" fields={contactFields} values={values} onChange={onChange} />
      {error && (
        <p role="alert" className="m-0 text-[13px] text-[#ffc044]">
          {error}
        </p>
      )}
      <button
        type="button"
        onClick={onNext}
        className="mt-1.5 h-[54px] cursor-pointer rounded-full border-0 bg-[#ffc044] text-base font-semibold text-[#0a0a0a] shadow-[0_0_30px_rgba(255,192,68,0.35)] transition-colors hover:bg-[#ffcf6b]"
      >
        Choose a time <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}

function FieldGroup({
  title,
  fields,
  values,
  onChange,
}: {
  title: string;
  fields: readonly DemoField[];
  values: DemoFormValues;
  onChange: (key: string, value: string) => void;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-3.5">
      <span className="font-[var(--mono)] text-[11px] tracking-[0.14em] text-[#8a8a86]">{title}</span>
      <div className="grid grid-cols-2 gap-3">
        {fields.map((field) => (
          <label key={field.key} className={`flex min-w-0 flex-col gap-1.5 ${field.required ? "col-span-2" : ""}`}>
            <span className="text-[13px] text-[#d8d8d4]">{field.label}</span>
            <input
              name={field.key}
              type={field.type}
              value={values[field.key] ?? ""}
              onChange={(event) => onChange(field.key, event.target.value)}
              placeholder={field.placeholder}
              required={field.required}
              min={field.type === "number" ? 0 : undefined}
              className="h-12 min-w-0 rounded-xl border border-white/[0.12] bg-black/35 px-3.5 text-[15px] text-white outline-none placeholder:text-[#6e6e6a] focus:border-[#ffc044]"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
