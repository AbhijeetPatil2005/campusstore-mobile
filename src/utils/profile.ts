import type { User } from '@supabase/supabase-js';

type ProfileSource = Pick<User, 'user_metadata' | 'created_at'>;

// Metadata can be edited by the user, so it is only used for display.
export function displayName({ user_metadata }: ProfileSource): string {
  const name: unknown = user_metadata?.full_name;
  return typeof name === 'string' && name.trim()
    ? name.trim()
    : 'CampusStore student';
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => Array.from(word)[0] ?? '')
    .join('')
    .toUpperCase();
}

export function memberSince({ created_at }: ProfileSource): string {
  const date = new Date(created_at);
  if (!created_at || Number.isNaN(date.getTime())) return 'Not available';

  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
