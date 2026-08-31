"use client";

import { useId, type InputHTMLAttributes, type ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
  /** Rendered inside the field box, e.g. a password visibility toggle. */
  trailing?: ReactNode;
};

/**
 * Labelled text input with accessible error and hint wiring.
 * Errors are announced politely and linked via aria-describedby.
 */
export default function Field({
  label,
  error,
  hint,
  trailing,
  className,
  id,
  ...inputProps
}: FieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;

  const describedBy =
    [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className={className}>
      <label htmlFor={fieldId} className="angon-label">
        {label}
      </label>

      <div className="relative mt-2.5">
        <input
          {...inputProps}
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn("angon-input", trailing && "pr-14")}
        />

        {trailing ? (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">
            {trailing}
          </div>
        ) : null}
      </div>

      {error ? (
        <p id={errorId} role="alert" className="angon-field-error">
          {error}
        </p>
      ) : null}

      {hint && !error ? (
        <p id={hintId} className="angon-field-hint">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
