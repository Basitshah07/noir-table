import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
};

export default function FormField({
  id,
  label,
  error,
  required = false,
  children,
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold tracking-wide text-white"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-gold">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

export const inputClasses = (hasError: boolean) =>
  `min-h-12 w-full rounded-xl border bg-noir px-4 py-3 text-base text-white placeholder:text-muted/70 transition-colors duration-300 focus:border-gold focus:outline-none ${
    hasError ? "border-red-400" : "border-line"
  }`;
