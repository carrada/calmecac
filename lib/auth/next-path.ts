const courseStart = /^\/cursos\/[a-z0-9]+(?:-[a-z0-9]+)*\/iniciar$/

export function safeNextPath(value: string | null | undefined, fallback = "/cuenta") {
  if (!value || value.length > 200) return fallback
  if (!value.startsWith("/") || value.startsWith("//")) return fallback
  if (/[\s\\]/.test(value) || value.includes("://")) return fallback
  if (value === "/cuenta" || courseStart.test(value)) return value
  return fallback
}
