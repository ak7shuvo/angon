/**
 * Client-side form validation.
 *
 * This exists for fast feedback only. The server must independently validate
 * and enforce every rule here — client checks are never a security control.
 */

export const PASSWORD_MIN_LENGTH = 8;

// Deliberately permissive: the authoritative check is a verification email.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type FieldErrors<T extends string> = Partial<Record<T, string>>;

export type AuthErrorMessages = {
  nameRequired: string;
  emailRequired: string;
  emailInvalid: string;
  passwordRequired: string;
  passwordShort: string;
  confirmMismatch: string;
  termsRequired: string;
};

export function validateEmail(
  value: string,
  messages: AuthErrorMessages,
): string | undefined {
  const email = value.trim();
  if (!email) return messages.emailRequired;
  if (!EMAIL_PATTERN.test(email)) return messages.emailInvalid;
  return undefined;
}

export function validateSignIn(
  values: { email: string; password: string },
  messages: AuthErrorMessages,
): FieldErrors<"email" | "password"> {
  const errors: FieldErrors<"email" | "password"> = {};

  const emailError = validateEmail(values.email, messages);
  if (emailError) errors.email = emailError;

  if (!values.password) errors.password = messages.passwordRequired;

  return errors;
}

export function validateSignUp(
  values: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    acceptedTerms: boolean;
  },
  messages: AuthErrorMessages,
): FieldErrors<"name" | "email" | "password" | "confirmPassword" | "terms"> {
  const errors: FieldErrors<
    "name" | "email" | "password" | "confirmPassword" | "terms"
  > = {};

  if (!values.name.trim()) errors.name = messages.nameRequired;

  const emailError = validateEmail(values.email, messages);
  if (emailError) errors.email = emailError;

  if (!values.password) {
    errors.password = messages.passwordRequired;
  } else if (values.password.length < PASSWORD_MIN_LENGTH) {
    errors.password = messages.passwordShort;
  }

  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = messages.confirmMismatch;
  }

  if (!values.acceptedTerms) errors.terms = messages.termsRequired;

  return errors;
}

export function hasErrors(errors: Record<string, string | undefined>): boolean {
  return Object.values(errors).some(Boolean);
}
