export async function AuthNotice({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const params = await searchParams
  if (params.error !== "google") return null

  return (
    <p className="mb-6 border-l-2 border-scarlet pl-3 text-sm font-semibold text-ink" role="alert">
      No se pudo entrar con Google.
    </p>
  )
}
