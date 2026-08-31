"use client";

import { useAuth } from "@/lib/auth/AuthProvider";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import PageHeader from "@/components/layout/PageHeader";
import SignedOutState from "@/components/auth/SignedOutState";

export default function ProfileClient() {
  const { session, status } = useAuth();
  const { t } = useLanguage();

  return (
    <main className="angon-page">
      <PageHeader
        breadcrumb={[{ label: { bn: "পরিচয়", en: "Profile" } }]}
        label="Your account"
        title={{ bn: "পরিচয়", en: "Profile" }}
      />

      <div className="angon-container pb-[var(--section-y-lg)]">
        {status === "loading" ? (
          <p className="angon-body" aria-busy="true">
            {t("common.loading")}
          </p>
        ) : session ? (
          <dl className="max-w-xl space-y-6">
            <div>
              <dt className="angon-label">{t("auth.name")}</dt>
              <dd className="mt-2 text-lg">{session.user.name}</dd>
            </div>

            <div>
              <dt className="angon-label">{t("auth.email")}</dt>
              <dd className="mt-2 text-lg">{session.user.email}</dd>
            </div>
          </dl>
        ) : (
          <SignedOutState />
        )}
      </div>
    </main>
  );
}
