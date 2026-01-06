/**
 * Supabase Client Configuration
 * Optimized for the 2026 Nigerian Procurement Market.
 * Using standard web localStorage for institutional session persistence.
 */
import { createClient } from 'https://esm.sh/@supabase/supabase-js@^2.45.0';

// Note: In a production build, these would be injected via environment variables.
const supabaseUrl = 'https://your-project-id.supabase.co';
const supabaseAnonKey = 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: window.localStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});
