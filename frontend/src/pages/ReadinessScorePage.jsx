import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { AlertCircle, FileUp, Trophy, Award, Sparkles, BookOpen } from 'lucide-react';

const COLORS = ['#8b5cf6', '#6366f1', '#ec4899', '#f43f5e', '#10b981'];

export default function ReadinessScorePage({ user, targetRoleId, targetRoleName }) {
  const [latestScore, setLatestScore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLatestScore = async () => {
      try {
        const response = await api.get(`/readiness/${user.id}/history`);
        if (response.data && response.data.length > 0) {
          setLatestScore(response.data[0]); // first element is latest
        }
      } catch (err) {
        setError('Failed to load readiness scores.');
      } finally {
        setLoading(false);
      }
    };

    fetchLatestScore();
  }, [user.id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error || !latestScore) {
    return (
      <div className="max-w-xl mx-auto glass p-8 rounded-2xl border border-slate-800 text-center space-y-6">
        <div className="w-12 h-12 mx-auto rounded-full bg-slate-850 flex items-center justify-center text-slate-500">
          <AlertCircle className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h4 className="font-bold text-slate-200">No Assessment Record Found</h4>
          <p className="text-sm text-slate-400 leading-relaxed">
            Please upload your resume first to calculate your Placement Readiness Score.
          </p>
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

  // Map latest score properties to Recharts dataset
  const chartData = [
    { name: 'Resume Quality', score: latestScore.resumeScore, weight: '25%' },
    { name: 'Skills Match', score: latestScore.skillsScore, weight: '30%' },
    { name: 'Projects Quality', score: latestScore.projectsScore, weight: '20%' },
    { name: 'Interview Prep', score: latestScore.interviewScore, weight: '15%' },
    { name: 'Learning Consistency', score: latestScore.consistencyScore, weight: '10%' },
  ];

  // custom tooltip for Recharts
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg shadow-xl text-xs space-y-1">
          <p className="font-bold text-slate-200">{data.name}</p>
          <p className="text-indigo-400">Score: <strong className="text-white">{data.score}/100</strong></p>
          <p className="text-slate-500">Formula Weight: {data.weight}</p>
        </div>
      );
    }
    return null;
  };

  const getScoreVerdict = (score) => {
    if (score >= 85) return { text: 'Excellent', color: 'text-emerald-400', bg: 'bg-emerald-950/40 border-emerald-900' };
    if (score >= 70) return { text: 'Very Good', color: 'text-indigo-400', bg: 'bg-indigo-950/40 border-indigo-900' };
    if (score >= 50) return { text: 'Needs Work', color: 'text-amber-400', bg: 'bg-amber-950/40 border-amber-900' };
    return { text: 'Low Readiness', color: 'text-rose-400', bg: 'bg-rose-950/40 border-rose-900' };
  };

  const verdict = getScoreVerdict(latestScore.overallScore);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-white">Readiness Score Breakdown</h2>
        <p className="text-slate-400 mt-1">
          Role Assessment: <strong className="text-indigo-400">{latestScore.roleName}</strong>
        </p>
      </div>

      {/* Main Stats Card */}
      <div className={`border p-6 rounded-2xl transition duration-500 ${verdict.bg}`}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="bg-slate-950 p-4 rounded-xl text-indigo-400 border border-slate-850">
              <Trophy className="h-8 w-8" />
            </div>
            <div>
              <span className="text-[10px] text-slate-550 uppercase tracking-widest font-bold block">Weighted Placement Score</span>
              <h3 className="text-4xl font-black text-white">{latestScore.overallScore}%</h3>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <span className="text-xs text-slate-500 block">Assessment Verdict</span>
            <span className={`text-xl font-bold ${verdict.color}`}>{verdict.text}</span>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="glass p-6 rounded-2xl border border-slate-800 space-y-6">
        <div>
          <h4 className="font-bold text-slate-200">Category Evaluation</h4>
          <p className="text-xs text-slate-500 mt-1">
            Scores for each category are rated on a scale of 0 to 100.
          </p>
        </div>

        {/* Recharts Bar Chart Container */}
        <div className="h-80 w-full text-slate-400">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} stroke="#64748b" fontSize={11} />
              <YAxis dataKey="name" type="category" width={130} stroke="#64748b" fontSize={11} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: '#0f172a', opacity: 0.3 }} />
              <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={18}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Explanations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-6 rounded-2xl border border-slate-850 space-y-4">
          <h4 className="font-bold text-slate-200 flex items-center space-x-1.5 border-b border-slate-800 pb-2">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>How your score is calculated</span>
          </h4>
          <div className="space-y-3.5 text-xs text-slate-400 leading-relaxed">
            <p>
              Our rule-based engine scans the resume raw text to evaluate structural sections and quality parameters.
            </p>
            <ul className="list-disc pl-4 space-y-1">
              <li><strong>Resume Quality (25%):</strong> Evaluated based on formatting structure, key sections (Education, Projects, Skills, Experience), and length checks.</li>
              <li><strong>Skills Match (30%):</strong> Compares extracted student skills against the core required skill set for the target role.</li>
              <li><strong>Projects Quality (20%):</strong> Assesses project descriptions, link presence (GitHub/URLs), and action verb intensities.</li>
            </ul>
          </div>
        </div>

        <div className="glass p-6 rounded-2xl border border-slate-855 space-y-4">
          <h4 className="font-bold text-slate-200 flex items-center space-x-1.5 border-b border-slate-800 pb-2">
            <BookOpen className="h-4 w-4 text-violet-400" />
            <span>Action Items & Preparation</span>
          </h4>
          <div className="space-y-3.5 text-xs text-slate-400 leading-relaxed">
            <p>
              To improve your score, add missing keywords to your resume, link repositories to your projects, and obtain certs.
            </p>
            <ul className="list-disc pl-4 space-y-1">
              <li><strong>Interview Prep (15%):</strong> Evaluated based on competitive programming keywords, database/algorithm mentions, and overall technical depth.</li>
              <li><strong>Learning Consistency (10%):</strong> Looks for continuous certifications, Bootcamps, courses, and educational milestones.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
