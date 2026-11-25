import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sprout, Mail, Lock, ArrowRight, ShieldCheck, UserCheck, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = location.state?.from?.pathname || null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    try {
      setLoading(true);
      const res = await login(email, password);
      if (res.success) {
        toast.success(`Welcome back, ${res.user.name}!`);
        if (redirectPath) {
          navigate(redirectPath, { replace: true });
        } else if (res.user.role === 'farmer') {
          navigate('/dashboard/farmer');
        } else if (res.user.role === 'admin') {
          navigate('/dashboard/admin');
        } else {
          navigate('/marketplace');
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (demoEmail, demoRole) => {
    setEmail(demoEmail);
    setPassword('Password123!');
    try {
      setLoading(true);
      const res = await login(demoEmail, 'Password123!');
      if (res.success) {
        toast.success(`Logged in as Demo ${demoRole}: ${res.user.name}`);
        if (res.user.role === 'farmer') navigate('/dashboard/farmer');
        else if (res.user.role === 'admin') navigate('/dashboard/admin');
        else navigate('/marketplace');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Demo login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/30">
            <Sprout className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Sign in to AgriConnect</h2>
          <p className="text-xs text-slate-500">
            Direct marketplace connecting farmers and verified buyers
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-xl shadow-slate-200/50 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 pl-10 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700">Password</label>
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 pl-10 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs shadow-md shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* 1-Click Demo Login Shortcuts */}
          <div className="border-t border-slate-100 pt-5">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider text-center mb-3">
              Fast Testing — 1-Click Demo Login
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleDemoLogin('ramesh.farmer@agriconnect.com', 'Farmer')}
                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl p-2 text-center transition-colors group"
              >
                <Sprout className="w-4 h-4 mx-auto mb-1 text-emerald-600 group-hover:scale-110 transition-transform" />
                <span className="block text-[11px] font-bold">Farmer</span>
              </button>

              <button
                type="button"
                onClick={() => handleDemoLogin('rahul.buyer@agriconnect.com', 'Buyer')}
                className="bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 rounded-xl p-2 text-center transition-colors group"
              >
                <UserCheck className="w-4 h-4 mx-auto mb-1 text-blue-600 group-hover:scale-110 transition-transform" />
                <span className="block text-[11px] font-bold">Buyer</span>
              </button>

              <button
                type="button"
                onClick={() => handleDemoLogin('admin@agriconnect.com', 'Admin')}
                className="bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-xl p-2 text-center transition-colors group"
              >
                <ShieldCheck className="w-4 h-4 mx-auto mb-1 text-amber-600 group-hover:scale-110 transition-transform" />
                <span className="block text-[11px] font-bold">Admin</span>
              </button>
            </div>
          </div>
        </div>

        {/* Link to Register */}
        <p className="text-center text-xs text-slate-600">
          New to AgriConnect?{' '}
          <Link to="/register" className="font-bold text-emerald-600 hover:text-emerald-700 hover:underline">
            Create an account (Farmer or Buyer)
          </Link>
        </p>
      </div>
    </div>
  );
}
