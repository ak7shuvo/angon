import type { ReactNode } from "react";

import AuthShell from "@/components/auth/AuthShell";

/**
 * Route group for the authentication screens. It shares the site header and
 * footer but gives the forms a narrower, quieter frame.
 */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return <AuthShell>{children}</AuthShell>;
}
