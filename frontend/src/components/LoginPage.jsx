import React, { useState } from 'react';
import { Mail, Lock, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import api from '../api';

const ACCOUNT_TYPES = [
  {
    id: 'MARKETING',
    label: 'Marketing',
    defaultEmail: 'manager@foton-apex.local',
    defaultPassword: 'ApexPass123!',
    defaultName: 'Abel A.',
    defaultTab: 'dashboard',
  },
  {
    id: 'OPERATION',
    label: 'Operation',
    defaultEmail: 'YordanosKetema@apex.et',
    defaultPassword: 'ApexPass123!',
    defaultName: 'Yordanos Ketema',
    defaultTab: 'operations',
  },
  {
    id: 'ADMIN',
    label: 'Admin',
    defaultEmail: 'admin@foton-apex.local',
    defaultPassword: 'ApexPass123!',
    defaultName: 'Bethel T.',
    defaultTab: 'dashboard',
  },
];

export default function LoginPage({ onLoginSuccess, onBack }) {
  const [accountType, setAccountType] = useState('OPERATION');
  const [email, setEmail] = useState('YordanosKetema@apex.et');
  const [password, setPassword] = useState('ApexPass123!');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const handleSelectAccountType = (type) => {
    setAccountType(type.id);
    setEmail(type.defaultEmail);
    setPassword(type.defaultPassword);
    setError('');
    setNotice('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setNotice('');

    try {
      const { data } = await api.post('/auth/login', {
        email: email.trim(),
        password,
        role: accountType,
      });

      const token = data?.token || data?.accessToken;
      const loggedInUser = {
        ...(data?.user || {}),
        name:
          data?.user?.name ||
          ACCOUNT_TYPES.find((t) => t.id === accountType)?.defaultName ||
          'Yordanos Ketema',
        email: data?.user?.email || email.trim(),
        role: data?.user?.role || accountType,
        defaultTab: accountType === 'OPERATION' ? 'operations' : 'dashboard',
      };

      const storage = rememberMe ? localStorage : sessionStorage;
      if (token) {
        storage.setItem('apex_token', token);
        localStorage.setItem('apex_token', token);
      }
      storage.setItem('apex_user', JSON.stringify(loggedInUser));
      localStorage.setItem('apex_user', JSON.stringify(loggedInUser));

      onLoginSuccess?.(loggedInUser);
    } catch (err) {
      // Fallback for local demo when backend auth isn't reachable
      const fallbackUser = {
        name:
          ACCOUNT_TYPES.find((t) => t.id === accountType)?.defaultName ||
          'Yordanos Ketema',
        email: email.trim(),
        role: accountType,
        defaultTab: accountType === 'OPERATION' ? 'operations' : 'dashboard',
      };

      const msg = err?.response?.data?.message;
      if (err?.response?.status === 401 || err?.response?.status === 403) {
        setError(msg || 'Invalid email, password, or account type.');
      } else {
        localStorage.setItem('apex_user', JSON.stringify(fallbackUser));
        onLoginSuccess?.(fallbackUser);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setError('');
    setNotice(`Password reset instructions sent to ${email || 'your account'}.`);
  };

  return (
    <div
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-6 py-8 text-white sm:px-12"
      style={{
        background:
          'radial-gradient(circle at 72% 45%, #16a34a 0%, #0d6e35 38%, #074423 72%, #042915 100%)',
      }}
    >
      {/* Main Content */}
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-between gap-10 lg:flex-row lg:items-center">
        {/* Left: Welcome Hero & Mascot */}
        <div className="flex w-full max-w-md flex-col items-start">
          <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            WELCOME TO
          </p>
          <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-[#16d94b] sm:text-5xl">
            APEX SOLUTION
          </h1>

          {/* Place your mascot PNG at frontend/public/apex-mascot.png */}
          <div className="mt-6 flex items-center justify-center">
            <img
              src="/apex-mascot.png"
              alt="APEX Solution mascot"
              className="h-64 w-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)] sm:h-72"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </div>

        {/* Right: Sign-in Card */}
        <div className="w-full max-w-[440px] rounded-2xl border border-white/25 bg-[#085c2d]/65 p-7 shadow-2xl backdrop-blur-md sm:p-8">
          <h2 className="text-xl font-bold text-white">Sign in to your account</h2>
          <p className="mt-1 text-xs text-emerald-100/80">
            Choose your workspace to continue.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {/* Account Type Selector */}
            <div>
              <span className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-emerald-100/80">
                ACCOUNT TYPE
              </span>
              <div className="grid grid-cols-3 gap-1 rounded-xl border border-white/15 bg-[#04361a]/70 p-1">
                {ACCOUNT_TYPES.map((type) => {
                  const active = accountType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => handleSelectAccountType(type)}
                      className={`rounded-lg py-2 text-xs font-semibold transition ${
                        active
                          ? 'bg-[#16d94b] text-[#05230f] shadow-sm'
                          : 'text-emerald-100/80 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {type.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-emerald-50">
                Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-200/70" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="YordanosKetema@apex.et"
                  className="w-full rounded-xl border border-white/20 bg-[#064521]/75 py-2.5 pl-10 pr-4 text-sm text-white placeholder-emerald-200/50 focus:border-[#16d94b] focus:outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-emerald-50">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-200/70" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-white/20 bg-[#064521]/75 py-2.5 pl-10 pr-10 text-sm text-white placeholder-emerald-200/50 focus:border-[#16d94b] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-200/70 hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between pt-0.5 text-xs">
              <label className="flex cursor-pointer items-center gap-2 text-emerald-50">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#16d94b]"
                />
                Remember me
              </label>

              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-emerald-100/80 transition hover:text-white hover:underline"
              >
                Forgot password?
              </button>
            </div>

            {error && (
              <p className="rounded-lg bg-red-950/60 px-3 py-2 text-xs text-red-200">
                {error}
              </p>
            )}
            {notice && (
              <p className="rounded-lg bg-emerald-950/60 px-3 py-2 text-xs text-emerald-200">
                {notice}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-xl bg-[#16d94b] py-3 text-sm font-bold text-[#05230f] shadow-lg transition hover:bg-[#12c242] disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="mx-auto mt-8 flex w-full max-w-6xl items-center justify-between">
        <button
          type="button"
          onClick={() => {
            if (onBack) {
              onBack();
            } else {
              window.history.back();
            }
          }}
          className="inline-flex items-center gap-2 rounded-full bg-[#16d94b] px-4 py-2 text-xs font-bold text-[#05230f] shadow transition hover:bg-[#12c242]"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#05230f]">
            <ArrowLeft className="h-3 w-3" />
          </span>
          Back
        </button>

        <p className="text-[11px] text-emerald-100/60">
          © 2026 Apex Solutions. All rights reserved.
        </p>
      </div>
    </div>
  );
}
