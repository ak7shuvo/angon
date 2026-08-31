/**
 * Authentication contracts.
 *
 * These types describe the shape a real auth backend must satisfy. Nothing
 * here performs authentication — see `adapter.ts` for how a provider is
 * plugged in.
 */

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  /** Set by the backend once an address is verified. */
  emailVerified: boolean;
  avatarUrl?: string;
  roles: string[];
};

export type AuthSession = {
  user: AuthUser;
  /** ISO 8601. The client uses this only to know when to refresh. */
  expiresAt: string;
};

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

/** Machine-readable failure reasons a UI can map to localized copy. */
export type AuthErrorCode =
  | "invalid_credentials"
  | "email_taken"
  | "weak_password"
  | "rate_limited"
  | "network_error"
  | "not_configured"
  | "unknown";

export class AuthError extends Error {
  readonly code: AuthErrorCode;

  constructor(code: AuthErrorCode, message: string) {
    super(message);
    this.name = "AuthError";
    this.code = code;
  }
}

export type SignInInput = {
  email: string;
  password: string;
  /** Requests a longer-lived session; the backend decides the actual policy. */
  remember: boolean;
};

export type SignUpInput = {
  name: string;
  email: string;
  password: string;
};

export type AuthResult =
  | { ok: true; session: AuthSession }
  | { ok: false; error: AuthError };

export type VoidResult = { ok: true } | { ok: false; error: AuthError };

/**
 * The single seam between Angon's UI and whatever authentication service is
 * chosen later (NextAuth, Supabase, Clerk, a custom API…). Implement this
 * interface and pass it to the provider; no UI code changes.
 */
export interface AuthAdapter {
  readonly name: string;
  /** False while no real backend is connected, so the UI can say so plainly. */
  readonly isConfigured: boolean;

  getSession(): Promise<AuthSession | null>;
  signIn(input: SignInInput): Promise<AuthResult>;
  signUp(input: SignUpInput): Promise<AuthResult>;
  signOut(): Promise<void>;
  requestPasswordReset(email: string): Promise<VoidResult>;
}
