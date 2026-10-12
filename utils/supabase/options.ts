import type { CookieOptionsWithName } from "@supabase/ssr"

export const authCookieOptions: CookieOptionsWithName = {
  path: "/",
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
}
