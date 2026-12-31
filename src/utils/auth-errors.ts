import {
  isAuthRetryableFetchError,
  type AuthError,
} from '@supabase/supabase-js';

export const AUTH_OFFLINE_MESSAGE =
  'Could not reach the account service. Check your connection and try again.';

export function authErrorMessage(error: AuthError): string {
  if (isAuthRetryableFetchError(error)) return AUTH_OFFLINE_MESSAGE;

  switch (error.code) {
    case 'invalid_credentials':
      return 'The email or password is not correct.';
    case 'user_already_exists':
    case 'email_exists':
      return 'An account with this email already exists. Sign in instead.';
    case 'email_not_confirmed':
      return 'Confirm your email first, then sign in.';
    case 'over_request_rate_limit':
      return 'Too many attempts. Wait a minute and try again.';
    default:
      return error.message;
  }
}
