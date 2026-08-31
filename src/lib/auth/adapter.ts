import {
  AuthError,
  type AuthAdapter,
  type AuthResult,
  type VoidResult,
} from "./types";

/**
 * Placeholder adapter used until a real authentication service is connected.
 *
 * It deliberately does NOT authenticate anyone. Every call fails with
 * `not_configured` so the interface can never give a user the false
 * impression that they are signed in or that credentials were checked.
 * There are no hardcoded users, passwords or tokens here by design.
 */
const notConfigured = () =>
  new AuthError(
    "not_configured",
    "No authentication backend is connected to Angon yet.",
  );

export const unconfiguredAuthAdapter: AuthAdapter = {
  name: "unconfigured",
  isConfigured: false,

  async getSession() {
    return null;
  },

  async signIn(): Promise<AuthResult> {
    return { ok: false, error: notConfigured() };
  },

  async signUp(): Promise<AuthResult> {
    return { ok: false, error: notConfigured() };
  },

  async signOut() {
    // Nothing to clear: no session is ever created.
  },

  async requestPasswordReset(): Promise<VoidResult> {
    return { ok: false, error: notConfigured() };
  },
};

/**
 * Resolve the adapter the app should use.
 *
 * To connect a real provider, implement `AuthAdapter` and return it here —
 * every screen, form and guard will start working without further changes.
 */
export function getAuthAdapter(): AuthAdapter {
  return unconfiguredAuthAdapter;
}
