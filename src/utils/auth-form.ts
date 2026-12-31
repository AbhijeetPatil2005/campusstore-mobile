export type AuthMode = 'signup' | 'signin';

export type AuthFields = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

// Returns the first problem found, or null when the form can be sent.
// The password is checked exactly as typed. Spaces may be part of it.
export function validateAuthForm(
  mode: AuthMode,
  { name, email, password, confirmPassword }: AuthFields,
): string | null {
  const isSignup = mode === 'signup';

  if (isSignup && !name.trim()) return 'Enter your full name.';
  if (!email.trim()) return 'Enter your email address.';
  if (!EMAIL_PATTERN.test(email.trim())) return 'Enter a valid email address.';
  if (!password) return 'Enter your password.';

  if (isSignup) {
    if (password.length < MIN_PASSWORD_LENGTH) {
      return `Use at least ${MIN_PASSWORD_LENGTH} characters for the password.`;
    }
    if (!confirmPassword) return 'Enter the password again to confirm it.';
    if (password !== confirmPassword) return 'The two passwords do not match.';
  }

  return null;
}
