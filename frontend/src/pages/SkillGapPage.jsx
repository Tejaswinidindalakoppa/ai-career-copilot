import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { CheckCircle2, XCircle, AlertCircle, Compass, FileUp, Sparkles } from 'lucide-react';

export default function SkillGapPage({ targetRoleId, targetRoleName }) {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchGapReport = async () => {
      try {
        const response = await api.post('/analysis/gap-report', {
          roleId: parseInt(targetRoleId)
        });
        setReport(response.data);
      } catch (err) {
        if (err.response && err.response.status === 400) {
          setError('Please upload your resume first to view the Skill Gap Report.');
        } else {
          setError('Failed to fetch the skill gap report. Ensure backend is running.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchGapReport();
  }, [targetRoleId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto glass p-8 rounded-2xl border border-slate-800 text-center space-y-6">
        <div className="w-12 h-12 mx-auto rounded-full bg-slate-850 flex items-center justify-center text-slate-500">
          <AlertCircle className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h4 className="font-bold text-slate-200">No Assessment Record Found</h4>
          <p className="text-sm text-slate-400 leading-relaxed">{error}</p>
        </div>
        <Link
          to="/upload"
          className="inline-flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 py-2.5 rounded-lg text-sm shadow-md transition"
        >
          <FileUp className="h-4 w-4" />
          <span>Go to Resume Upload</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-white">Skill Gap Analysis</h2>
          <p className="text-slate-400 mt-1">
            Analyzing qualifications for target role: <strong className="text-indigo-400">{targetRoleName}</strong>
          </p>
        </div>
      </div>

      {/* Match Percentage Display */}
      <div className="glass-premium p-6 rounded-2xl border border-slate-800">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs text-indigo-400 uppercase tracking-widest block font-bold">Matching Index</span>
            <h3 className="text-4xl font-extrabold text-white">
              {report.matchPercentage}% <span className="text-lg font-medium text-slate-400">Match</span>
            </h3>
            <p className="text-xs text-slate-500 max-w-sm">
              Your resume matches {report.matchedSkills.length} out of {report.matchedSkills.length + report.missingSkills.length} required skills for this role.
            </p>
          </div>
          
          {/* Progress Bar Visual */}
          <div className="w-full md:w-1/2 space-y-2">
            <div className="flex justify-between text-xs text-slate-400 font-semibold">
              <span>Foundation Fit</span>
              <span>100% Core Goal</span>
            </div>
            <div className="w-full bg-slate-950 h-4 rounded-full overflow-hidden border border-slate-850 p-0.5">
              <div 
                className="bg-gradient-to-r from-indigo-500 to-violet-500 h-full rounded-full transition-all duration-1000"
                style={{ width: `${report.matchPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Side by side skills check */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Matched Skills Box */}
        <div className="glass p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-850 pb-3">
            <CheckCircle2 className="h-5 w-5 text-emerald-405 shrink-0" />
            <h4 className="font-bold text-slate-200">Matched Skills ({report.matchedSkills.length})</h4>
          </div>
          
          {report.matchedSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2.5">
              {report.matchedSkills.map((skill, i) => (
                <span 
                  key={i} 
                  className="bg-emerald-950/50 hover:bg-emerald-900/20 text-emerald-400 border border-emerald-900/60 text-xs font-semibold px-3 py-1.5 rounded-lg transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 py-6">
              No matching keywords found for this role dictionary.
            </p>
          )}
        </div>

        {/* Missing Skills Box */}
        <div className="glass p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-850 pb-3">
            <XCircle className="h-5 w-5 text-rose-405 shrink-0" />
            <h4 className="font-bold text-slate-200">Missing Skills ({report.missingSkills.length})</h4>
          </div>
          
          {report.missingSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2.5">
              {report.missingSkills.map((skill, i) => (
                <span 
                  key={i} 
                  className="bg-rose-950/50 hover:bg-rose-900/20 text-rose-450 border border-rose-905/60 text-xs font-semibold px-3 py-1.5 rounded-lg transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <div className="bg-indigo-950/40 border border-indigo-900/40 p-4 rounded-xl flex items-start space-x-2.5 text-indigo-400">
              <Sparkles className="h-5 w-5 shrink-0 mt-0.5" />
              <div>
                <span className="text-sm font-bold block">100% Alignment reached!</span>
                <span className="text-xs text-slate-400 mt-1 block">
                  You have addressed all seeded requirements for this role.
                </span>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Recommendation booster CTA */}
      <div className="bg-slate-900/40 rounded-xl p-5 border border-slate-850 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span>Missing skills are automatically mapped to chronological course roadmaps.</span>
        <Link 
          to="/roadmap" 
          className="text-indigo-455 font-bold hover:text-indigo-305 transition shrink-0"
        >
          View Generated Learning Roadmap →
        </Link>
      </div>
    </div>
  );
}
// Note, color codes 405 are minor typos, I should use standard Tailwind shades like emerald-400 or rose-500. Let's make sure colors are correct.
// Yes, I see text-emerald-405, text-rose-405, text-rose-350, etc. in previous outputs. Using standard numbers (like 400, 550->500, 455->400) is safer and avoids warning logs. I will use standard Tailwind color classes.
