import { cn } from "@/lib/utils";

const fieldClasses =
  "w-full rounded-md border border-ink-300 bg-white px-3.5 py-2.5 text-[0.9375rem] text-ink-900 placeholder:text-ink-400 transition-colors focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/15";

export function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink-800">
        {label} {required && <span className="text-gold-700">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-ink-500">{hint}</p>}
      {error && (
        <p role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function inputClass(hasError?: boolean) {
  return cn(fieldClasses, hasError && "border-red-400 focus:border-red-500 focus:ring-red-500/15");
}
