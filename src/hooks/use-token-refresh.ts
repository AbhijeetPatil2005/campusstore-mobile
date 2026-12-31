import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';

import { supabase } from '../../utils/supabase';

// Phones pause timers in the background, so refresh tokens only while the app
// is open. Browsers handle this inside the SDK.
export function useTokenRefresh() {
  useEffect(() => {
    if (!supabase || Platform.OS === 'web') return;
    const { auth } = supabase;

    const update = (state?: string | null) => {
      void (state === 'active'
        ? auth.startAutoRefresh()
        : auth.stopAutoRefresh());
    };

    update(AppState.currentState);
    const subscription = AppState.addEventListener('change', update);

    return () => {
      subscription.remove();
      void auth.stopAutoRefresh();
    };
  }, []);
}
