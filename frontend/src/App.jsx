import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import api from './api';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ResumeUploadPage from './pages/ResumeUploadPage';
import SkillGapPage from './pages/SkillGapPage';
import ReadinessScorePage from './pages/ReadinessScorePage';
import RoadmapPage from './pages/RoadmapPage';
import RecommendationsPage from './pages/RecommendationsPage';
import { LogOut, LayoutDashboard, FileUp, ShieldAlert, Award, Compass, BookOpen, Menu, X } from 'lucide-react';

function ProtectedLayout({ children, user, handleLogout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/dashboard" className="flex items-center space-x-2">
                <div className="bg-indigo-600 p-2 rounded-lg text-white">
                  <Compass className="h-6 w-6" />
                </div>
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                  AI Career Copilot
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1 text-sm font-medium">
              <Link to="/dashboard" className="flex items-center space-x-1.5 px-3 py-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white transition">
                <LayoutDashboard className="h-4 w-4" />
                <span>Dashboard</span>
              </Link>
              <Link to="/upload" className="flex items-center space-x-1.5 px-3 py-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white transition">
                <FileUp className="h-4 w-4" />
                <span>Upload Resume</span>
              </Link>
              <Link to="/gap-report" className="flex items-center space-x-1.5 px-3 py-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white transition">
                <ShieldAlert className="h-4 w-4" />
                <span>Skill Gap</span>
              </Link>
              <Link to="/readiness" className="flex items-center space-x-1.5 px-3 py-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white transition">
                <Award className="h-4 w-4" />
                <span>Readiness</span>
              </Link>
              <Link to="/roadmap" className="flex items-center space-x-1.5 px-3 py-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white transition">
                <BookOpen className="h-4 w-4" />
                <span>Roadmap</span>
              </Link>
              <Link to="/recommendations" className="flex items-center space-x-1.5 px-3 py-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white transition">
                <Compass className="h-4 w-4" />
                <span>Companies & Prep</span>
              </Link>
            </nav>

            {/* User Info / Logout */}
            <div className="hidden md:flex items-center space-x-4">
              <span className="text-slate-400 text-xs">
                Welcome, <strong className="text-slate-200">{user.name}</strong>
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-md text-xs font-semibold bg-slate-800 hover:bg-rose-900/40 text-slate-300 hover:text-rose-200 border border-slate-700 hover:border-rose-800 transition"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-850 px-2 pt-2 pb-4 space-y-1">
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2 px-3 py-2.5 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white"
            >
              <LayoutDashboard className="h-5 w-5" />
              <span>Dashboard</span>
            </Link>
            <Link
              to="/upload"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2 px-3 py-2.5 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white"
            >
              <FileUp className="h-5 w-5" />
              <span>Upload Resume</span>
            </Link>
            <Link
              to="/gap-report"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2 px-3 py-2.5 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white"
            >
              <ShieldAlert className="h-5 w-5" />
              <span>Skill Gap</span>
            </Link>
            <Link
              to="/readiness"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2 px-3 py-2.5 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white"
            >
              <Award className="h-5 w-5" />
              <span>Readiness</span>
            </Link>
            <Link
              to="/roadmap"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2 px-3 py-2.5 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white"
            >
              <BookOpen className="h-5 w-5" />
              <span>Roadmap</span>
            </Link>
            <Link
              to="/recommendations"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2 px-3 py-2.5 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white"
            >
              <Compass className="h-5 w-5" />
              <span>Companies & Prep</span>
            </Link>
            <div className="border-t border-slate-800 mt-3 pt-3 px-3 flex justify-between items-center">
              <span className="text-slate-400 text-xs">{user.name}</span>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-md text-xs font-semibold bg-rose-950/50 hover:bg-rose-900/80 text-rose-200 border border-rose-900 transition"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-850 py-4 text-center text-xs text-slate-500">
        © 2026 AI Career Copilot. Empowering students for placement readiness.
      </footer>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [targetRoleId, setTargetRoleId] = useState(() => localStorage.getItem('targetRoleId') || '1');
  const [targetRoleName, setTargetRoleName] = useState(() => localStorage.getItem('targetRoleName') || 'Software Engineer');

  useEffect(() => {
    // Check for logged in user in localStorage
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('token');
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('targetRoleId');
    localStorage.removeItem('targetRoleName');
    setUser(null);
  };

  const updateTargetRole = (id, name) => {
    localStorage.setItem('targetRoleId', id);
    localStorage.setItem('targetRoleName', name);
    setTargetRoleId(id.toString());
    setTargetRoleName(name);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LandingPage />} />
        
        <Route 
          path="/login" 
          element={user ? <Navigate to="/dashboard" /> : <AuthPage isLogin={true} handleLogin={handleLogin} />} 
        />
        <Route 
          path="/register" 
          element={user ? <Navigate to="/dashboard" /> : <AuthPage isLogin={false} handleLogin={handleLogin} />} 
        />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            user ? (
              <ProtectedLayout user={user} handleLogout={handleLogout}>
                <DashboardPage user={user} targetRoleId={targetRoleId} targetRoleName={targetRoleName} />
              </ProtectedLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/upload"
          element={
            user ? (
              <ProtectedLayout user={user} handleLogout={handleLogout}>
                <ResumeUploadPage 
                  targetRoleId={targetRoleId} 
                  targetRoleName={targetRoleName} 
                  updateTargetRole={updateTargetRole} 
                />
              </ProtectedLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/gap-report"
          element={
            user ? (
              <ProtectedLayout user={user} handleLogout={handleLogout}>
                <SkillGapPage targetRoleId={targetRoleId} targetRoleName={targetRoleName} />
              </ProtectedLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/readiness"
          element={
            user ? (
              <ProtectedLayout user={user} handleLogout={handleLogout}>
                <ReadinessScorePage user={user} targetRoleId={targetRoleId} targetRoleName={targetRoleName} />
              </ProtectedLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/roadmap"
          element={
            user ? (
              <ProtectedLayout user={user} handleLogout={handleLogout}>
                <RoadmapPage user={user} targetRoleId={targetRoleId} targetRoleName={targetRoleName} />
              </ProtectedLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/recommendations"
          element={
            user ? (
              <ProtectedLayout user={user} handleLogout={handleLogout}>
                <RecommendationsPage targetRoleName={targetRoleName} />
              </ProtectedLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
