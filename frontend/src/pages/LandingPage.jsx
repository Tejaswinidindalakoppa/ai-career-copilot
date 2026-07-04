import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ShieldAlert, Award, BookOpen, ChevronRight, CheckCircle, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between overflow-x-hidden relative">
      {/* Background glow effects */}
      <div className="absolute top-[-10%] left-[-20%] w-[600px] h-[600px] rounded-full bg-indigo-900/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-violet-900/10 blur-[100px] pointer-events-none"></div>

      {/* Navigation Header */}
      <header className="border-b border-slate-800 bg-slate-900/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <Compass className="h-6 w-6" />
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              AI Career Copilot
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/login" className="text-sm font-semibold text-slate-300 hover:text-white transition">
              Sign In
            </Link>
            <Link 
              to="/register" 
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-lg hover:shadow-indigo-500/20 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center relative z-10">
        <div className="inline-flex items-center space-x-2 bg-indigo-950/60 border border-indigo-800/60 text-indigo-300 text-xs px-3.5 py-1.5 rounded-full mb-6 font-semibold backdrop-blur-sm">
          <span>🚀 Version 1.0 Release (Offline-ready MVP)</span>
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
          Bridge the Gap Between <br />
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            Academics and Placements
          </span>
        </h1>
        
        <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Upload your resume, select your dream role, and get a localized readiness assessment, personalized roadmap, and interview prep guides. Completely offline and secure.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            to="/register"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-4 rounded-xl shadow-xl hover:shadow-indigo-500/30 transition text-md group"
          >
            <span>Analyze Your Resume Free</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#features"
            className="w-full sm:w-auto bg-slate-900 hover:bg-slate-850 text-slate-300 font-semibold px-8 py-4 rounded-xl border border-slate-800 transition"
          >
            Explore Features
          </a>
        </div>

        {/* Floating Mini Mock UI */}
        <div className="mt-16 border border-slate-800/80 rounded-2xl p-2 bg-slate-900/30 backdrop-blur-md shadow-2xl max-w-4xl mx-auto">
          <div className="bg-slate-950 rounded-xl overflow-hidden p-6 text-left border border-slate-850">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
              </div>
              <span className="text-xs text-slate-500">readiness_profile_score.json</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800">
                <span className="text-xs text-slate-500 block">Target Role</span>
                <span className="text-md font-bold text-slate-200">AI Engineer</span>
              </div>
              <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800">
                <span className="text-xs text-slate-500 block">Placement Score</span>
                <span className="text-md font-bold text-indigo-400">82% (Excellent)</span>
              </div>
              <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800">
                <span className="text-xs text-slate-500 block">Skills Extracted</span>
                <span className="text-md font-bold text-slate-200">12 Detected</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section id="features" className="bg-slate-900/30 py-20 border-t border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Engineered for Student Success
            </h2>
            <p className="mt-4 text-slate-400">
              No generic suggestions. Get a granular checklist of matching skills, missing topics, and resource timelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="glass p-6 rounded-2xl hover:border-slate-700 transition duration-300">
              <div className="bg-indigo-900/40 w-12 h-12 rounded-xl flex items-center justify-center text-indigo-400 mb-4">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">Resume Parsing</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Apache PDFBox-powered text extraction extracts content from your resume securely in milliseconds.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass p-6 rounded-2xl hover:border-slate-700 transition duration-300">
              <div className="bg-violet-900/40 w-12 h-12 rounded-xl flex items-center justify-center text-violet-400 mb-4">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">Skill Gap Analysis</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Highlights matched skills vs. required role skill set, showing you exactly what is missing.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass p-6 rounded-2xl hover:border-slate-700 transition duration-300">
              <div className="bg-fuchsia-900/40 w-12 h-12 rounded-xl flex items-center justify-center text-fuchsia-400 mb-4">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">Readiness Index</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Evaluates resume quality, project intensity, interview readiness, and consistency into a single index score.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="glass p-6 rounded-2xl hover:border-slate-700 transition duration-300">
              <div className="bg-rose-900/40 w-12 h-12 rounded-xl flex items-center justify-center text-rose-400 mb-4">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">Milestone Roadmaps</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Generates a structured path mapped to resources and weeks to systematically address missing skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="bg-gradient-to-b from-slate-950 to-slate-900 py-16 text-center border-t border-slate-900 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold sm:text-4xl mb-6">
            Ready to Check Your Placement Score?
          </h2>
          <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">
            Take the guesswork out of preparation. Join now and customize your assessment path.
          </p>
          <Link
            to="/register"
            className="bg-white hover:bg-slate-100 text-slate-900 font-bold px-8 py-3.5 rounded-xl shadow-lg transition inline-flex items-center space-x-2"
          >
            <span>Create Free Account</span>
            <ChevronRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
