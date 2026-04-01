import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

const validate = (form, isRegister) => {
  const errs = {};
  if (!form.email.trim()) errs.email = 'Email is required';
  else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email';
  if (!form.password) errs.password = 'Password is required';
  else if (isRegister && form.password.length < 6) errs.password = 'Min. 6 characters';
  return errs;
};

const LoginPage = () => {
  const { user, login, register, loading } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  if (user) return <Navigate to="/dashboard" replace />;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }));
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form, isRegister);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const fn = isRegister ? register : login;
    const result = await fn(form.email, form.password);
    if (!result.success) setServerError(result.message);
  };

  const toggleMode = () => {
    setIsRegister((v) => !v);
    setErrors({});
    setServerError('');
    setForm({ email: '', password: '' });
  };

  return (
    <div className="min-h-screen flex">

      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-slate-950 flex-col justify-between p-14">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-sky-500/6 rounded-full blur-3xl pointer-events-none" />

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/40">
            <span className="font-display font-bold text-slate-950 text-base">L</span>
          </div>
          <span className="font-display text-xl text-slate-100 tracking-wide">LeadFlow</span>
        </div>

        {/* Center copy */}
        <div className="relative space-y-6">
          <p className="text-xs font-mono text-brand-400 tracking-[0.2em] uppercase">Lead Management</p>
          <h2 className="font-display text-5xl text-slate-100 leading-tight">
            Turn prospects<br />
            into <em className="text-brand-400 not-italic">clients.</em>
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
            A focused workspace to track, nurture, and close every lead — with clarity.
          </p>
          <div className="flex gap-3 pt-2">
            {[['New', 'sky'], ['Contacted', 'amber'], ['Closed', 'green']].map(([label, color]) => (
              <div key={label} className={`px-3 py-1.5 rounded-full text-xs font-semibold border
                ${color === 'sky' ? 'bg-sky-500/10 text-sky-400 border-sky-500/20' :
                  color === 'amber' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                  'bg-brand-500/10 text-brand-400 border-brand-500/20'}`}>
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <div className="relative">
          <p className="font-display italic text-slate-600 text-sm leading-relaxed">
            "Great sales teams don't chase leads.<br />They manage them."
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 bg-slate-950/95">
        <div className="w-full max-w-sm animate-slide-up">

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
              <span className="font-display font-bold text-slate-950 text-sm">L</span>
            </div>
            <span className="font-display text-lg text-slate-100">LeadFlow</span>
          </div>

          <div className="mb-8">
            <h1 className="font-display text-4xl text-slate-100 leading-tight">
              {isRegister ? 'Create your account.' : 'Welcome back.'}
            </h1>
            <p className="text-slate-500 text-sm mt-3">
              {isRegister
                ? 'Start managing your leads in seconds.'
                : 'Sign in to access your dashboard.'}
            </p>
          </div>

          {serverError && (
            <div className="mb-5 px-4 py-3 bg-red-500/8 border border-red-500/20 rounded-xl text-sm text-red-400">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                <input
                  type="email" name="email" value={form.email}
                  onChange={handleChange} placeholder="you@example.com"
                  autoComplete="email"
                  className={`input-field pl-11 ${errors.email ? 'border-red-500/60 focus:border-red-500' : ''}`}
                />
              </div>
              {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                <input
                  type={showPw ? 'text' : 'password'} name="password" value={form.password}
                  onChange={handleChange}
                  placeholder={isRegister ? 'Min. 6 characters' : '••••••••'}
                  autoComplete={isRegister ? 'new-password' : 'current-password'}
                  className={`input-field pl-11 pr-11 ${errors.password ? 'border-red-500/60 focus:border-red-500' : ''}`}
                />
                <button type="button" onClick={() => setShowPw(v => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400 transition-colors">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1.5 text-xs text-red-400">{errors.password}</p>}
            </div>

            <button
              type="submit" disabled={loading}
              className="btn-primary w-full justify-center py-3.5 mt-2 text-[15px] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading
                ? <><Spinner size="sm" />{isRegister ? 'Creating…' : 'Signing in…'}</>
                : <>{isRegister ? 'Create Account' : 'Sign In'} <ArrowRight className="w-4 h-4" /></>
              }
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-800 text-center">
            <p className="text-sm text-slate-600">
              {isRegister ? 'Already have an account? ' : "Don't have an account? "}
              <button onClick={toggleMode} className="text-brand-400 hover:text-brand-300 font-semibold transition-colors">
                {isRegister ? 'Sign in' : 'Sign up free'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
