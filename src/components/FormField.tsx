"use client";

interface FormFieldProps {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}

export function FormField({ label, required, hint, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-200">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {hint && <p className="text-xs text-gray-500">{hint}</p>}
      {children}
    </div>
  );
}

interface CheckboxGroupProps {
  options: string[];
  value: string[];
  onChange: (val: string[]) => void;
}

export function CheckboxGroup({ options, value, onChange }: CheckboxGroupProps) {
  const toggle = (opt: string) => {
    if (value.includes(opt)) {
      onChange(value.filter((v) => v !== opt));
    } else {
      onChange([...value, opt]);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {options.map((opt) => (
        <label
          key={opt}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div
            onClick={() => toggle(opt)}
            className={`w-5 h-5 rounded flex-shrink-0 border flex items-center justify-center transition-all cursor-pointer ${
              value.includes(opt)
                ? "bg-red-600 border-red-600"
                : "border-gray-600 group-hover:border-gray-400"
            }`}
          >
            {value.includes(opt) && (
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <span
            onClick={() => toggle(opt)}
            className="text-sm text-gray-300 group-hover:text-white transition-colors"
          >
            {opt}
          </span>
        </label>
      ))}
    </div>
  );
}

interface RadioGroupProps {
  options: string[];
  value: string;
  onChange: (val: string) => void;
}

export function RadioGroup({ options, value, onChange }: RadioGroupProps) {
  return (
    <div className="flex flex-col gap-2">
      {options.map((opt) => (
        <label
          key={opt}
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onChange(opt)}
        >
          <div
            className={`w-5 h-5 rounded-full flex-shrink-0 border-2 flex items-center justify-center transition-all ${
              value === opt ? "border-red-600" : "border-gray-600 group-hover:border-gray-400"
            }`}
          >
            {value === opt && (
              <div className="w-2.5 h-2.5 rounded-full bg-red-600" />
            )}
          </div>
          <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
            {opt}
          </span>
        </label>
      ))}
    </div>
  );
}
