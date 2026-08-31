"use client";

import { useAuth } from "@/lib/auth/AuthProvider";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import LanguageSwitch from "@/components/layout/LanguageSwitch";
import PageHeader from "@/components/layout/PageHeader";
import SignedOutState from "@/components/auth/SignedOutState";

/**
 * Language is a real, working preference and is editable here. Account fields
 * need a backend, so they are shown as unavailable rather than as inputs that
 * silently discard what someone types.
 */
export default function SettingsClient() {
  const { session, status } = useAuth();
  const { t, pick } = useLanguage();

  return (
    <main className="angon-page">
      <PageHeader
        breadcrumb={[{ label: { bn: "সেটিংস", en: "Settings" } }]}
        label="Preferences"
        title={{ bn: "সেটিংস", en: "Settings" }}
      />

      <div className="angon-container pb-[var(--section-y-lg)]">
        <section className="max-w-xl">
          <h2 className="angon-h3">{pick("ভাষা", "Language")}</h2>

          <p className="angon-body mt-3 text-[0.95rem]">
            {pick(
              "আপনার নির্বাচিত ভাষা এই ব্রাউজারে সংরক্ষিত থাকে এবং পরের বার আসিলেও মনে থাকে।",
              "Your chosen language is stored in this browser and remembered next time you visit.",
            )}
          </p>

          <div className="mt-5 inline-flex border border-[var(--line-strong)]">
            <LanguageSwitch />
          </div>
        </section>

        <hr className="angon-rule my-12" />

        <section className="max-w-xl">
          <h2 className="angon-h3">{pick("অ্যাকাউন্ট", "Account")}</h2>

          <div className="mt-5">
            {status === "loading" ? (
              <p className="angon-body" aria-busy="true">
                {t("common.loading")}
              </p>
            ) : session ? (
              <p className="angon-body">{session.user.email}</p>
            ) : (
              <SignedOutState />
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
