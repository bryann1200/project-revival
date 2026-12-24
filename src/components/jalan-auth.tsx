import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Mountain, CheckCircle2, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import hero from "@/assets/macritchie.jpg.asset.json";
import { safeReturnPath } from "@/lib/jalan-access";

type Mode = "signin" | "signup" | "forgot";
export function JalanAuth({ returnTo = "/trails", reset = false }: { returnTo?: string; reset?: boolean }) {
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(true);
  const [recovery, setRecovery] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const destination = safeReturnPath(returnTo);
  useEffect(() => {
    let active = true;
    const recoveryLink = window.location.hash.includes("type=recovery");
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (active && reset && session && (event === "PASSWORD_RECOVERY" || recoveryLink)) setRecovery(true);
    });
    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active) return;
      setChecking(false);
      if (sessionError) setError("Your sign-in link couldn’t be opened. Request a new email and try again.");
      if (reset) {
        setRecovery(Boolean(data.session && recoveryLink));
      } else if (data.session) window.location.assign(destination);
    }).catch(() => { if (active) { setChecking(false); setError("We couldn’t check your account. Please try again."); } });
    return () => { active = false; subscription.unsubscribe(); };
  }, [destination, reset]);
  const switchMode = (next: Mode) => { setMode(next); setError(""); setMessage(""); setPassword(""); setConfirm(""); };
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setMessage("");
    if ((reset || mode === "signup") && password !== confirm) { setError("Your passwords don’t match."); return; }
    setBusy(true);
    try {
      if (reset) {
        if (!recovery) throw new Error("Open the password-reset link from your email first.");
        const { error: authError } = await supabase.auth.updateUser({ password });
        if (authError) throw authError;
        setMessage("Your new password is saved. You’re ready for your next trail.");
      } else if (mode === "forgot") {
        const { error: authError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
        if (authError) throw authError;
        setMessage("If there’s an account with this email, you’ll receive a link to choose a new password.");
      } else if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: `${window.location.origin}/auth?returnTo=${encodeURIComponent(destination)}` } });
        if (authError) throw authError;
        if (data.session) window.location.assign(destination);
        else setMessage("Check your inbox. Verify your email using the link, then come back to sign in.");
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
        window.location.assign(destination);
      }
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "We couldn’t connect. Please try again.");
    } finally { setBusy(false); }
  }
  const title = reset ? "A fresh start." : mode === "signup" ? "Your next chapter starts here." : mode === "forgot" ? "Let’s get you back outside." : "Welcome back, explorer.";
  return <div className="jalan-auth">
    <aside className="auth-photo-panel">
      <img src={hero.url} alt="A suspension bridge through Singapore’s green forest canopy" width={1600} height={1067} fetchPriority="high" />
      <Link to="/" className="auth-brand"><Mountain aria-hidden="true" /> Jalan</Link>
      <div className="auth-photo-copy"><span>SINGAPORE, ONE TRAIL AT A TIME</span><h2>Good trails.<br />Great company.<br />Your next adventure.</h2><p>Discover a new side of Singapore. Save your favourites, share your stories, and get out there.</p></div>
      <span className="auth-photo-caption">MacRitchie TreeTop Walk · Singapore</span>
    </aside>
    <main className="auth-main">
      <Link to="/trails" className="auth-back"><ArrowLeft size={17} aria-hidden="true" /> Back to exploring</Link>
      <div className="auth-form-wrap">
        <div className="auth-emblem"><Mountain size={28} aria-hidden="true" /></div>
        <span className="auth-eyebrow">A LITTLE ADVENTURE GOES A LONG WAY</span>
        <h1>{title}</h1>
        <p className="auth-description">{reset ? "Choose a new password for your Jalan account." : mode === "signup" ? "Make room for more adventures. Create your free Jalan account." : mode === "forgot" ? "Enter your account email and we’ll send you a password-reset link." : "Sign in to explore trails in depth, save your routes, and share the journey."}</p>
        {!reset && mode !== "forgot" && <div className="auth-tabs" aria-label="Account options"><button type="button" aria-pressed={mode === "signin"} onClick={() => switchMode("signin")}>Sign in</button><button type="button" aria-pressed={mode === "signup"} onClick={() => switchMode("signup")}>Create account</button></div>}
        {checking ? <div className="auth-checking" role="status"><LoaderCircle className="auth-spinner" size={18} /> Checking your account…</div> : reset && !recovery ? <div className="auth-notice"><Mail size={22} /><h3>Open your email link</h3><p>Use the password-reset link in your inbox to securely choose a new password. If it has expired, request a new one.</p><Link to="/auth" className="auth-inline-link">Return to sign in</Link></div> : <form onSubmit={submit} className="auth-form">
          {!reset && <label htmlFor="auth-email">Email address<div className="auth-field"><Mail size={18} aria-hidden="true" /><Input id="auth-email" type="email" autoComplete="email" placeholder="you@example.com" required value={email} onChange={e => setEmail(e.target.value)} disabled={busy} /></div></label>}
          {(reset || mode !== "forgot") && <label htmlFor="auth-password">{reset ? "New password" : "Password"}<div className="auth-field"><LockKeyhole size={18} aria-hidden="true" /><Input id="auth-password" type={show ? "text" : "password"} autoComplete={reset || mode === "signup" ? "new-password" : "current-password"} minLength={8} placeholder={mode === "signup" || reset ? "At least 8 characters" : "Enter your password"} required value={password} onChange={e => setPassword(e.target.value)} disabled={busy} /><button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></label>}
          {(reset || mode === "signup") && <label htmlFor="auth-confirm">Confirm password<div className="auth-field"><LockKeyhole size={18} aria-hidden="true" /><Input id="auth-confirm" type={show ? "text" : "password"} autoComplete="new-password" minLength={8} placeholder="Re-enter your password" required value={confirm} onChange={e => setConfirm(e.target.value)} disabled={busy} /></div></label>}
          {!reset && mode === "signin" && <button className="auth-forgot" type="button" onClick={() => switchMode("forgot")}>Forgot your password?</button>}
          {error && <p className="auth-error" role="alert">{error}</p>}
          {message && <div className="auth-success" role="status"><CheckCircle2 size={20} /><p>{message}</p></div>}
          {reset && message ? <Button asChild className="auth-submit"><Link to="/trails">Explore trails <ArrowRight size={18} /></Link></Button> : <Button type="submit" className="auth-submit" disabled={busy}>{busy && <LoaderCircle className="auth-spinner" size={18} />}{busy ? "Please wait…" : reset ? "Save new password" : mode === "signup" ? "Create your account" : mode === "forgot" ? "Send reset link" : "Sign in"}{!busy && <ArrowRight size={18} />}</Button>}
          {mode === "forgot" && !reset && <button className="auth-inline-link" type="button" onClick={() => switchMode("signin")}>Back to sign in</button>}
        </form>}
        {!reset && <div className="auth-member-note"><LockKeyhole size={16} /><p>Free to explore. An account unlocks the whole journey.</p></div>}
        {!reset && mode === "signup" && <p className="auth-migration-note">Already used the original Jalan? Use the same email and choose a new password. Your original hikes will be linked when existing data is imported.</p>}
        {!reset && <Link to="/trails" className="auth-guest">Keep browsing as a guest <ArrowRight size={15} /></Link>}
      </div>
      <footer className="auth-footer">Made for little adventures, and the people who love them.</footer>
    </main>
  </div>;
}
