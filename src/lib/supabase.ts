import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://pvirvvizzcsjucgmijbp.supabase.co";

const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_pEVNUW6XLhJftE2NMX7bDA_ppwYSYCg";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

