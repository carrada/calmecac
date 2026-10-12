"use client"

import { useEffect, useState } from "react"

import { certificateName } from "@/lib/lms/certificate"

const fieldClass =
  "mt-2 w-full border-b border-line bg-transparent px-0 py-3 text-base text-ink outline-none focus:border-teal"

const storageKey = "calmecac:certificado-nombre"

export function CertificateForm({
  courseSlug,
  defaultName = "",
}: {
  courseSlug: string
  defaultName?: string
}) {
  const [name, setName] = useState(defaultName)
  const [error, setError] = useState("")

  useEffect(() => {
    if (defaultName) return
    const stored = window.localStorage.getItem(storageKey)
    if (stored) setName(stored)
  }, [defaultName])

  return (
    <form
      action={`/cursos/${courseSlug}/certificado`}
      method="get"
      className="mt-4 max-w-md"
      onSubmit={(event) => {
        const clean = certificateName(name)
        if (!clean) {
          event.preventDefault()
          setError("Escribe tu nombre y tus apellidos, solo con letras.")
          return
        }
        window.localStorage.setItem(storageKey, clean)
        setError("")
      }}
    >
      <label className="block text-sm font-semibold text-ink" htmlFor={`certificado-nombre-${courseSlug}`}>
        Nombre completo, como debe aparecer en el certificado
        <input
          id={`certificado-nombre-${courseSlug}`}
          name="nombre"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
          required
          minLength={3}
          maxLength={80}
          className={fieldClass}
        />
      </label>
      {error ? (
        <p className="mt-3 border-l-2 border-scarlet pl-3 text-sm font-semibold text-ink" role="alert">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        className="mt-5 inline-flex rounded-full bg-scarlet px-5 py-3 text-sm font-semibold text-ink hover:bg-amber"
      >
        Descargar certificado
      </button>
      <p className="mt-3 text-sm leading-6 text-ink-soft">
        Credencial privada de habilidad. No es un título oficial ni tiene RVOE.
      </p>
    </form>
  )
}
