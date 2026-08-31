"use client";

import Link from "next/link";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

/**
 * Shown on account pages while no session exists. It states plainly that no
 * one is signed in rather than rendering placeholder data as if it were real.
 */
export default function SignedOutState() {
  const { t } = useLanguage();

  return (
    <div className="angon-notice max-w-[60ch]" role="status">
      <p className="font-medium">{t("account.signedOutTitle")}</p>

      <p className="mt-2">{t("account.signedOutBody")}</p>

      <div className="angon-actions-stack mt-6 flex flex-col gap-3 sm:flex-row">
        <Link href="/login" className="angon-button">
          {t("auth.submitLogin")}
        </Link>

        <Link href="/register" className="angon-button-outline">
          {t("auth.submitRegister")}
        </Link>
      </div>
    </div>
  );
}
