import React, { useState, useEffect } from 'react';
import { SignIn, SignUp, UserButton } from '@clerk/react';
import { Lock, LogOut, ShieldCheck, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../services/api';

export default function AuthPage({ onNavigate }) {
  const { user, setUser, loading, clerkConfigured, authError, logout } = useAuth();
  const [authTab, setAuthTab] = useState('signin'); // 'signin' | 'signup'
  const [accountEdit, setAccountEdit] = useState({
    display_name: '',
    college_email: '',
  });
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (user) {
      setAccountEdit({
        display_name: user.display_name || '',
        college_email: user.college_email || '',
      });
    }
  }, [user]);

  const handleUpdateAccount = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setStatusMsg('');
    const res = await apiClient.updateAccountProfile(accountEdit);
    if (res.ok) {
      setUser(res.data.user);
      setStatusMsg('Profile & college verification status updated.');
    } else {
      setErrorMsg(res.error);
    }
  };

  if (!clerkConfigured) {
    return (
      <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-lg mx-auto space-y-6">
        <div className="p-6 rounded-2xl bg-pure/90 border border-lavender-lilac space-y-3 text-xs sm:text-sm text-slate-soft">
          <div className="flex items-center space-x-2 text-slate-deep font-semibold">
            <AlertCircle className="w-4 h-4 text-lavender-periwinkle" />
            <span>Clerk Configuration Required</span>
          </div>
          <p className="leading-relaxed">
            Set <code>VITE_CLERK_PUBLISHABLE_KEY</code> in your local <code>.env</code> file (and <code>CLERK_JWKS_URL</code> in <code>ml-service/.env</code>) to enable Google Sign-In via Clerk.
          </p>
          <p className="text-xs text-slate-muted">
            Crisis support and helplines remain accessible without signing in.
          </p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="py-16 text-center text-sm text-slate-soft">
        Checking your session...
      </div>
    );
  }

  if (user) {
    return (
      <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto space-y-8">
        <header className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-lavender-periwinkle">
              Your Private Account (Clerk)
            </p>
            <h1 className="text-3xl font-display font-semibold text-slate-deep">
              Hello, {user.display_name}
            </h1>
            <p className="text-xs text-slate-soft">
              College verification status:{' '}
              <span className="font-semibold text-slate-deep">
                {user.college_verified
                  ? 'Verified'
                  : 'Not verified (not currently required to use MANASU BUDDY)'}
              </span>
            </p>
          </div>
          <UserButton afterSignOutUrl="/" />
        </header>

        {authError && (
          <div className="p-3.5 rounded-xl bg-pastel-pink/60 border border-lavender-lilac text-xs text-slate-deep">
            Backend verification note: {authError}
          </div>
        )}
        {statusMsg && (
          <div className="p-3.5 rounded-xl bg-sky-pale/60 border border-sky-muted text-xs font-semibold text-slate-deep">
            {statusMsg}
          </div>
        )}
        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-pastel-pink/60 border border-lavender-lilac text-xs font-semibold text-slate-deep">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleUpdateAccount} className="p-6 rounded-2xl bg-pure/90 border border-lavender-lilac/70 space-y-4">
          <h2 className="font-display font-semibold text-lg text-slate-deep">
            Public Display Name & Optional College Email
          </h2>
          <p className="text-xs text-slate-soft">
            Google Sign-In authenticates your account. College email verification is currently optional, and your private email is never shown to other students.
          </p>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-deep mb-1">
                Public Display Name (shown in MANASU BUDDY)
              </label>
              <input
                type="text"
                required
                value={accountEdit.display_name}
                onChange={(e) => setAccountEdit({ ...accountEdit, display_name: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-lavender-lilac text-sm bg-cloud"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-deep mb-1">
                Institutional College Email
              </label>
              <input
                type="email"
                value={accountEdit.college_email}
                onChange={(e) => setAccountEdit({ ...accountEdit, college_email: e.target.value })}
                placeholder="you@college.edu"
                className="w-full p-2.5 rounded-xl border border-lavender-lilac text-sm bg-cloud"
              />
            </div>
          </div>
          <button type="submit" className="px-5 py-2 rounded-full bg-slate-deep text-pure text-xs font-semibold">
            Save Changes
          </button>
        </form>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('journal')}
            className="px-5 py-2.5 rounded-full bg-slate-deep text-pure text-xs font-semibold"
          >
            Open Private Journal
          </button>
          <button
            onClick={() => onNavigate('buddy')}
            className="px-5 py-2.5 rounded-full bg-sky-pale text-slate-deep text-xs font-semibold"
          >
            Open Manasu Buddy
          </button>
          <button
            onClick={logout}
            className="px-5 py-2.5 rounded-full border border-lavender-lilac text-slate-soft text-xs font-semibold flex items-center space-x-1.5 hover:bg-pure"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-md mx-auto space-y-6">
      <header className="text-center space-y-2">
        <div className="w-10 h-10 rounded-full bg-lavender-mist border border-lavender-lilac flex items-center justify-center mx-auto text-lavender-periwinkle">
          <Lock className="w-4 h-4" />
        </div>
        <h1 className="text-3xl font-display font-semibold text-slate-deep">
          Sign In with Google
        </h1>
        <p className="text-xs text-slate-soft">
          Powered by Clerk for secure, private student sessions.
        </p>
      </header>

      <div className="flex justify-center gap-2 text-xs">
        <button
          onClick={() => setAuthTab('signin')}
          className={`px-4 py-1.5 rounded-full font-semibold ${
            authTab === 'signin'
              ? 'bg-slate-deep text-pure'
              : 'bg-pure/80 text-slate-soft border border-lavender-lilac/60'
          }`}
        >
          Sign In
        </button>
        <button
          onClick={() => setAuthTab('signup')}
          className={`px-4 py-1.5 rounded-full font-semibold ${
            authTab === 'signup'
              ? 'bg-slate-deep text-pure'
              : 'bg-pure/80 text-slate-soft border border-lavender-lilac/60'
          }`}
        >
          Sign Up
        </button>
      </div>

      <div className="flex justify-center">
        {authTab === 'signin' ? <SignIn routing="virtual" /> : <SignUp routing="virtual" />}
      </div>

      <div className="p-4 rounded-2xl bg-sky-pale/40 border border-sky-muted/60 text-xs text-slate-soft flex items-start space-x-2">
        <ShieldCheck className="w-4 h-4 text-lavender-periwinkle shrink-0 mt-0.5" />
        <p>Crisis support and helplines never require signing in.</p>
      </div>
    </div>
  );
}
