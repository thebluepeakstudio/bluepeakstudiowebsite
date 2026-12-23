import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { Eye, EyeOff, Shield } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { RequiredMark } from "../components/ui/Input";
import ThemeToggle from "../components/layout/ThemeToggle";
import toast from "react-hot-toast";
import { adminHome } from "../utils/adminPaths";

function BrandMark({ gradId = "bp-admin-login" }) {
  return (
    <svg width="36" height="36" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="8" y1="56" x2="54" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D2B8C" />
          <stop offset="100%" stopColor="#1DB6F2" />
        </linearGradient>
      </defs>
      <path
        d="M12 52C12 40 22 30 34 26C41 23.5 44 19 42 14C39 10 30 10 20 12V24C26 20 33 19 35 22C36.5 24 31 28 24 33C17 38 12 45 12 52Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M16 52H36C44 52 49 46 49 39C49 34 45 30 39 29L33 34C38 35 41 37 41 40C41 43 38 45 33 45H22L16 52Z"
        fill={`url(#${gradId})`}
      />
      <rect x="44" y="12" width="6" height="6" rx="1.2" fill="#1DB6F2" />
      <rect x="52" y="16" width="5" height="5" rx="1" fill="#1DB6F2" />
      <rect x="47" y="21" width="5" height="5" rx="1" fill="#1DB6F2" />
    </svg>
  );
}

function PasswordField({ value, onChange, id = "admin-password" }) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-body text-body-sm font-medium text-ink-primary">
        Password
        <RequiredMark />
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          required
          autoComplete="current-password"
          placeholder="Enter your password"
          className="w-full rounded-full border border-outline-subtle bg-obsidian-card py-3 pl-4 pr-11 font-body text-body-sm text-ink-primary transition-colors duration-state-change placeholder:text-ink-muted focus:border-violet-accent focus:outline-none focus:ring-2 focus:ring-violet-glow"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-muted transition-colors hover:text-ink-primary"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}

export default function Login() {
  const { login, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (loading) {
    return (
      <div className="admin-login flex h-[100dvh] items-center justify-center overflow-hidden bg-obsidian">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-outline-subtle border-t-violet-accent" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={adminHome()} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await login(email, password);
      toast.success("Welcome back!");
      navigate(adminHome());
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-login relative flex h-[100dvh] items-center justify-center overflow-hidden bg-obsidian px-gutter-md py-gutter-lg font-body text-ink-primary">
      <ThemeToggle className="absolute right-gutter-md top-gutter-md" />
      <div className="flex w-full max-w-[420px] flex-col gap-gutter-lg">
        <div className="flex items-center gap-gutter-sm">
          <BrandMark />
          <div className="leading-tight">
            <p className="font-body text-body-lg font-bold text-violet-accent">BluePeak</p>
            <p className="font-body text-body-sm font-medium text-ink-muted">Admin</p>
          </div>
        </div>

        <div className="admin-login-card">
          <div className="mb-gutter-lg">
            <p className="font-mono text-mono-xs uppercase text-ink-muted">Admin portal</p>
            <h1 className="mt-gutter-xs font-body text-display-lg-mobile font-bold text-ink-primary">
              Welcome back
            </h1>
            <p className="mt-1 font-body text-body-sm text-ink-secondary">
              Sign in to continue to your dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="admin-email" className="mb-1.5 block font-body text-body-sm font-medium text-ink-primary">
                Email address
                <RequiredMark />
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="Enter your email"
                className="w-full rounded-full border border-outline-subtle bg-obsidian-card px-4 py-3 font-body text-body-sm text-ink-primary transition-colors duration-state-change placeholder:text-ink-muted focus:border-violet-accent focus:outline-none focus:ring-2 focus:ring-violet-glow"
              />
            </div>

            <PasswordField value={password} onChange={(e) => setPassword(e.target.value)} />

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center rounded-full bg-pill-surface px-gutter-lg py-3 font-body text-body-sm font-semibold text-pill-ink transition-transform duration-state-change hover:scale-[1.02] disabled:opacity-50"
            >
              {submitting ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="mt-gutter-lg flex items-center justify-center gap-1.5 text-center font-body text-xs text-ink-muted">
            <Shield size={13} aria-hidden="true" />
            Authorized personnel only. All activity is logged.
          </p>
        </div>

        <p className="text-center font-mono text-mono-xs uppercase text-ink-muted">
          © {new Date().getFullYear()} BluePeak Studio
        </p>
      </div>
    </div>
  );
}
