"use client"

import { useActionState } from "react"

import { login } from "@/app/auth/actions"

const fieldClass =
  "mt-2 w-full border-b border-line bg-transparent px-0 py-3 text-base text-ink outline-none focus:border-teal"

export function LoginForm({ next = "/cuenta" }: { next?: string }) {
  const [state, action, pending] = useActionState(login, null)

  return (
    <form action={action} autoComplete="on">
      <input type="hidden" name="next" value={next} />
      <label className="block text-sm font-semibold text-ink" htmlFor="login-email">
        Correo
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          inputMode="email"
          required
          maxLength={320}
          className={fieldClass}
        />
      </label>
      <label className="mt-6 block text-sm font-semibold text-ink" htmlFor="login-password">
        Contraseña
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={8}
          maxLength={72}
          className={fieldClass}
        />
      </label>
      {state?.error ? (
        <p className="mt-4 border-l-2 border-scarlet pl-3 text-sm font-semibold text-ink" role="alert">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-scarlet px-5 py-3 text-sm font-semibold text-ink hover:bg-amber disabled:opacity-60"
      >
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  )
}
