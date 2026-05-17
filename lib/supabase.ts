import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://rpjxppzpawjsrpxoblhw.supabase.co";

const supabaseKey =
  "sb_publishable_jVuQ4K412Z3GwkzTBP1osQ_amTQsVkv";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
