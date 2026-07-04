import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { Compass, Mail, Lock, User, AlertCircle, ArrowRight } from 'lucide-react';

export default function AuthPage({ isLogin, handleLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let response;
      if (isLogin) {
        response = await api.post('/auth/login', { email, password });
      } else {
        response = await api.post('/auth/register', { name, email, password });
      }

      const { token, user } = response.data;
      handleLogin(user, token);
      navigate('/dashboard');
    } catch (err) {
      if (err.response && err.response.data) {
        // Handle field validation errors or general error message
        const data = err.response.data;
        if (typeof data === 'object') {
          const firstKey = Object.keys(data)[0];
          setError(data[firstKey]);
        } else {
          setError(data);
        }
      } else {
        setError('Connection failed. Please ensure the backend server is running.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      {/* Left panel: Info Panel (hidden on mobile) */}
      <div className="hidden md:flex md:w-1/2 bg-slate-900 border-r border-slate-800 flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute top-[-20%] left-[-20%] w-[500px] h-[500px] rounded-full bg-indigo-900/10 blur-[100px] pointer-events-none"></div>
        
        {/* Header Logo */}
        <Link to="/" className="flex items-center space-x-2 relative z-10">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <Compass className="h-6 w-6" />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            AI Career Copilot
          </span>
        </Link>

        {/* Dynamic Copy */}
        <div className="my-auto max-w-md relative z-10">
          <h2 className="text-3xl font-extrabold text-white leading-snug">
            Uncover your true placement potential with our rule-based score evaluations.
          </h2>
          <p className="text-slate-400 mt-4 leading-relaxed">
            Get an instant review of your resume structure, keyword alignments, project impact metrics, and learning checklists.
          </p>

          <div className="mt-8 space-y-3.5">
            <div className="flex items-center space-x-3 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              <span className="text-sm">Predefined target role skills matching</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              <span className="text-sm">Placement score breakdowns (5 distinct areas)</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              <span className="text-sm">Milestone checkpoints for missing skills</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-xs text-slate-500 relative z-10">
          © 2026 AI Career Copilot. All data stored securely locally.
        </div>
      </div>

      {/* Right panel: Auth Form Panel */}
      <div className="flex-grow flex items-center justify-center p-6 sm:p-12 md:w-1/2">
        <div className="w-full max-w-md space-y-8 bg-slate-900/40 p-8 sm:p-10 rounded-2xl border border-slate-800 backdrop-blur-sm shadow-xl">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white">
              {isLogin ? 'Welcome back' : 'Create your account'}
            </h3>
            <p className="text-slate-400 text-sm mt-2">
              {isLogin ? 'Sign in to access your dashboard' : 'Join to start analyzing your resume'}
            </p>
          </div>

          {error && (
            <div className="flex items-start space-x-2 bg-rose-950/40 border border-rose-900/60 p-3 rounded-lg text-rose-300 text-xs">
              <AlertCircle className="h-4.5 w-4.5 text-rose-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 transition outline-none"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 transition outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 transition outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-indigo-500/20 transition text-sm cursor-pointer"
            >
              <span>{loading ? 'Processing...' : isLogin ? 'Sign In' : 'Create Account'}</span>
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          <div className="text-center text-xs text-slate-550 border-t border-slate-800/80 pt-6">
            {isLogin ? (
              <span>
                Don't have an account?{' '}
                <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-semibold underline">
                  Create one now
                </Link>
              </span>
            ) : (
              <span>
                Already have an account?{' '}
                <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold underline">
                  Sign in instead
                </Link>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
