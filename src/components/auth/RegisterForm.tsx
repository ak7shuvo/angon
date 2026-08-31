"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import { useAuth } from "@/lib/auth/AuthProvider";
import { useAuthMessages } from "@/lib/auth/useAuthMessages";
import {
  PASSWORD_MIN_LENGTH,
  hasErrors,
  validateSignUp,
  type FieldErrors,
} from "@/lib/auth/validation";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Field from "@/components/ui/Field";
import PasswordField from "@/components/ui/PasswordField";

type RegisterErrors = FieldErrors<
  "name" | "email" | "password" | "confirmPassword" | "terms"
>;

export default function RegisterForm() {
  const { t } = useLanguage();
  const { signUp } = useAuth();
  const { validation, describe } = useAuthMessages();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [errors, setErrors] = useState<RegisterErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const nextErrors = validateSignUp(
      { name, email, password, confirmPassword, acceptedTerms },
      validation,
    );
    setErrors(nextErrors);

    if (hasErrors(nextErrors)) return;

    setSubmitting(true);

    const result = await signUp({
      name: name.trim(),
      email: email.trim(),
      password,
    });

    setSubmitting(false);

    if (!result.ok) {
      setFormError(describe(result.error.code));
    }
  }

  return (
    <>
      <header>
        <h1 className="angon-h2">{t("auth.registerTitle")}</h1>
        <p className="angon-body mt-3 text-[0.95rem]">
          {t("auth.registerLead")}
        </p>
      </header>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
        {formError ? (
          <p className="angon-notice angon-notice-error" role="alert">
            {formError}
          </p>
        ) : null}

        <Field
          label={t("auth.name")}
          name="name"
          autoComplete="name"
          placeholder={t("auth.namePlaceholder")}
          value={name}
          onChange={(event) => setName(event.target.value)}
          error={errors.name}
          required
        />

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
          autoComplete="new-password"
          placeholder={t("auth.passwordPlaceholder")}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
          hint={`${PASSWORD_MIN_LENGTH}+`}
          showLabel={t("auth.showPassword")}
          hideLabel={t("auth.hidePassword")}
          required
        />

        <PasswordField
          label={t("auth.confirmPassword")}
          name="confirmPassword"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          error={errors.confirmPassword}
          showLabel={t("auth.showPassword")}
          hideLabel={t("auth.hidePassword")}
          required
        />

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-[0.9rem] leading-6 text-[var(--ink-soft)]">
            <input
              type="checkbox"
              name="terms"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
              aria-invalid={errors.terms ? true : undefined}
              className="mt-1 h-4 w-4 shrink-0 accent-[var(--earth)]"
            />
            {t("auth.acceptTerms")}
          </label>

          {errors.terms ? (
            <p role="alert" className="angon-field-error">
              {errors.terms}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          className="angon-button angon-button-block"
          disabled={submitting}
        >
          {submitting ? t("auth.submitting") : t("auth.submitRegister")}
        </button>
      </form>

      <p className="mt-8 text-center text-[0.95rem] text-[var(--ink-faded)]">
        {t("auth.hasAccount")}{" "}
        <Link href="/login" className="angon-link">
          {t("auth.signInInstead")}
        </Link>
      </p>
    </>
  );
}
