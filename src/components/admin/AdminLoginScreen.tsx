import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { User } from 'firebase/auth';
import {
  AuthErrorInfo,
  checkAdminRedirectResult,
  formatFirebaseAuthError,
  getFirebaseAuthorizedDomainsUrl,
  getFirebaseProjectId,
  signInAdminWithEmailPassword,
  signInAdminWithGoogle,
  signOutAdmin,
} from '../../lib/firebase';

interface AdminLoginScreenProps {
  currentUser: User | null;
  authChecking: boolean;
  deniedReason?: string;
  onBackToSite: () => void;
}

export const AdminLoginScreen: React.FC<AdminLoginScreenProps> = ({
  currentUser,
  authChecking,
  deniedReason,
  onBackToSite,
}) => {
  const [signingIn, setSigningIn] = useState(false);
  const [errorInfo, setErrorInfo] = useState<AuthErrorInfo | null>(null);
  const [copiedHost, setCopiedHost] = useState(false);

  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    checkAdminRedirectResult().catch((err) => {
      setErrorInfo(formatFirebaseAuthError(err));
    });
  }, []);

  const handleGoogleLogin = async (useRedirect: boolean = false) => {
    setErrorInfo(null);
    setSigningIn(true);
    try {
      await signInAdminWithGoogle(useRedirect);
    } catch (err: any) {
      setErrorInfo(formatFirebaseAuthError(err));
    } finally {
      setSigningIn(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    setErrorInfo(null);
    setSigningIn(true);
    try {
      await signInAdminWithEmailPassword(email, password);
    } catch (err: any) {
      setErrorInfo(formatFirebaseAuthError(err));
    } finally {
      setSigningIn(false);
    }
  };

  const copyHostname = () => {
    const host = errorInfo?.hostname || window.location.hostname;
    if (navigator.clipboard && host) {
      navigator.clipboard.writeText(host);
      setCopiedHost(true);
      setTimeout(() => setCopiedHost(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--m3-surface)] text-[var(--m3-on-surface)] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full blur-[120px] opacity-35"
        style={{ background: 'radial-gradient(circle, var(--m3-primary) 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full blur-[120px] opacity-25"
        style={{ background: 'radial-gradient(circle, var(--m3-tertiary) 0%, transparent 70%)' }}
      />

      <div className="w-full max-w-md liquid-glass-card rounded-3xl p-7 sm:p-9 space-y-6 relative z-10">
        <div className="flex items-center justify-between">
          <button
            onClick={onBackToSite}
            className="text-xs font-bold text-[var(--m3-primary)] hover:underline flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to CycleSync Site</span>
          </button>

          <span className="px-2.5 py-1 rounded-full bg-[var(--m3-surface-container)] text-[10px] font-mono font-bold text-[var(--m3-on-surface-muted)]">
            {getFirebaseProjectId()}
          </span>
        </div>

        <div className="text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] flex items-center justify-center shadow-md">
            {deniedReason && currentUser ? (
              <ShieldAlert className="w-8 h-8 text-rose-600 dark:text-rose-300" />
            ) : (
              <KeyRound className="w-8 h-8" />
            )}
          </div>

          <h1 className="text-2xl font-extrabold font-display">CycleSync Admin Portal</h1>
          <p className="text-xs sm:text-sm text-[var(--m3-on-surface-muted)]">
            Authorized access only. Manage APK releases, multilingual CMS content, Android update manifests, and support tickets.
          </p>
        </div>

        {authChecking ? (
          <div className="py-8 flex flex-col items-center gap-3 text-xs font-bold text-[var(--m3-on-surface-muted)]">
            <Loader2 className="w-6 h-6 animate-spin text-[var(--m3-primary)]" />
            <span>Verifying Firebase admin permissions...</span>
          </div>
        ) : currentUser && deniedReason ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs space-y-2">
              <div className="font-extrabold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" />
                <span>Access Denied</span>
              </div>
              <p className="text-[var(--m3-on-surface-muted)] leading-relaxed">{deniedReason}</p>
              <div className="p-2.5 rounded-xl bg-[var(--m3-surface)] border border-[var(--m3-outline)] font-mono text-[11px] break-all">
                <div>Email: {currentUser.email}</div>
                <div>UID: {currentUser.uid}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => handleGoogleLogin(false)}
                className="py-3 px-4 rounded-2xl bg-[var(--m3-primary)] text-[var(--m3-on-primary)] text-xs font-extrabold m3-pressable"
              >
                Switch Account
              </button>
              <button
                onClick={() => signOutAdmin()}
                className="py-3 px-4 rounded-2xl bg-[var(--m3-surface-container)] text-xs font-bold flex items-center justify-center gap-1.5 m3-pressable"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {errorInfo?.isUnauthorizedDomain ? (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/35 text-xs space-y-3">
                <div className="font-extrabold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Add Domain to Firebase Console</span>
                </div>
                <p className="text-[var(--m3-on-surface-muted)] leading-relaxed">
                  Firebase Auth blocks Google Sign-In until this hosting domain is whitelisted under{' '}
                  <strong>Authentication → Settings → Authorized domains</strong>:
                </p>
                <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[var(--m3-surface)] border border-[var(--m3-outline)] font-mono text-[11px]">
                  <span className="truncate font-bold">{errorInfo.hostname}</span>
                  <button
                    type="button"
                    onClick={copyHostname}
                    className="px-2.5 py-1 rounded-lg bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] font-sans font-bold inline-flex items-center gap-1 shrink-0"
                  >
                    {copiedHost ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedHost ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <a
                  href={getFirebaseAuthorizedDomainsUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-[var(--m3-primary)] hover:underline"
                >
                  <span>Open Firebase Authorized Domains</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ) : errorInfo ? (
              <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-700 dark:text-rose-300">
                {errorInfo.message}
              </div>
            ) : null}

            <button
              onClick={() => handleGoogleLogin(false)}
              disabled={signingIn}
              className="w-full py-3.5 px-5 rounded-2xl bg-[var(--m3-primary)] text-[var(--m3-on-primary)] font-extrabold text-sm shadow-lg flex items-center justify-center gap-2.5 disabled:opacity-60 m3-pressable"
            >
              {signingIn ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ShieldCheck className="w-4 h-4" />
              )}
              <span>{signingIn ? 'Signing in...' : 'Sign in with Google Admin'}</span>
            </button>

            <div className="flex items-center justify-between text-[11px] font-bold px-1">
              <button
                type="button"
                onClick={() => handleGoogleLogin(true)}
                disabled={signingIn}
                className="text-[var(--m3-primary)] hover:underline"
              >
                Mobile Redirect Sign-In
              </button>
              <button
                type="button"
                onClick={() => setShowEmailForm((prev) => !prev)}
                className="text-[var(--m3-on-surface-muted)] hover:text-[var(--m3-primary)] flex items-center gap-1"
              >
                <Mail className="w-3 h-3" />
                <span>{showEmailForm ? 'Hide Email Login' : 'Use Email / Password'}</span>
              </button>
            </div>

            {showEmailForm && (
              <form
                onSubmit={handleEmailLogin}
                className="p-4 rounded-2xl bg-[var(--m3-surface-container)]/70 border border-[var(--m3-outline)] space-y-2.5"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Admin Email"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs outline-none focus:border-[var(--m3-primary)]"
                />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs outline-none focus:border-[var(--m3-primary)]"
                />
                <button
                  type="submit"
                  disabled={signingIn}
                  className="w-full py-2.5 rounded-xl bg-[var(--m3-tertiary)] text-white text-xs font-extrabold m3-pressable"
                >
                  Sign in with Email
                </button>
              </form>
            )}

            <div className="p-3.5 rounded-2xl bg-[var(--m3-surface-container)]/70 border border-[var(--m3-outline)] text-[11px] text-[var(--m3-on-surface-muted)] leading-relaxed">
              Protected by Firebase Authentication & Firestore <code className="font-mono">admin_roles</code> rules. Personal user cycle logs are never accessible here.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
