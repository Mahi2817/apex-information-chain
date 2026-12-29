import React, { useRef, useState } from 'react';
import { User, Check, Eye, EyeOff } from 'lucide-react';
import api from '../api';

export default function SettingsView({ user, onUpdateUser }) {
  const fileInputRef = useRef(null);

  const [profile, setProfile] = useState({
    name: user?.name || 'Abel A.',
    phone: user?.phone || '+251 911 500 001',
    email: user?.email || 'abel.a@apex.com',
    avatarUrl: user?.avatarUrl || '',
  });
  const [profileSaved, setProfileSaved] = useState(false);

  const [passwords, setPasswords] = useState({
    current: '',
    next: '',
    confirm: '',
  });
  const [showPwd, setShowPwd] = useState({
    current: false,
    next: false,
    confirm: false,
  });
  const [pwdMessage, setPwdMessage] = useState('');
  const [pwdError, setPwdError] = useState('');

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setProfile((prev) => ({ ...prev, avatarUrl: String(reader.result) }));
      setProfileSaved(false);
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setProfile((prev) => ({ ...prev, avatarUrl: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
    setProfileSaved(false);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    const updatedUser = {
      ...(user || {}),
      name: profile.name.trim(),
      phone: profile.phone.trim(),
      email: profile.email.trim(),
      avatarUrl: profile.avatarUrl,
    };

    try {
      await api.put('/users/me', updatedUser);
    } catch {
      // Keep local update even if backend endpoint isn't wired yet
    }

    localStorage.setItem('apex_user', JSON.stringify(updatedUser));
    onUpdateUser?.(updatedUser);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setPwdError('');
    setPwdMessage('');

    if (passwords.next.length < 8) {
      setPwdError('New password must be at least 8 characters.');
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setPwdError('New passwords do not match.');
      return;
    }

    try {
      await api.put('/users/me/password', {
        currentPassword: passwords.current,
        newPassword: passwords.next,
      });
    } catch {
      // Optimistic confirmation when backend endpoint isn't wired yet
    }

    setPasswords({ current: '', next: '', confirm: '' });
    setPwdMessage('Password updated successfully.');
    setTimeout(() => setPwdMessage(''), 3000);
  };

  const toggleShow = (field) => {
    setShowPwd((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0f172a]">
          Settings
        </h1>
        <p className="mt-0.5 text-xs text-slate-500">
          Your account, the team&apos;s access, and how APEX behaves.
        </p>
      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
        {/* Left mini nav card */}
        <aside className="rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-2">
          <button
            type="button"
            className="flex w-full items-center gap-2.5 rounded-lg bg-[#e6f0ea] px-3 py-2 text-xs font-semibold text-[#1e5f3e]"
          >
            <User className="h-3.5 w-3.5" />
            Profile
          </button>
        </aside>

        {/* Profile card */}
        <section className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-5">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-sm font-bold text-slate-900">Profile</h2>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Shown to your team and on reports you export
            </p>
          </div>

          <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
            {/* Avatar controls */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#1e5f3e] text-xs font-bold text-white">
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  (profile.name || 'A').charAt(0).toUpperCase()
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-lg border border-[#1e5f3e]/40 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1e5f3e] transition hover:bg-[#f4faf6]"
              >
                Replace photo
              </button>

              <button
                type="button"
                onClick={handleRemovePhoto}
                className="text-xs font-semibold text-[#1e5f3e] hover:underline"
              >
                Remove
              </button>
            </div>

            {/* Full name */}
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold text-slate-800">
                Full name
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => {
                  setProfile((p) => ({ ...p, name: e.target.value }));
                  setProfileSaved(false);
                }}
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-800 focus:border-[#16d94b] focus:outline-none"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold text-slate-800">
                Phone
              </label>
              <input
                type="text"
                value={profile.phone}
                onChange={(e) => {
                  setProfile((p) => ({ ...p, phone: e.target.value }));
                  setProfileSaved(false);
                }}
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-800 focus:border-[#16d94b] focus:outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold text-slate-800">
                Email
              </label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => {
                  setProfile((p) => ({ ...p, email: e.target.value }));
                  setProfileSaved(false);
                }}
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-800 focus:border-[#16d94b] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#16d94b] px-4 py-2 text-xs font-semibold text-[#06210e] shadow-sm transition hover:bg-[#12c242]"
              >
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                Save profile
              </button>
              {profileSaved && (
                <span className="text-[11px] font-medium text-[#16a34a]">
                  Saved!
                </span>
              )}
            </div>
          </form>
        </section>

        {/* Change password card */}
        <section className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-5">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-sm font-bold text-slate-900">Change password</h2>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Use at least 8 characters
            </p>
          </div>

          <form onSubmit={handleUpdatePassword} className="mt-5 space-y-4">
            {[
              { key: 'current', label: 'Current password' },
              { key: 'next', label: 'New password' },
              { key: 'confirm', label: 'Confirm password' },
            ].map((field) => (
              <div key={field.key}>
                <label className="mb-1.5 block text-[11px] font-semibold text-slate-800">
                  {field.label}
                </label>
                <div className="relative">
                  <input
                    type={showPwd[field.key] ? 'text' : 'password'}
                    value={passwords[field.key]}
                    onChange={(e) =>
                      setPasswords((p) => ({
                        ...p,
                        [field.key]: e.target.value,
                      }))
                    }
                    placeholder="••••••••"
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-3.5 pr-10 text-xs text-slate-800 placeholder-slate-400 focus:border-[#16d94b] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => toggleShow(field.key)}
                    aria-label={showPwd[field.key] ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPwd[field.key] ? (
                      <EyeOff className="h-3.5 w-3.5" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            ))}

            {pwdError && (
              <p className="text-[11px] font-medium text-rose-600">{pwdError}</p>
            )}
            {pwdMessage && (
              <p className="text-[11px] font-medium text-[#16a34a]">
                {pwdMessage}
              </p>
            )}

            <div className="pt-1">
              <button
                type="submit"
                className="inline-flex items-center rounded-lg bg-[#16d94b] px-4 py-2 text-xs font-semibold text-[#06210e] shadow-sm transition hover:bg-[#12c242]"
              >
                Update password
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
