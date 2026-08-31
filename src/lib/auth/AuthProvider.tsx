"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { getAuthAdapter } from "./adapter";
import type {
  AuthResult,
  AuthSession,
  AuthStatus,
  SignInInput,
  SignUpInput,
  VoidResult,
} from "./types";

type AuthContextValue = {
  status: AuthStatus;
  session: AuthSession | null;
  /** False until a real backend is connected; screens use it to be honest. */
  isConfigured: boolean;
  signIn: (input: SignInInput) => Promise<AuthResult>;
  signUp: (input: SignUpInput) => Promise<AuthResult>;
  signOut: () => Promise<void>;
  requestPasswordReset: (email: string) => Promise<VoidResult>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const adapter = useMemo(() => getAuthAdapter(), []);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  // Restore any existing session on mount. With no backend connected this
  // resolves to null immediately and the app renders as signed out.
  useEffect(() => {
    let active = true;

    adapter
      .getSession()
      .then((restored) => {
        if (!active) return;
        setSession(restored);
        setStatus(restored ? "authenticated" : "unauthenticated");
      })
      .catch(() => {
        if (!active) return;
        setSession(null);
        setStatus("unauthenticated");
      });

    return () => {
      active = false;
    };
  }, [adapter]);

  const signIn = useCallback(
    async (input: SignInInput) => {
      const result = await adapter.signIn(input);

      if (result.ok) {
        setSession(result.session);
        setStatus("authenticated");
      }

      return result;
    },
    [adapter],
  );

  const signUp = useCallback(
    async (input: SignUpInput) => {
      const result = await adapter.signUp(input);

      if (result.ok) {
        setSession(result.session);
        setStatus("authenticated");
      }

      return result;
    },
    [adapter],
  );

  const signOut = useCallback(async () => {
    await adapter.signOut();
    setSession(null);
    setStatus("unauthenticated");
  }, [adapter]);

  const requestPasswordReset = useCallback(
    (email: string) => adapter.requestPasswordReset(email),
    [adapter],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      session,
      isConfigured: adapter.isConfigured,
      signIn,
      signUp,
      signOut,
      requestPasswordReset,
    }),
    [status, session, adapter, signIn, signUp, signOut, requestPasswordReset],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return ctx;
}
