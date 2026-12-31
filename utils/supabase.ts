import { createClient } from '@supabase/supabase-js';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

export const MISSING_CONFIG_MESSAGE =
  'Supabase is not configured. Copy .env.example to .env, add your project URL and publishable key, then restart Expo.';

// null when .env is missing, so screens can show a message instead of crashing.
export const supabase =
  url && key
    ? createClient(url, key, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;
