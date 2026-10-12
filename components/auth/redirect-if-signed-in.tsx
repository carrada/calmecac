import { cookies } from "next/headers"
import { redirect } from "next/navigation"

import { createClient } from "@/utils/supabase/server"

export async function RedirectIfSignedIn() {
  const supabase = createClient(await cookies())
  const { data } = await supabase.auth.getUser()
  if (data.user) redirect("/cuenta")
  return null
}
