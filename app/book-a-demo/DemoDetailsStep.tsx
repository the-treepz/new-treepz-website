import { isValidE164, isValidEmail, validateFullName } from "@/lib/utils";
import { type DemoField } from "./demo-data";
import toast from "react-hot-toast";

export type DemoFormValues = Record<string, string>;

export const contactFields: DemoField[] = [
  { key: "name", label: "Full name", type: "text", placeholder: "e.g. Adaeze Okafor", required: true, maxLength: 120 },
  { key: "role", label: "Your role", type: "text", placeholder: "e.g. Operations lead", required: true, maxLength: 40 },
  { key: "phone", label: "Phone", type: "tel", placeholder: "+234", required: true, maxLength: 15 },
  { key: "email", label: "Work email", type: "email", placeholder: "you@company.com", required: true, maxLength: 120 },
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
              maxLength={field.maxLength}
              required={field.required}
              value={values[field.key] ?? ""}
              onChange={(event) => {
                let value = event.target.value;
                if(field.type === "number" && isNaN(Number(value)))
                {
                  value = "";
                }
                
                onChange(field.key, value)
              }}
              placeholder={field.placeholder}
              min={field.type === "number" ? 0 : undefined}
              onBlur={()=>{
                if(field.type === "email" && !isValidEmail(values[field.key]))
                {
                  onChange(field.key, "")
                  toast.error("Please enter a valid email address")
                }
                else if(field.type === "tel" && !isValidE164(values[field.key]))
                {
                  onChange(field.key, "")
                  toast.error("Please enter a valid phone number")
                }
                else if(field.type === "text" && field.label === "Full name")
                {
                  const { valid, reason } = validateFullName(values[field.key]);
                  if(!valid)
                  {
                    onChange(field.key, "")
                    toast.error(reason)
                  }
                }
              }}
              className="h-12 min-w-0 rounded-xl border border-white/[0.12] bg-black/35 px-3.5 text-[15px] text-white outline-none placeholder:text-[#6e6e6a] focus:border-[#ffc044]"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
