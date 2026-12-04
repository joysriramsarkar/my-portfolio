import { LogIn } from 'lucide-react';

const MESSAGES: Record<string, string> = {
  invalid: 'পাসওয়ার্ড সঠিক নয়। আবার চেষ্টা করুন। / Incorrect password.',
  config:
    'Admin access is not configured on this deployment. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET in Vercel and redeploy.',
  request: 'The request could not be verified. Please try again.',
};

export default function LoginForm({ error }: { error?: string }) {
  const message = error ? MESSAGES[error] ?? MESSAGES.request : null;

  return (
    <form action="/api/admin/login" method="post" className="space-y-4">
      <div>
        <label
          htmlFor="admin-password"
          className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-[var(--text-faint)]"
        >
          Password
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          required
          autoFocus
          autoComplete="current-password"
          className="w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none transition-colors focus:border-[var(--accent-bengali)]"
          placeholder="Enter admin password"
        />
      </div>

      {message && (
        <p
          role="alert"
          className="rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
        >
          {message}
        </p>
      )}

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded bg-[var(--accent-bengali)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-bengali-light)]"
      >
        <LogIn className="h-4 w-4" aria-hidden="true" />
        Sign in
      </button>
    </form>
  );
}
