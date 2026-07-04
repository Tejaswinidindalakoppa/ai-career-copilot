import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { FileUp, ShieldAlert, Award, BookOpen, Compass, Calendar, ArrowRight, UploadCloud } from 'lucide-react';

export default function DashboardPage({ user, targetRoleId, targetRoleName }) {
  const [latestResume, setLatestResume] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch latest resume
        try {
          const resResponse = await api.get('/resume/latest');
          setLatestResume(resResponse.data);
        } catch (e) {
          // 404 is expected if they haven't uploaded anything
          setLatestResume(null);
        }

        // Fetch score history
        try {
          const histResponse = await api.get(`/readiness/${user.id}/history`);
          setHistory(histResponse.data);
        } catch (e) {
          setHistory([]);
        }
      } catch (err) {
        setError('Failed to fetch dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user.id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  const latestScore = history.length > 0 ? history[0] : null;

  // Circular progress math
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = latestScore 
    ? circumference - (latestScore.overallScore / 100) * circumference 
    : circumference;

  return (
    <div className="space-y-8">
      {/* Welcome Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-white">Career Copilot Hub</h2>
          <p className="text-slate-400 mt-1">
            Student Account: <span className="text-indigo-400 font-semibold">{user.email}</span>
          </p>
        </div>
        
        {/* Selected target role indicator */}
        <div className="glass px-5 py-3 rounded-xl border border-indigo-900/40 flex items-center space-x-3 shrink-0">
          <div className="bg-indigo-950 p-2 rounded-lg text-indigo-450 border border-indigo-900">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-semibold">Active Target Role</span>
            <span className="text-sm font-bold text-slate-200">{targetRoleName}</span>
          </div>
        </div>
      </div>

      {/* Score and Resume state Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Placement Score Gauge */}
        <div className="lg:col-span-1 glass-premium p-6 rounded-2xl border border-slate-800 flex flex-col items-center justify-center text-center">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6">Readiness score</h3>
          
          {latestScore ? (
            <div className="space-y-6 flex flex-col items-center">
              {/* Circular Gauge */}
              <div className="relative flex items-center justify-center">
                <svg className="w-40 h-40 transform -rotate-90">
                  {/* Track circle */}
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    className="stroke-slate-800"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  {/* Progress circle */}
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    className="stroke-indigo-500 transition-all duration-1000 ease-out"
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-3xl font-extrabold text-white">{latestScore.overallScore}%</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Overall</span>
                </div>
              </div>

              <div>
                <span className="bg-emerald-950/60 border border-emerald-900 text-emerald-450 text-xs px-3.5 py-1 rounded-full font-semibold">
                  Active Readiness Profile
                </span>
                <p className="text-xs text-slate-500 mt-2.5">
                  Calculated against <strong className="text-slate-400">{latestScore.roleName}</strong> requirements.
                </p>
              </div>
            </div>
          ) : (
            <div className="py-8 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-slate-850 flex items-center justify-center text-slate-600">
                <Award className="h-8 w-8" />
              </div>
              <p className="text-slate-400 text-xs leading-relaxed max-w-[200px] mx-auto">
                No scores generated yet. Please upload a resume to calculate.
              </p>
            </div>
          )}
        </div>

        {/* Resume status / upload trigger */}
        <div className="lg:col-span-2 glass p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white mb-2">Resume Status</h3>
            <p className="text-slate-400 text-sm">
              Your resume forms the base of the Placement Readiness calculation. Ensure it is updated with your latest projects and certifications.
            </p>
          </div>

          {latestResume ? (
            <div className="bg-slate-950/60 border border-slate-850 p-4 rounded-xl flex items-center justify-between my-6">
              <div className="flex items-center space-x-3">
                <div className="bg-indigo-950/80 p-2.5 rounded-lg border border-indigo-900/60 text-indigo-400">
                  <FileUp className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-sm font-bold text-slate-200 block truncate max-w-[180px] sm:max-w-xs">
                    {latestResume.fileName}
                  </span>
                  <span className="text-xs text-slate-500 block">
                    Uploaded {new Date(latestResume.uploadedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <Link 
                to="/upload" 
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition flex items-center space-x-1"
              >
                <span>Re-upload</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          ) : (
            <div className="border-2 border-dashed border-slate-800 rounded-xl p-8 text-center bg-slate-950/20 my-6">
              <UploadCloud className="h-10 w-10 mx-auto text-slate-700 mb-2" />
              <p className="text-slate-400 text-sm">No resume found</p>
              <Link 
                to="/upload" 
                className="mt-4 inline-flex items-center space-x-1 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition"
              >
                <span>Upload Now</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          )}

          <div className="text-xs text-slate-500 flex items-center space-x-1.5 mt-auto pt-4 border-t border-slate-850">
            <span>Formula: Resume (25%) + Skills (30%) + Projects (20%) + Interview (15%) + Learning (10%)</span>
          </div>
        </div>

      </div>

      {/* Quick Access Menu */}
      <div>
        <h3 className="text-lg font-bold text-white mb-4">Readiness Modules</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <Link to="/upload" className="glass p-5 rounded-xl hover:border-indigo-800/80 hover:bg-indigo-950/10 transition group">
            <FileUp className="h-6 w-6 text-indigo-450 group-hover:scale-110 transition-transform mb-3" />
            <h4 className="text-sm font-bold text-slate-200">Upload Resume</h4>
            <p className="text-xs text-slate-500 mt-1">Submit your PDF resume for analysis</p>
          </Link>
          <Link to="/gap-report" className="glass p-5 rounded-xl hover:border-violet-800/80 hover:bg-violet-950/10 transition group">
            <ShieldAlert className="h-6 w-6 text-violet-450 group-hover:scale-110 transition-transform mb-3" />
            <h4 className="text-sm font-bold text-slate-200">Skill Gap Report</h4>
            <p className="text-xs text-slate-500 mt-1">Review matched vs missing skills</p>
          </Link>
          <Link to="/readiness" className="glass p-5 rounded-xl hover:border-fuchsia-800/80 hover:bg-fuchsia-950/10 transition group">
            <Award className="h-6 w-6 text-fuchsia-450 group-hover:scale-110 transition-transform mb-3" />
            <h4 className="text-sm font-bold text-slate-200">Score Breakdown</h4>
            <p className="text-xs text-slate-500 mt-1">Check category-wise score details</p>
          </Link>
          <Link to="/roadmap" className="glass p-5 rounded-xl hover:border-rose-800/80 hover:bg-rose-950/10 transition group">
            <BookOpen className="h-6 w-6 text-rose-450 group-hover:scale-110 transition-transform mb-3" />
            <h4 className="text-sm font-bold text-slate-200">Learning Roadmap</h4>
            <p className="text-xs text-slate-500 mt-1">Examine suggested milestones</p>
          </Link>
          <Link to="/recommendations" className="glass p-5 rounded-xl hover:border-emerald-800/80 hover:bg-emerald-950/10 transition group">
            <Compass className="h-6 w-6 text-emerald-450 group-hover:scale-110 transition-transform mb-3" />
            <h4 className="text-sm font-bold text-slate-200">Companies & Prep</h4>
            <p className="text-xs text-slate-500 mt-1">Get targeted lists & checklists</p>
          </Link>
        </div>
      </div>

      {/* History Log */}
      <div>
        <h3 className="text-lg font-bold text-white mb-4">Historical Readiness Scores</h3>
        <div className="glass rounded-xl overflow-hidden border border-slate-800">
          {history.length > 0 ? (
            <div className="divide-y divide-slate-850">
              {history.map((score) => (
                <div key={score.id} className="p-4 flex items-center justify-between hover:bg-slate-900/30 transition text-sm">
                  <div className="flex items-center space-x-3">
                    <div className="bg-slate-850 p-2 rounded-lg text-indigo-400">
                      <Calendar className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-200">{score.roleName}</span>
                      <span className="text-xs text-slate-500 block">
                        Assessed on {new Date(score.createdAt).toLocaleDateString()} at {new Date(score.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <span className="text-xs text-slate-500 block">Score</span>
                      <span className="font-extrabold text-white text-md">{score.overallScore}%</span>
                    </div>
                    <Link 
                      to="/readiness" 
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-slate-500 text-sm">
              No historical scores log found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
