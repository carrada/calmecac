import Link from "next/link"

export function StartCourseLink({ slug }: { slug: string }) {
  return (
    <Link
      href={`/cursos/${slug}/iniciar`}
      className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-scarlet px-8 py-4 text-lg font-semibold text-ink hover:bg-amber sm:w-auto"
    >
      Iniciar curso
    </Link>
  )
}
