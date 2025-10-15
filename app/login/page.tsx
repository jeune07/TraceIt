'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [capsLock, setCapsLock] = useState(false)
  const [remember, setRemember] = useState(true)
  const errorRef = useRef<HTMLDivElement | null>(null)

  const canSubmit = email.trim().length > 3 && password.trim().length >= 8 && !loading

  useEffect(() => {
    if (error) errorRef.current?.focus()
  }, [error])

  const handleKeyEvents = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // CapsLock hint (works in most browsers)
    setCapsLock((e as any).getModifierState?.('CapsLock') ?? false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    setError(null)
    setLoading(true)

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // If you move to cookie-based auth, you’ll want:
        // credentials: 'include',
        body: JSON.stringify({ email, password, remember }),
      })

      // Optional: surface rate-limit messaging
      const retryAfter = response.headers.get('Retry-After') ?? undefined
      const data = await response.json().catch(() => ({}))

      if (response.ok) {
        // ❗ Prefer httpOnly cookie from the server (best practice).
        // If you *must* use a token in the browser, consider sessionStorage
        // and rotate frequently. LocalStorage persists too long.
        if (data?.token) {
          sessionStorage.setItem('token', data.token)
        }
        router.push('/')
      } else {
        setError(data?.error || (retryAfter ? `Too many attempts. Try again in ${retryAfter}s.` : 'Login failed.'))
      }
    } catch {
      setError('Network error. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 to-gray-100 dark:from-zinc-900 dark:to-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-xl p-6 sm:p-8">
        <header className="mb-6 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Welcome to TraceIt
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-zinc-400">Sign in to continue</p>
        </header>

        {error && (
          <div
            ref={errorRef}
            tabIndex={-1}
            role="alert"
            aria-live="assertive"
            className="mb-5 rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-800 dark:text-gray-200">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyUp={handleKeyEvents}
              placeholder="you@example.com"
              autoComplete="email"
              required
              aria-invalid={!!error && email.trim().length < 3}
              className="mt-2 w-full rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="block text-sm font-medium text-gray-800 dark:text-gray-200">
                Password
              </label>
              {capsLock && (
                <span className="text-xs text-amber-600 dark:text-amber-400">Caps Lock is on</span>
              )}
            </div>

            <div className="relative mt-2">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyUp={handleKeyEvents}
                placeholder="••••••••"
                autoComplete="current-password"
                required
                minLength={8}
                aria-invalid={!!error && password.trim().length < 8}
                className="w-full rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3 py-2 pr-12 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-2 my-auto rounded-md px-2 text-sm font-semibold text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <div id="password-hint" className="mt-1 text-xs text-gray-500 dark:text-zinc-400">
              At least 8 characters
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 select-none">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 dark:border-zinc-700 text-blue-600 focus:ring-blue-500"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember me
            </label>

            <button
              type="button"
              onClick={() => router.push('/forgot-password')}
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {loading && (
              <svg
                className="h-4 w-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" d="M4 12a8 8 0 0 1 8-8" stroke="currentColor" strokeWidth="4"/>
              </svg>
            )}
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        {/* Optional SSO slot (wire it when ready) */}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => {/* router.push('/api/auth/google') */}}
            className="w-full inline-flex items-center justify-center gap-2 border border-gray-300 dark:border-zinc-700 rounded-lg py-2.5 text-sm font-medium hover:bg-gray-50 dark:hover:bg-zinc-800"
          >
            {/* You can drop a Google SVG here */}
            Continue with Google
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-gray-600 dark:text-zinc-400">
          Don’t have an account?{' '}
          <button
            onClick={() => router.push('/register')}
            className="font-semibold text-blue-600 hover:underline"
          >
            Create one
          </button>
        </p>
      </div>
    </div>
  )
}
