import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, LogIn, Lock, Mail, Shield, Wrench, User } from 'lucide-react';

export default function Login() {
  const [roleType, setRoleType] = useState('user'); // 'user' | 'technician' | 'admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleTabSwitch = (type) => {
    setRoleType(type);
    setError('');
    setEmail('');
    setPassword('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!password.trim()) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);

    try {
      await login(email, password, roleType);
      if (roleType === 'technician') {
        navigate('/technician-panel');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Sign in failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Google sign-in failed');
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] w-full flex items-center justify-center p-4 md:p-8 bg-slate-950 text-slate-100 font-sans relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Login Card - Centered */}
      <div className="w-full max-w-md mx-auto bg-slate-900/90 backdrop-blur-2xl border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl relative z-10 space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-amber-500/20">
            <Zap className="w-7 h-7 text-slate-950 stroke-[2.5]" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">Project P2 Access Portal</h1>
          <p className="text-xs text-slate-400">Team Surya • Smart Solar Energy Diagnostics</p>
        </div>

        {/* 3 Role Selection Tabs (User | Technician | Admin) */}
        <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-2xl border border-slate-800 text-xs">
          <button
            type="button"
            onClick={() => handleTabSwitch('user')}
            className={`py-2 px-1 rounded-xl font-bold flex items-center justify-center space-x-1 transition ${roleType === 'user' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            <User className="w-3.5 h-3.5" />
            <span>User</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabSwitch('technician')}
            className={`py-2 px-1 rounded-xl font-bold flex items-center justify-center space-x-1 transition ${roleType === 'technician' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>Technician</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabSwitch('admin')}
            className={`py-2 px-1 rounded-xl font-bold flex items-center justify-center space-x-1 transition ${roleType === 'admin' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Admin</span>
          </button>
        </div>

        {error && (
          <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs p-3 rounded-2xl font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Role Header Description */}
          <div className="text-center text-[11px] text-slate-400 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
            {roleType === 'user' && "Sign in as Solar Plant Owner / Regular Customer."}
            {roleType === 'technician' && "Technician Portal Access. (Accounts registered by Admin)"}
            {roleType === 'admin' && "System Administrator Access. (Single designated Admin email)"}
          </div>

          {/* Email Address Field */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              {roleType === 'admin' ? 'Admin Email Address' : roleType === 'technician' ? 'Technician Email Address' : 'User Email Address'}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={roleType === 'admin' ? 'admin@surya-p2.io' : roleType === 'technician' ? 'technician@surya-p2.io' : 'user@domain.com'}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-2.5 pl-10 pr-4 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-2.5 pl-10 pr-4 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs rounded-2xl shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 transition disabled:opacity-50"
          >
            <LogIn className="w-4 h-4 stroke-[2.5]" />
            <span>
              {loading
                ? 'Authenticating...'
                : roleType === 'admin'
                ? 'Sign In as Admin'
                : roleType === 'technician'
                ? 'Sign In as Technician'
                : 'Sign In as User'}
            </span>
          </button>
        </form>

        {/* Social SSO for Regular Users */}
        {roleType === 'user' && (
          <button
            onClick={handleGoogleSignIn}
            className="w-full py-2.5 bg-slate-950 hover:bg-slate-800 text-slate-300 font-bold text-xs rounded-2xl border border-slate-800 flex items-center justify-center space-x-2 transition"
          >
            <span>Sign In with Google</span>
          </button>
        )}

        {/* User Registration Link */}
        <div className="text-center text-xs text-slate-400 pt-2 border-t border-slate-800/80">
          {roleType === 'user' ? (
            <>
              Don't have a solar account?{' '}
              <Link to="/register" className="text-amber-400 font-bold hover:underline">
                Register Here
              </Link>
            </>
          ) : roleType === 'admin' ? (
            <span className="text-[11px] text-slate-400">Admin email is single fixed account.</span>
          ) : (
            <span className="text-[11px] text-slate-400">Technician accounts are added by Admin.</span>
          )}
        </div>

      </div>
    </div>
  );
}
