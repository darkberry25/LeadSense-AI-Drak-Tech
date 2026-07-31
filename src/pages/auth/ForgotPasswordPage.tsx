import { Link } from 'react-router-dom';

export default function ForgotPasswordPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.4em] text-primary">Reset password</p>
        <h2 className="mt-4 text-3xl font-semibold">Recover your account</h2>
        <p className="mt-3 text-sm text-muted">Enter your email address to receive a password reset link.</p>
      </div>
      <form className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow">
        <div className="space-y-2">
          <label className="text-sm text-slate-300">Email address</label>
          <input
            type="email"
            className="w-full rounded-2xl border border-white/10 bg-surface2 px-4 py-3 text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <button className="w-full rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
          Send reset link
        </button>
      </form>
      <p className="text-sm text-slate-400">
        Remembered?{' '}
        <Link className="text-primary hover:text-white" to="/">
          Sign in
        </Link>
      </p>
    </div>
  );
}
