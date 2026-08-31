"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import { useAuth } from "@/lib/auth/AuthProvider";
import { useAuthMessages } from "@/lib/auth/useAuthMessages";
import { validateEmail } from "@/lib/auth/validation";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Field from "@/components/ui/Field";

export default function ForgotPasswordForm() {
  const { t } = useLanguage();
  const { requestPasswordReset } = useAuth();
  const { validation, describe } = useAuthMessages();

  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const emailError = validateEmail(email, validation);
    setError(emailError);

    if (emailError) return;

    setSubmitting(true);

    const result = await requestPasswordReset(email.trim());

    setSubmitting(false);

    if (result.ok) {
      setSent(true);
    } else {
      setFormError(describe(result.error.code));
    }
  }

  return (
    <>
      <header>
        <h1 className="angon-h2">{t("auth.forgotTitle")}</h1>
        <p className="angon-body mt-3 text-[0.95rem]">{t("auth.forgotLead")}</p>
      </header>

      {sent ? (
        <p className="angon-notice angon-notice-success mt-8" role="status">
          {t("auth.forgotLead")}
        </p>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
          {formError ? (
            <p className="angon-notice angon-notice-error" role="alert">
              {formError}
            </p>
          ) : null}

          <Field
            label={t("auth.email")}
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            placeholder={t("auth.emailPlaceholder")}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={error}
            required
          />

          <button
            type="submit"
            className="angon-button angon-button-block"
            disabled={submitting}
          >
            {submitting ? t("auth.submitting") : t("auth.submitForgot")}
          </button>
        </form>
      )}

      <p className="mt-8 text-center text-[0.95rem]">
        <Link href="/login" className="angon-link">
          {t("auth.backToLogin")}
        </Link>
      </p>
    </>
  );
}
