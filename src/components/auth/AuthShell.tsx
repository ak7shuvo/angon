"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { useAuth } from "@/lib/auth/AuthProvider";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

/**
 * Frame shared by sign in, register and password reset.
 *
 * When no auth backend is connected it says so at the top of every screen,
 * rather than letting someone fill in a form expecting it to work.
 */
export default function AuthShell({ children }: { children: ReactNode }) {
  const { isConfigured } = useAuth();
  const { t } = useLanguage();

  return (
    <main className="angon-page">
      <div className="angon-container angon-section">
        <div className="mx-auto w-full max-w-[30rem]">
          <Link
            href="/"
            className="angon-bangla block text-center text-4xl tracking-[-0.05em]"
          >
            {t("brand.name")}
          </Link>

          {!isConfigured ? (
            <div className="angon-notice mt-8" role="status">
              <p className="angon-typewriter uppercase tracking-[0.14em] text-[var(--earth)]">
                {t("auth.prototypeBadge")}
              </p>

              <p className="mt-2 font-medium">
                {t("auth.backendMissingTitle")}
              </p>

              <p className="mt-1">{t("auth.backendMissing")}</p>
            </div>
          ) : null}

          <div className="mt-10">{children}</div>
        </div>
      </div>
    </main>
  );
}
