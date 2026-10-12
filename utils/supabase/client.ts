import { createBrowserClient } from "@supabase/ssr"

import { authCookieOptions } from "@/utils/supabase/options"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

export const createClient = () =>
  createBrowserClient(supabaseUrl!, supabaseKey!, {
    cookieOptions: authCookieOptions,
    cookies: {
      encode: "tokens-only",
    },
  })
