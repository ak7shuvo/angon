"use client";

import { useMemo } from "react";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { AuthErrorCode } from "./types";
import type { AuthErrorMessages } from "./validation";

/**
 * Bridges the auth layer's machine-readable error codes to localized copy,
 * so no user-facing string is ever hardcoded inside the auth logic.
 */
export function useAuthMessages() {
  const { t } = useLanguage();

  const validation = useMemo<AuthErrorMessages>(
    () => ({
      nameRequired: t("authErrors.nameRequired"),
      emailRequired: t("authErrors.emailRequired"),
      emailInvalid: t("authErrors.emailInvalid"),
      passwordRequired: t("authErrors.passwordRequired"),
      passwordShort: t("authErrors.passwordShort"),
      confirmMismatch: t("authErrors.confirmMismatch"),
      termsRequired: t("authErrors.termsRequired"),
    }),
    [t],
  );

  const describe = useMemo(
    () =>
      (code: AuthErrorCode): string => {
        switch (code) {
          case "not_configured":
            return t("authErrors.notConfigured");
          default:
            return t("authErrors.notConfigured");
        }
      },
    [t],
  );

  return { validation, describe };
}
