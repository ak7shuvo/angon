"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import { useAuth } from "@/lib/auth/AuthProvider";
import { useAuthMessages } from "@/lib/auth/useAuthMessages";
import { hasErrors, validateSignIn, type FieldErrors } from "@/lib/auth/validation";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Field from "@/components/ui/Field";
import PasswordField from "@/components/ui/PasswordField";

export default function LoginForm() {
  const { t } = useLanguage();
  const { signIn } = useAuth();
  const { validation, describe } = useAuthMessages();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);

  const [errors, setErrors] = useState<FieldErrors<"email" | "password">>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const nextErrors = validateSignIn({ email, password }, validation);
    setErrors(nextErrors);

    if (hasErrors(nextErrors)) return;

    setSubmitting(true);

    const result = await signIn({ email: email.trim(), password, remember });

    setSubmitting(false);

    if (!result.ok) {
      setFormError(describe(result.error.code));
    }
    // On success the provider updates the session; a router redirect belongs
    // here once a real backend defines where a signed-in user should land.
  }

  return (
    <>
      <header>
        <h1 className="angon-h2">{t("auth.loginTitle")}</h1>
        <p className="angon-body mt-3 text-[0.95rem]">{t("auth.loginLead")}</p>
      </header>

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
          error={errors.email}
          required
        />

        <PasswordField
          label={t("auth.password")}
          name="password"
          autoComplete="current-password"
          placeholder={t("auth.passwordPlaceholder")}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
          showLabel={t("auth.showPassword")}
          hideLabel={t("auth.hidePassword")}
          required
        />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="flex cursor-pointer items-center gap-2.5 text-[0.9rem] text-[var(--ink-soft)]">
            <input
              type="checkbox"
              name="remember"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="h-4 w-4 accent-[var(--earth)]"
            />
            {t("auth.rememberMe")}
          </label>

          <Link href="/forgot-password" className="angon-link">
            {t("auth.forgotPassword")}
          </Link>
        </div>

        <button
          type="submit"
          className="angon-button angon-button-block"
          disabled={submitting}
        >
          {submitting ? t("auth.submitting") : t("auth.submitLogin")}
        </button>
      </form>

      <p className="mt-8 text-center text-[0.95rem] text-[var(--ink-faded)]">
        {t("auth.noAccount")}{" "}
        <Link href="/register" className="angon-link">
          {t("auth.createOne")}
        </Link>
      </p>
    </>
  );
}
