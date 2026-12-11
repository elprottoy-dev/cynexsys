import "react-native-url-polyfill/auto";
import { createClient, processLock } from "@supabase/supabase-js";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const db = createClient(
  "https://islsrehzhdzziqqqnzsd.supabase.co",
  "sb_publishable_l2S-4JmfJG40baX7Xj1Xaw_bFE20iFS",
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
      lock: processLock,
    },
  },
);
