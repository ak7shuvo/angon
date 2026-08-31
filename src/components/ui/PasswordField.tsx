"use client";

import { useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";

import Field from "./Field";

type PasswordFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  label: string;
  error?: string;
  hint?: string;
  showLabel: string;
  hideLabel: string;
};

/** Password input with a visibility toggle that stays keyboard reachable. */
export default function PasswordField({
  showLabel,
  hideLabel,
  ...fieldProps
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Field
      {...fieldProps}
      type={visible ? "text" : "password"}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? hideLabel : showLabel}
          aria-pressed={visible}
          className="flex h-10 w-10 items-center justify-center text-[var(--ink-muted)] transition-colors hover:text-[var(--earth)]"
        >
          {visible ? (
            <EyeOff size={18} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Eye size={18} strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      }
    />
  );
}
